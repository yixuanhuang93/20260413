let seaweeds = [];

function setup() {
  // 建立滿版畫布
  createCanvas(windowWidth, windowHeight);

  // 初始化海草聚落
  for (let i = 0; i < 50; i++) {
    seaweeds.push(new Seaweed(random(width), height, random(100, 350)));
  }
}

function draw() {
  // 深海漸層感背景 (透明度略低於完全不透明，增加深度)
  background(5, 20, 45); 
  
  for (let s of seaweeds) {
    s.display();
  }

  // 隨機產生微小水泡
  if (frameCount % 10 === 0) {
    noStroke();
    fill(255, 255, 255, 50);
    circle(random(width), height - (frameCount % height), random(2, 5));
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}

class Seaweed {
  constructor(x, y, h) {
    this.x = x;
    this.y = y;
    this.h = h;
    this.segments = 10; 
    this.phaseOffset = random(1000); // 不同株的擺動位移
    this.swaySpeed = random(0.02, 0.05);
    this.thickness = random(4, 10);
  }

  display() {
    stroke(60, 180, 120, 150); // 半透明海草綠
    strokeWeight(this.thickness);
    noFill();
    beginShape();
    for (let i = 0; i <= this.segments; i++) {
      // 使用 sin(frameCount) 配合分段 i，讓越高處擺動幅度越大
      let dx = sin(frameCount * this.swaySpeed + this.phaseOffset + i * 0.2) * (i * 3);
      let dy = - (this.h / this.segments) * i;
      curveVertex(this.x + dx, this.y + dy);
    }
    endShape();
  }
}
