class Video extends Node {
  constructor({ vid, parent }) {
    super({img:vid, w:150, h:150})
    this.parent = parent;
    this.x; this.y;
  }
  play() {
    this.img.volume = 0.8;
    this.img.play();
  }
  update() {
    super.update();
    if (game.lvl == 2) {
      // this.img.pause();
      this.img = lvl_2;
      this.play();
    }
    if (game.lvl == 4) {
      this.img.pause();
      this.img = lvl_4;
      this.play();
    }
    if (game.lvl == 7) {
      this.img.pause();
      this.img = lvl_7;
      this.play();
    }
    if (game.lvl == 10) {
      this.img.pause();
      this.img = lvl_10;
      this.play();
    }
    if (this.parent.h == 0) {
      this.img.pause();
      this.parent.h = -1;
      this.img = finished;
      this.play();
    } else if (game.lvl == 11) {
      this.img.pause();
      this.img = lvl_11;
      this.play();
    }

    this.x = this.parent.x;
    this.y = this.parent.y - this.parent.h - this.h/2;
  }
}
