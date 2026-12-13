class PowerUp extends Node {
  constructor({ parent, effect=["w", 10] }) {
    super({stroke: null})
    this.parent = parent;
    if (effect[0] == "w") this.img = img_burger;
    else if (effect[0] == "lvl") this.img = img_seismometer;
    else if (effect[0] == "dmg") this.img = img_punch;
    this.w = 75;
    this.h = 75;
    this.effect = effect;
  }
  update() {
    super.update();
    this.x = this.parent.x;
    this.y = this.parent.y - this.parent.h - this.h/2;
  }
  onHit(B) {
    if (B instanceof Player) {
      if (this.parent.h <= 0) {
        B[this.effect[0]] += this.effect[1];
        this.destroy();
      }
    }
  }
  draw() {
    // console.log(ctx.fillStyle);
    super.draw();
    // console.log(ctx.fillStyle);
  }
}
