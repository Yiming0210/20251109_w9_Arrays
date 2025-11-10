let x, y, d;
let offset = 0;
let numCircles = 10;
let spacing, offsetAmount;
let colorPalette = ['#55C4F2', '#B38450', '#F2A955', '#6B8F9D', '#736B62', '#55C4F2', '#B38450', '#F2A955', '#6B8F9D', '#736B62'];

function setup() {
  // Create a canvas that fills the entire browser window
  createCanvas(600, 600);
  
  x = width/2;
  y = height/2;
  
  d = width;
  spacing = d/numCircles;
  offsetAmount = spacing;

}

function draw() {

  d = width;
  offset = 0;
  spacing = d/numCircles;
  offsetAmount = spacing;
  
  for (let i = 0; i < numCircles; i++) 
    {

    fill(colorPalette[i]);
    ellipse(x + offset, y, d);
    d = d - spacing;
    
    offset += offsetAmount;
    
    if(offset > spacing || offset < -spacing) 
      {
      offsetAmount = offsetAmount * -1;
    }
  }
}