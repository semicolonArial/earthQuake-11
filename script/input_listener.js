class InputListener {
  constructor(key = {
    Space: "rumble",
    ArrowUp: "up",
    ArrowLeft: "left",
    ArrowDown: "down",
    ArrowRight: "right",
    KeyW: "up",
    KeyA: "left",
    KeyS: "down",
    KeyD: "right",
  }) {
    this.key = key;
    this.input = {}; {
      for (let code in key) {
        this.input[key[code]] = false;
      }
    }
    const onKeydown = this.onKeydown.bind(this); const onKeyup = this.onKeyup.bind(this);
    this.DownListener = window.addEventListener("keydown", onKeydown);
    this.UpListener = window.addEventListener("keyup", onKeyup);
  }
  onKeydown(event, key = this.key, input = this.input) {
    if (event.code in this.key) {
      input[key[event.code]] = true;
    }
  }
  onKeyup(event, key = this.key, input = this.input) {
    if (event.code in key) {
      input[key[event.code]] = false;
    }
  }
  destroyListener() {
    //maybe fix this one day, y'know...
    this.DownListener = window.addEventListener("keydown", onKeydown);
    this.UpListener = window.addEventListener("keyup", onKeyup);
  }
}
