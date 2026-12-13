class State {
  constructor({parent, i=0}) {
    this.parent = parent;
    this.i = i;
  }
  update() {
    this.act();
    this.checkTransitions();
    this.i += 1;
  }
  checkTransitions() {}
  act() {}
}
class Idle extends State {
  constructor({parent}) {
    super({ parent })
    if (this.parent) this.parent.fill = "blue";
  }
  checkTransitions(input=this.parent.player.input) {
    if (input.left != input.right) {
      let boost;
      if (this.i < 3) boost = true;
      else boost = false;
      if (input.left) {
        this.parent.state = new Walk({ parent: this.parent, dir: -1, boost: boost })
      } else {
        this.parent.state = new Walk({parent:this.parent,dir:1, boost: boost})
      }
    }
  }
  update() {
    super.update();
  }
}
class Walk extends State {
  constructor({parent, dir=1, boost=false}) {
    super({ parent })
    this.dir = dir;
    this.parent.fill = "green";
    this.boost = boost;
  }
  update() {
    super.update();
  }
  act() {
    this.parent.vel_x = this.dir * this.parent.speed;
    if (this.boost) {
      this.parent.vel_x *= 10 / (this.i+1)*1.5
      if (this.i == 10) {
        this.boost = false;
      }
    }
  }
  checkTransitions(input = this.parent.player.input) {
    if (input.left == input.right) {
      this.parent.state = new Idle({ parent: this.parent })
      this.parent.vel_x = 0;
    } else if (input.right && this.dir != 1) {
      this.parent.state = new Walk({ parent: this.parent, dir: 1, boost: true })
    } else if (input.left && this.dir != -1) {
      this.parent.state = new Walk({ parent: this.parent, dir: -1, boost: true })
    }
  }
}
