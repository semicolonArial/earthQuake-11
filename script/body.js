class Body extends Node {
  constructor({
    vel_x=0, vel_y=0,
    parent,
    dur, delay,
    x, y, w, h,
    fill, stroke,
  }) {
    super({
      parent,
      dur, delay,
      x, y, w, h,
      fill, stroke
    })
    this.vel_x = vel_x;
    this.vel_y = vel_y;
  }
  update() {
    super.update();
    this.applyVel();
  }
  applyVel() {
    this.x += this.vel_x;
    this.y += this.vel_y;
  }
}
