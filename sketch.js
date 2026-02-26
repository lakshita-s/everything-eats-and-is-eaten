let str = 'everything eats and is eaten, ';
let font, img, song;
let rings = [];
let colorOffset = 0;

function preload() {
  font = loadFont('UnifrakturMaguntia-Regular.otf');
  img = loadImage('b-2.png');
  song = loadSound('everythng.m4a');
}

function setup() {
  createCanvas(600, 600);
  textFont(font);
  textAlign(CENTER, BASELINE);
  imageMode(CENTER);

  let minR = min(width, height) / 10;
  let maxR = min(width, height) / 1.8;
  let numRings = 7;

   // build each ring with its own radius, speed, direction, font size, and letters
  for (let r = 0; r < numRings; r++) {
    let radius = lerp(minR, maxR, r / (numRings - 1)); 
    
    // evenly space rings from center outward
    let direction = r % 2 === 0 ? 1 : -1;              
    // alternate spin direction each ring
    let fontSize = map(radius, minR, maxR, 10, 35);     
    // bigger text on outer rings
    rings.push({
      radius,
      ringSpeed: 0.2,
      direction,
      fontSize,
      angle: r * 37,        
      // stagger starting angles so rings don't all line up
      letters: [...str]     
      // split string into individual characters
    });
  }
}

// click anywhere to play or pause the song
function mousePressed() {
  song.isPlaying() ? song.pause() : song.play();
}

// returns a color for each letter based on its position in the traveling wave
function getLetterColor(i) {
  let pos = (colorOffset + i * (360 / str.length)) % 360;
  if (pos < 120) {
    let t = map(pos, 0, 60, 0, 255);
    return color(255, 255 - t, t); // yellow → pink sweep
  }
  return color(255); // white outside the wave
}

function drawCenterText() {
  push();
  fill("rgb(236,180,25)");
  textSize(13);
  text('time is fed.', width / 2, height / 2);
  pop();
}

function draw() {
  background(10);

  // draw image
  push();
  tint(255, 50);
  image(img, width / 2, height / 2 - 20, 500, 500);
  pop();

  colorOffset += 0.5; // advance the color wave each frame

  // draw all rings
  push();
  translate(width / 2, height / 2); // move origin to canvas center
  for (let ring of rings) {
    ring.angle += ring.ringSpeed * ring.direction; // rotate the ring
    let angleBetweenLetters = TWO_PI / ring.letters.length; // divide circle evenly per letter
    textSize(ring.fontSize);

    push();
    rotate(radians(ring.angle));
    for (let i = 0; i < ring.letters.length; i++) {
      push();
      rotate(i * angleBetweenLetters); // move to this letter's position on the circle
      translate(0, -ring.radius);      // push outward to the ring's radius
      fill(getLetterColor(i));
      noStroke();
      text(ring.letters[i], 0, 0);
      pop();
    }
    pop();
  }
  pop();

  drawCenterText(); // "time is fed." at the center
}