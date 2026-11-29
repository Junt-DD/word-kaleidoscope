function setup() {
  createCanvas(windowWidth, windowHeight);
  colorMode(HSB, 360, 100, 100, 100);
  rectMode(CENTER);
  noFill();
  document.getElementById('saveBtn').onclick = () => saveCanvas('my-mandala', 'png');
  document.getElementById('shareBtn').onclick = () => {
    const msg = encodeURIComponent(`「${document.getElementById('wordInput').value}」の万華鏡を作りました！ #言葉の万華鏡`);
    window.open(`https://x.com/intent/tweet?text=${msg}&url=${encodeURIComponent(location.href)}`);
  };
}

function draw() {
  background(230, 50, 8, 12);
  translate(width / 2, height / 2);
  scale(min(width, height) / 650);

  const text = document.getElementById('wordInput').value;
  const symmetry = floor(map(mouseX, 0, width, 4, 12, true));

  for (let i = 0; i < text.length; i++) {
    const code = text.charCodeAt(i);
    const hue = (code * 37 + frameCount) % 360;
    const radius = 60 + i * 28 + sin(frameCount * 0.03 + i) * 15;
    const size = (code % 40) + 20;
    const shapeType = code % 4;
    stroke(hue, 80, 100, 75);
    strokeWeight(1.5);

    for (let j = 0; j < symmetry; j++) {
      push();
      rotate((TWO_PI / symmetry) * j + frameCount * 0.005 * (i % 2 === 0 ? 1 : -1));
      if (shapeType === 0) ellipse(radius, 0, size, size * 0.4);
      else if (shapeType === 1) rect(radius, 0, size * 0.65, size * 0.65);
      else if (shapeType === 2) triangle(radius - size * 0.4, -size * 0.3, radius - size * 0.4, size * 0.3, radius + size * 0.5, 0);
      else {
        ellipse(radius, 0, size * 0.6, size * 0.6);
        ellipse(radius, 0, size * 0.2, size * 0.2);
        line(0, 0, radius, 0);
      }
      pop();
    }
  }
}

function windowResized() { resizeCanvas(windowWidth, windowHeight); }

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
