class Player extends Node {
  constructor({fill="blue", w=50, h=50}) {
    super({ fill, w, h, img:img_cracked_earth })
    game.target = this;
    this.speed = 5;
    this.lvl = 1;
    this.last_level = this.lvl;
    this.dmg = 1;
    this.input = new InputListener().input;
    this.sound = snd("rumble.mp3");
    this.sound.loop = true;
    this.sound.volume = 0.5;
  }
  update() {
    super.update();
    if (this.last_level != this.lvl) {
      game.lvl = this.lvl;
    }
    this.last_level = this.lvl;

    if (this.lvl >= 11) this.stroke = "purple";
    else if (this.lvl >= 10) this.stroke = "red";
    else if (this.lvl >= 7) this.stroke = "orange";
    else if (this.lvl >= 4) this.stroke = "yellow";
    else if (this.lvl >= 2) this.stroke = "chartreuse";
    else this.stroke = "aquamarine";
    this.h = this.w;
    if (this.input.rumble) {
      this.shake();
      this.sound.play();
    } else {
      this.handleMovement();
      this.sound.pause();
    }
    game.ui = {
      dmg: this.dmg,
      size: this.w,
      lvl: this.lvl,
    }
  }
  handleMovement() {
    if (this.input.up != this.input.down) {
      if (this.input.up) this.y -= this.speed;
      else this.y += this.speed;
      game.target = this;
    }
    if (this.input.left != this.input.right) {
      if (this.input.left) this.x -= this.speed;
      else this.x += this.speed;
      game.target = this;
    }
    this.restrictMovement();
  }
  restrictMovement() {
    this.x = clamp(this.x, -1000, 1000);
    this.y = clamp(this.y, -2000, 500);
  }
  shake() {
    this.left += getRandomInt(-0.5*this.dmg, 0.5*this.dmg);
    this.down += getRandomInt(-0.5 * this.dmg, 0.5 * this.dmg);
    game.x += getRandomInt(-0.5*this.dmg, 0.5*this.dmg);
  }
}
