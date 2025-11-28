class DirectionInput {
	constructor() {
		this.heldDirections = [];

		this.moveKeys = {
			"ArrowUp"    : "up",
			"ArrowDown"  : "down",
			"ArrowLeft"  : "left",
			"ArrowRight" : "right",
		};

		this.interactionKey = "KeyZ";

		this.handleKeyDown = null;
    this.handleKeyUp = null;
    this.interactKey = null;

		this.isInteracted = false;
    this._spacePressed = false;
	}

	get direction() {
		return this.heldDirections[0];
	}


	deleteInputs(state){
		state.map.overworld.directionInput.heldDirections = [];
		document.removeEventListener("keydown", this.handleKeyDown);
    document.removeEventListener("keyup", this.handleKeyUp);
    document.removeEventListener("keydown", this.spaceKeyHandler);
	}

	init(state) {

		this.handleKeyDown = (e) => {
      const dir = this.moveKeys[e.code];
      if (dir && this.heldDirections.indexOf(dir) === -1) {
        this.heldDirections.unshift(dir);
      }
    };

    this.handleKeyUp = (e) => {
      const dir = this.moveKeys[e.code];
      const index = this.heldDirections.indexOf(dir);
      if (index > -1) {
        this.heldDirections.splice(index, 1);
      }
    };

    this.interactKey = (e) => {
      if (e.code === this.interactionKey && !this.isInteracted) {
        state.map.overworld.TriggersInit.checkTrigger("onPressTrigger");
				this.isInteracted = true;
      }
    };

    // Space toggles sit state - debounce similar to interaction key
    this.spaceKeyHandler = (e) => {
      if (e.code === "Space" && !this._spacePressed) {
        this._spacePressed = true;
        try {
          const ti = state.map.overworld.TriggersInit;
          if (ti && typeof ti.toggleSit === "function") {
            ti.toggleSit();
          }
        } catch (err) {}
      }
    };

		document.addEventListener("keyup", (e) => {
      if (e.code === this.interactionKey) {
        this.isInteracted = false;
      }
      if (e.code === "Space") {
        this._spacePressed = false;
      }
    });

    document.addEventListener("keydown", this.interactKey);
    document.addEventListener("keydown", this.handleKeyDown);
    document.addEventListener("keyup", this.handleKeyUp);
    document.addEventListener("keydown", this.spaceKeyHandler);
	}
}