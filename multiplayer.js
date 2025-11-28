/*
  P2P + optional Websim multiplayer shim:
  - If a global WebsimSocket exists, Multi will try to join a Websim room (ROOM_ID) and use it for presence/events.
  - Otherwise it falls back to the existing signaling + WebRTC peer-to-peer approach.
  - Both sources feed the same onPresence callbacks; broadcastPresence will try Websim first, then P2P, then server fallback.
  - Failures are silent; game remains singleplayer-capable.
*/

window.Multi = (function () {
  const SERVER_URL = "wss://omo-web.example/ws"; // placeholder server URL / id OMO-WEB
  const ROOM_ID = "OMO-WEB";
  const ICE_CONFIG = { iceServers: [{ urls: "stun:stun.l.google.com:19302" }] };

  // P2P variables
  let ws = null;
  let wsConnected = false;
  let rtcPeers = {}; // peerId -> { pc, dc, open }
  let reconnectTimer = null;
  let clientId = null;
  let connectAttempts = 0; // track reconnect attempts to avoid infinite retries

  // Websim variables
  let websimRoom = null;
  let websimConnected = false;

  // presence callbacks
  let callbacks = [];

  function safeJSONParse(s) {
    try { return JSON.parse(s); } catch (e) { return null; }
  }

  function scheduleReconnect() {
    if (reconnectTimer) return;
    // Only schedule a reconnect if we haven't exceeded attempts AND websim not available
    if (connectAttempts >= 5 || (typeof window.WebsimSocket !== 'undefined' && window.WebsimSocket)) {
      // stop attempting further reconnects to avoid flooding logs
      console.warn("[Multi] max reconnect attempts reached or Websim present; stopping reconnect attempts.");
      return;
    }
    reconnectTimer = setTimeout(() => {
      reconnectTimer = null;
      tryConnect();
    }, 5000);
  }

  // -----------------------
  // P2P Signaling + WebRTC
  // -----------------------
  function tryConnect() {
    // if Websim is available and connected, avoid P2P signalling attempts
    if ((typeof window.WebsimSocket !== 'undefined') && websimConnected) return;
    if (ws || wsConnected) return;
    // stop trying after 5 attempts
    if (connectAttempts >= 5) {
      console.warn("[Multi] not attempting new signalling connections - max attempts reached.");
      return;
    }
    connectAttempts++;
    try {
      ws = new WebSocket(SERVER_URL);
      console.info(`[Multi] signalling attempt #${connectAttempts}`);

      ws.addEventListener("open", () => {
        wsConnected = true;
        console.info("[Multi] signaling connected");
        clientId = clientId || (Math.random().toString(36).slice(2, 9));
        ws.send(JSON.stringify({ type: "announce", room: ROOM_ID, clientId }));
        ws.send(JSON.stringify({ type: "requestPeers", room: ROOM_ID, clientId }));
      });

      ws.addEventListener("message", async (ev) => {
        const data = safeJSONParse(ev.data);
        if (!data) return;

        switch (data.type) {
          case "peersList":
            handlePeersList(data.peers || []);
            break;
          case "signal":
            if (!data.from || data.to !== clientId) return;
            await handleSignal(data.from, data.payload);
            break;
          case "presence":
            // server-relayed presence fallback (if server chooses to broadcast)
            deliverPresence(data.payload);
            break;
          default:
            break;
        }
      });

      ws.addEventListener("close", () => {
        wsConnected = false;
        ws = null;
        console.warn("[Multi] signaling disconnected");
        closeAllPeers();
        scheduleReconnect();
      });

      ws.addEventListener("error", (e) => {
        console.warn("[Multi] signaling error", e);
        if (ws) {
          try { ws.close(); } catch (e) {}
        }
        ws = null;
        wsConnected = false;
        closeAllPeers();
        scheduleReconnect();
      });
    } catch (e) {
      console.warn("[Multi] signaling connect attempt failed", e);
      ws = null;
      wsConnected = false;
      closeAllPeers();
      scheduleReconnect();
    }
  }

  function closeAllPeers() {
    Object.values(rtcPeers).forEach(({ pc }) => {
      try { pc.close(); } catch (e) {}
    });
    rtcPeers = {};
  }

  function handlePeersList(peers) {
    peers.forEach((peerId) => {
      if (!peerId || peerId === clientId) return;
      if (rtcPeers[peerId]) return;
      const initiator = clientId > peerId;
      createPeer(peerId, initiator);
    });
  }

  function createPeer(peerId, initiator) {
    if (rtcPeers[peerId]) return;
    const pc = new RTCPeerConnection(ICE_CONFIG);
    let dc = null;
    rtcPeers[peerId] = { pc, dc: null, open: false };

    pc.onicecandidate = (evt) => {
      if (evt.candidate && wsConnected) {
        ws.send(JSON.stringify({ type: "signal", room: ROOM_ID, from: clientId, to: peerId, payload: { type: "candidate", candidate: evt.candidate } }));
      }
    };

    pc.onconnectionstatechange = () => {
      const state = pc.connectionState || pc.iceConnectionState;
      if (state === "failed" || state === "disconnected" || state === "closed") {
        try { pc.close(); } catch (e) {}
        delete rtcPeers[peerId];
      }
    };

    pc.ondatachannel = (e) => {
      setupDataChannel(peerId, e.channel);
    };

    if (initiator) {
      dc = pc.createDataChannel("presence");
      setupDataChannel(peerId, dc);

      pc.createOffer().then((offer) => {
        return pc.setLocalDescription(offer);
      }).then(() => {
        if (wsConnected) {
          ws.send(JSON.stringify({ type: "signal", room: ROOM_ID, from: clientId, to: peerId, payload: { type: "offer", sdp: pc.localDescription } }));
        }
      }).catch((e) => {
        console.warn("[Multi] createOffer failed", e);
      });
    }

    rtcPeers[peerId].pc = pc;
    rtcPeers[peerId].dc = dc;
  }

  function setupDataChannel(peerId, channel) {
    channel.binaryType = "arraybuffer";
    channel.onopen = () => {
      rtcPeers[peerId].open = true;
      rtcPeers[peerId].dc = channel;
      console.info("[Multi] datachannel open", peerId);
    };
    channel.onmessage = (ev) => {
      try {
        const parsed = safeJSONParse(typeof ev.data === "string" ? ev.data : new TextDecoder().decode(ev.data));
        if (!parsed) return;
        deliverPresence(parsed);
      } catch (e) {
        console.warn("[Multi] dc message parse failed", e);
      }
    };
    channel.onclose = () => {
      if (rtcPeers[peerId]) rtcPeers[peerId].open = false;
      delete rtcPeers[peerId];
    };
    channel.onerror = () => {
      if (rtcPeers[peerId]) rtcPeers[peerId].open = false;
      delete rtcPeers[peerId];
    };
  }

  async function handleSignal(from, payload) {
    if (!from || !payload) return;
    const peerEntry = rtcPeers[from] || null;
    if (!peerEntry) {
      createPeer(from, false);
    }
    const pc = rtcPeers[from].pc;

    if (payload.type === "offer") {
      try {
        await pc.setRemoteDescription(new RTCSessionDescription(payload.sdp));
        const answer = await pc.createAnswer();
        await pc.setLocalDescription(answer);
        if (wsConnected) {
          ws.send(JSON.stringify({ type: "signal", room: ROOM_ID, from: clientId, to: from, payload: { type: "answer", sdp: pc.localDescription } }));
        }
      } catch (e) {
        console.warn("[Multi] handle offer failed", e);
      }
    } else if (payload.type === "answer") {
      try {
        await pc.setRemoteDescription(new RTCSessionDescription(payload.sdp));
      } catch (e) {
        console.warn("[Multi] handle answer failed", e);
      }
    } else if (payload.type === "candidate") {
      try {
        if (payload.candidate) await pc.addIceCandidate(new RTCIceCandidate(payload.candidate));
      } catch (e) {
        // ignore
      }
    }
  }

  // -----------------------
  // Websim support
  // -----------------------
  async function tryWebsimInit() {
    if (!window.WebsimSocket) return false;
    try {
      const room = new WebsimSocket();
      await room.initialize();
      websimRoom = room;
      websimConnected = true;
      clientId = room.clientId || clientId || (Math.random().toString(36).slice(2, 9));
      console.info("[Multi] connected to Websim room", ROOM_ID, "clientId:", clientId);

      // receive ephemeral events
      room.onmessage = (event) => {
        const data = event.data || {};
        // handle presence-like messages from websim
        if (data.type === "presence" || data.type === "player") {
          deliverPresence(data);
        } else if (data.type && data.type !== "connected" && data.type !== "disconnected") {
          // pass-through for other custom messages as presence payloads
          deliverPresence(data);
        }
      };

      // also subscribe to presence updates if available
      if (typeof room.subscribePresence === "function") {
        room.subscribePresence((presenceObj) => {
          // presenceObj is a map of presences; convert to individual presence callbacks
          Object.entries(presenceObj).forEach(([id, pres]) => {
            deliverPresence({ type: 'player', clientId: id, ...pres });
          });
        });
      }

      return true;
    } catch (e) {
      console.warn("[Multi] Websim init failed", e);
      websimRoom = null;
      websimConnected = false;
      return false;
    }
  }

  // -----------------------
  // Presence delivery / API
  // -----------------------
  function deliverPresence(payload) {
    // normalize minimal payload shape
    const normalized = payload || {};
    callbacks.forEach(cb => { try { cb(normalized); } catch (e) {} });
  }

  // public API

  async function init() {
    // prefer websim if available
    try {
      const ok = await tryWebsimInit();
      if (ok) {
        // still start P2P background attempts for direct peer connections (optional)
        tryConnect();
        return Promise.resolve();
      }
    } catch (e) {
      // continue to p2p fallback
    }

    // websim not available or failed: start P2P signaling
    tryConnect();
    return Promise.resolve();
  }

  function broadcastPresence(payload) {
    const msg = JSON.stringify(payload);

    // If websim room present and supports send, use it (prioritize)
    try {
      if (websimConnected && websimRoom && typeof websimRoom.send === "function") {
        // standardize to type 'presence'
        const out = { type: 'presence', ...payload };
        try { websimRoom.send(out); } catch (e) {}
      }
    } catch (e) {
      // ignore
    }

    // send via established datachannels (P2P)
    Object.entries(rtcPeers).forEach(([peerId, { dc, open }]) => {
      if (open && dc && dc.readyState === "open") {
        try { dc.send(msg); } catch (e) { /* ignore */ }
      }
    });

    // also send to server as fallback (server may broadcast)
    if (wsConnected && ws && ws.readyState === WebSocket.OPEN) {
      try {
        ws.send(JSON.stringify({ type: "presence", room: ROOM_ID, from: clientId, payload }));
      } catch (e) {}
    }
  }

  function onPresence(cb) {
    if (typeof cb === "function") callbacks.push(cb);
    return () => { callbacks = callbacks.filter(c => c !== cb); };
  }

  return {
    init,
    broadcastPresence,
    onPresence,
    // connected: prefer websim; otherwise report p2p/server presence
    get connected() { return !!websimConnected || !!Object.keys(rtcPeers).length || wsConnected; },
    // expose websimRoom for debugging if needed
    _websimRoom: () => websimRoom,
  };
})();