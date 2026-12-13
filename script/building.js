class Building extends Node {
  constructor({ x, w, y, stories, stroke, lvl=1, top}) {
    super({
      x, y: y, w, h: stories * 40,
      stroke,
    })
    this.top = top;
    if (top) top.parent = this;
    this.stories = stories;
    this.sound = snd("collapse.wav");

    this.state = "idling"; // "collapsing", "shaking",
    this.collapsed = false;
    this.lvl = lvl;
    this.hp = 25*this.lvl**(1.5);
    if (this.lvl == 11) this.fill = "purple";
    else if (this.lvl >= 10) this.fill = "red";
    else if (this.lvl >= 7) this.fill = "orange";
    else if (this.lvl >= 4) this.fill = "yellow";
    else if (this.lvl >= 2) this.fill = "chartreuse"
    else this.fill = "aquamarine";
  }
  draw() {
    ctx.strokeStyle = this.stroke;
    ctx.fillStyle = this.fill;
    ctx.beginPath();
    ctx.ellipse(this.x - game.x, this.y - game.y, this.w/1.25, this.w/2,0, 0, 2 * Math.PI);
    ctx.fill();
    ctx.fillRect(this.left-game.x, this.y-game.y, this.w, -this.h)
    ctx.strokeRect(this.left-game.x, this.y-game.y, this.w, -this.h)
  }
  update() {
    super.update();
    this.down = this.y + this.w/2-10;
    this.up = this.y- this.w/2+5;
    if (this.hp <= 0) this.collapse();
  }
  hurt(dmg = 1) {
    if (this.hp > 0) {
      this.hp -= dmg;
      this.shake();
    }
  }
  collapse() {
    if (this.h != this.stories * 40) {
      this.h = lerp(this.h, this.stories * 40, 0.1, 1);
      if (this.h == this.stories*40) this.hp = 25*this.lvl**1.5;
    } else {
      this.stories -= 1;
      this.h = lerp(this.h, this.stories * 40, 0.1, 1);

    }

    if (this.h <= 0) {
      this.sound.currentTime = 0.75;
      this.sound.play();
      this.destroy();
    }
  }
  shake() {
    this.left += getRandomInt(-3, 3);
  }
  onHit(B) {
    if (B instanceof Player && B.lvl >= this.lvl) {
      if (B.input.rumble) {
        this.hurt(B.dmg);
        if (this.top) game.tops.push(this.top);
      }
    }
  }
}
