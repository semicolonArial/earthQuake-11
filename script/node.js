class Node {
  constructor({
    parent,
    delay,dur,
    x=c.width/2, y=c.height/2, w=200, h=200,
    fill, stroke="black", img,
  }) {
    game.children.push(this);
    this.parent = parent;
    this.delay = delay; this.dur = dur;
    this.x = x; this.y = y;
    this.w = w; this.h = h;
    this.stroke = stroke;
    this.fill = fill;
    this.img = img;
    this.calcSides();
  }
  update() {
    this.calcSides();
    if (this.delay > 0) return false;
    if (this.dur > 0) this.dur -= 1;
    else if (this.dur === 0) this.destroy();
  }
  calcSides() {
    this.up = this.y - this.h / 2;
    this.left = this.x - this.w / 2;
    this.down = this.y + this.h / 2;
    this.right = this.x + this.w / 2;
  }
  draw() {
    if (this.delay > 0) {
      this.delay -= 1;
      return false;
    }
    if (this.fill != null) this.drawFill();
    if (this.stroke != null) this.drawStroke();
    if (this.img != null) this.drawImg();
  }
  drawFill() {
    ctx.fillStyle = this.fill;
    ctx.fillRect(this.left - game.x, this.down - game.y, this.w, -this.h);
  }
  drawStroke() {
    ctx.strokeStyle = this.stroke;
    ctx.strokeRect(this.left - game.x, this.down - game.y, this.w, -this.h);
  }
  drawImg() {
    ctx.drawImage(this.img,this.left - game.x, this.down - game.y, this.w, -this.h);
  }
  destroy() {
    game.children = game.children.filter((item) => item != this);
  }
  onHit() {}
  isColliding(B, A=this) {
    if (
      A.left < B.right &&
      A.right > B.left &&
      A.up < B.down &&
      A.down > B.up
    ) {
      return true;
    } else return false;

  }
}
