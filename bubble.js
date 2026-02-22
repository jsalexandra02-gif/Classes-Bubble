let bubbles = [];
let colors = ["#FF8243", "#FFC0CB", "#FCE883", "#069494"];

function setup() {
  createCanvas(500, 500);

  // create multiple bubble instances
  for (let i = 0; i < 12; i++) {
    bubbles.push(new Bubble(random(width), random(height)));
  }
}

function draw() {
  background("#FCE883"); // soft tropical yellow background

  // draw all bubble instances
  for (let i = 0; i < bubbles.length; i++) {
    bubbles[i].move();
    bubbles[i].display();
  }
}

// 🫧 Bubble Class
class Bubble {

  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.size = random(30, 70);
    this.speed = random(0.5, 2);
    this.color = random(colors);
  }

  // method to render bubble
  display() {
    let c = color(this.color);
    c.setAlpha(120); // soft transparency (0–255)
    noStroke();
    fill(c);
    ellipse(this.x, this.y, this.size);
  }

  // method for movement
  move() {
    this.y -= this.speed;

    // reset when bubble floats off screen
    if (this.y < -this.size) {
      this.y = height + this.size;
      this.x = random(width);
    }
  }
}