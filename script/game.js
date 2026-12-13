class Game {
  constructor({ children=[],x=0,y=0}) {
    this.children = children;
    this.x = x; this.y = y;
    this.tops = [];
    ctx.lineWidth = 5;
    this.ui = {
      dmg: 0,
      size: 0,
      lvl: 0,
    }
  }
  followTarget() {
    if (this.tops.length > 0) {
      let avg_x = 0;
      let avg_y = 0;
      for (let i = 0; i < this.tops.length; i++) {
        avg_x += this.tops[i].x;
        avg_y += this.tops[i].y;
      }
      avg_x /= this.tops.length;
      avg_y /= this.tops.length;
      this.x = lerp(this.x, avg_x - c.width / 2, 0.05);
      this.y = lerp(this.y, avg_y - c.height / 2, 0.05);
    } else if (this.target) {
      this.x = lerp(this.x, this.target.x - c.width / 2, 0.05);
      this.y = lerp(this.y, this.target.y - c.height / 2, 0.05);
    }
  }
  update() {
    for (let i = 0; i < this.children.length; i++) {
      this.children[i].update();
    }
    if (this.lvl) {
      this.lvl = 0;
    }
    this.followTarget()
    this.tops = [];
    this.handleCollision();
  }
  draw() {
    ctx.drawImage(img_bg, -2000 - this.x, -3000 - this.y, 5000, 5000)
    for (let i = 0; i < this.children.length; i++) {
      this.children[i].draw();
    }
    this.drawUI();
  }
  drawUI() {
    const colors = [
      [11, "purple"],
      [10, "red"],
      [7, "orange"],
      [4, "yellow"],
      [2, "chartreuse"],
      [1, "aquamarine"],
    ];
    for (let i = 0; i < 11; i++) {
      for (let j = colors.length-1; j > -1; j--) {
        if (i == colors[j][0] -1) {
          ctx.fillStyle = colors[j][1];
          break
        }
      }
      ctx.fillRect(40, c.height - 240 - 40 * i, 40, 40);
    }
    ctx.strokeRect(40, c.height - 240 - 40 * (this.ui.lvl-1), 40, 40);
  }
  buildBuildings() {
    new Building({
      x: c.width/2 + 100,
      y: -1700,
      w: 80,
      stories: 9,
      lvl: 10,
      top: new PowerUp({effect:["dmg", 1]}),
    })
    new Building({
      x: c.width/2 + 150,
      y: -1600,
      w: 80,
      stories: 9,
      lvl: 10,
      top: new PowerUp({effect:["dmg", 1]}),
    })
    new Building({
      x: c.width/2 + 200,
      y: -1400,
      w: 80,
      stories: 5,
      lvl: 10,
      top: new PowerUp({effect:["dmg", 1]}),
    })
    new Building({
      x: c.width/2 + 200,
      y: -1400,
      w: 75,
      stories: 5,
      lvl: 10,
      top: new PowerUp({effect:["dmg", 1]}),
    })
    new Building({
      x: c.width/2 + 300,
      y: -1050,
      w: 100,
      stories: 1,
      lvl: 10,
      top: new PowerUp({effect:["lvl", 1]}),
    })
    new Building({
      x: c.width/2 + 105,
      y: -900,
      w: 80,
      stories: 9,
      lvl: 10,
      top: new PowerUp({effect:["dmg", 1]}),
    })
    new Building({
      x: c.width/2 + 250,
      y: -800,
      w: 80,
      stories: 9,
      lvl: 10,
      top: new PowerUp({effect:["dmg", 1]}),
    })
    new Building({
      x: c.width/2 + 300,
      y: -650,
      w: 80,
      stories: 9,
      lvl: 10,
      top: new PowerUp({effect:["dmg", 1]}),
    })


    new Building({
      x: c.width/2 - 250,
      y: -1700,
      w: 80,
      stories: 9,
      lvl: 7,
      top: new PowerUp({effect:["lvl", 1]}),
    })
    new Building({
      x: c.width/2 - 400,
      y: -1650,
      w: 80,
      stories: 9,
      lvl: 7,
      top: new PowerUp({effect:["lvl", 1]}),
    })
    new Building({
      x: c.width/2 - 400,
      y: -1600,
      w: 25,
      stories: 6,
      lvl: 7,
      top: new PowerUp({effect:["w", 10]}),
    })
    new Building({
      x: c.width/2 - 300,
      y: -1500,
      w: 50,
      stories: 6,
      lvl: 7,
      top: new PowerUp({effect:["dmg", 1]}),
    })
    new Building({
      x: c.width/2 - 350,
      y: -1550,
      w: 35,
      stories: 8,
      lvl: 7,
      top: new PowerUp({effect:["lvl", 1]}),
    })
    new Building({
      x: c.width/2 - 500,
      y: -1700,
      w: 35,
      stories: 8,
      lvl: 7,
      top: new PowerUp({effect:["w", 10]}),
    })
    new Building({
      x: c.width/2 - 200,
      y: -1600,
      w: 50,
      stories: 4,
      lvl: 7,
      top: new PowerUp({effect:["dmg", 10]}),
    })

    new Building({ // evil lair
      x: c.width/2,
      y: -600,
      w: 80,
      stories: 20,
      lvl: 11,
      top: new Video({}),
    })

    new Building({
      x: c.width/2 - 400,
      y: -1300,
      w: 50,
      stories: 6,
      lvl: 4,
      top: new PowerUp({effect:["lvl", 1]}),
    })
    new Building({
      x: c.width/2 - 300,
      y: -1200,
      w: 50,
      stories: 6,
      lvl: 4,
      top: new PowerUp({effect:["dmg", 1]}),
    })
    new Building({
      x: c.width/2 - 250,
      y: -1250,
      w: 50,
      stories: 4,
      lvl: 4,
      top: new PowerUp({effect:["w", 10]}),
    })
    new Building({
      x: c.width/2 - 200,
      y: -1200,
      w: 50,
      stories: 8,
      lvl: 4,
      top: new PowerUp({effect:["lvl", 1]}),
    })
    new Building({
      x: c.width/2 - 200,
      y: -900,
      w: 60,
      stories: 4,
      lvl: 4,
      top: new PowerUp({effect:["w", 10]}),
    })
    new Building({
      x: c.width/2 - 300,
      y: -1000,
      w: 60,
      stories: 4,
      lvl: 4,
      top: new PowerUp({effect:["lvl", 1]}),
    })
    new Building({
      x: c.width/2 - 200,
      y: -800,
      w: 60,
      stories: 4,
      lvl: 4,
      top: new PowerUp({effect:["w", 10]}),
    })
    new Building({
      x: c.width/2 - 150,
      y: -700,
      w: 25,
      stories: 4,
      lvl: 4,
      top: new PowerUp({effect:["w", 10]}),
    })
    new Building({
      x: c.width/2 - 300,
      y: -700,
      w: 45,
      stories: 10,
      lvl: 4,
      top: new PowerUp({effect:["dmg", 1]}),
    })
    new Building({ // left side
      x: c.width/2 - 200,
      y: -500,
      w: 45,
      stories: 7,
      lvl: 4,
      top: new PowerUp({effect:["dmg", 1]}),
    })
    new Building({
      x: c.width/2 - 250,
      y: -600,
      w: 45,
      stories: 7,
      lvl: 4,
      top: new PowerUp({effect:["w", 10]}),
    })

    new Building({ // lvl 3 & 4
      x: c.width/2 - 50,
      y: -500,
      w: 25,
      stories: 10,
      lvl: 2,
      top: new PowerUp({effect:["lvl", 1]}),
    })
    new Building({
      x: c.width/2 + 50,
      y: -500,
      w: 25,
      stories: 10,
      lvl: 2,
      top: new PowerUp({effect:["lvl", 1]}),
    })

    new Building({
      x: 800,
      y: -150,
      w: 25,
      stories: 3,
      lvl: 2,
      top: new PowerUp({effect:["w", 10]}),
    })
    new Building({
      x: 400,
      y: -150,
      w: 25,
      stories: 3,
      lvl: 2,
      top: new PowerUp({effect:["dmg", 1]}),
    })
    new Building({
      x: 750,
      y: -200,
      w: 25,
      stories: 3,
      lvl: 2,
      top: new PowerUp({effect:["w", 10]}),
    })
    new Building({
      x: 450,
      y: -200,
      w: 25,
      stories: 3,
      lvl: 2,
      top: new PowerUp({effect:["dmg", 1]}),
    })
    new Building({
      x: 700,
      y: -300,
      w: 25,
      stories: 3,
      lvl: 2,
      top: new PowerUp({effect:["w", 10]}),
    })
    new Building({
      x: 500,
      y: -300,
      w: 25,
      stories: 3,
      lvl: 2,
      top: new PowerUp({effect:["dmg", 1]}),
    })
    new Building({
      x: 500,
      y: -50,
      w: 25,
      stories: 3,
      lvl: 2,
      top: new PowerUp({effect:["w", 10]}),
    })
    new Building({
      x: 700,
      y: -50,
      w: 25,
      stories: 3,
      lvl: 2,
      top: new PowerUp({effect:["dmg", 1]}),
    })

    new Building({
      x: c.width/2,
      y: c.width/6,
      w: 25,
      stories: 5,
      lvl: 1,
      top: new PowerUp({effect:["lvl", 1]}),
    })
  }
  handleCollision() {
    for (let i = 0; i < this.children.length; i++) {
      for (let j = i+1; j < this.children.length; j++) {
        if (this.children[i].isColliding(this.children[j])) {
          this.children[i].onHit(this.children[j]);
          this.children[j].onHit(this.children[i]);
        }
      }
    }
  }
}
