let robot, roundScore, totalScore, nextButton, replayButton, nextMove;
let squareGroup;

let squareValues = [];
let round = 1;
let nextRoundReady = false;
let replayReady = false;
let squarePathCount = 0;
let gameOn = false;

const count = 8;
const grid = 350;
const topMargin = 50;
const bottomMargin = 100;
const sideMargin = 50;
const w = 20;
const x = -1000;
const roundTotal = 5;

function setup() {
  let canvas = createCanvas(grid + sideMargin * 2, grid + (bottomMargin + topMargin));
  canvas.parent('canvas1');

  startText = new Sprite();
  startText.text = 'Click to Start';
  startText.textSize = '44';
  startText.width = width;
  startText.height = height;
  startText.color = 'white';
  startText.stroke = 'white';
  startText.collider = 'static';
}

function draw() {
  clear();
  background('white');

  if (!gameOn && startText.mouse.presses()) {
    startText.visible = false;
    startGame();
  }

  if (gameOn) {
    if (!nextRoundReady && !replayReady) {
      if (kb.presses('left')) {
        if (checkNextSquare(-1,0)) {
          robot.x -= squareGroup.width;
          squarePathCount++;
          roundScore.value = roundScore.squareValue - squarePathCount;
        }
      } else if (kb.presses('right')) {
        if (checkNextSquare(1,0)) {
          robot.x += squareGroup.width;
          squarePathCount++;
          roundScore.value = roundScore.squareValue - squarePathCount;
        }
      } else if (kb.presses('up')) {
        if (checkNextSquare(0,-1)) {
          robot.y -= squareGroup.height;
          squarePathCount++;
          roundScore.value = roundScore.squareValue - squarePathCount;
        }
      } else if (kb.presses('down')) {
        if (checkNextSquare(0,1)) {
          robot.y += squareGroup.height;
          squarePathCount++;
          roundScore.value = roundScore.squareValue - squarePathCount;
        }
      }

      for (square of squareGroup) {
        if (robot.overlaps(square)) {
          if (square.taken == false) {
            square.text = square.value;
            square.taken = true;
            roundScore.squareValue += square.value;
            roundScore.value = roundScore.squareValue - squarePathCount;
            
            if (square.value == w) {
              square.color = 'gold';
              robot.visible = false;
            
              totalScore.value += roundScore.value;
              totalScore.text = "Total Score: " + totalScore.value;
              
              if (round < roundTotal) {
                showNextButton();
              } else {
                totalScore.text = "FINAL SCORE: " + totalScore.value;
                totalScore.x = width / 2;

                showReplayButton();
              }
            } else if (square.value > 0) {
              square.color = '#7cc485';
            } else if (square.value < 0) {
              square.color = '#f26666';
            } else {
              square.color = '#bdfffd';
            }
          }
        }
      }

    roundScore.text = "Round " + round + " Score: (" + roundScore.squareValue + " points) - (" + squarePathCount + " steps) = " + roundScore.value;
    } else if (nextRoundReady) {
      if (nextButton.mouse.presses()) {
        nextRound();
      }
    } else if (replayReady) {
      if (replayButton.mouse.presses()) {
        replayGame();
      }
    }
  }
}





function startGame() {
  squareGroup = new Group();
  squareGroup.width = grid / count;
  squareGroup.height = grid / count;
  squareGroup.collider = 'none';
  squareGroup.color = '#8ecae6';
  squareGroup.stroke = 'black';
  squareGroup.type = 'path';
  squareGroup.taken = false;
  squareGroup.layer = 0;
  squareGroup.textSize = 20;

  robot = new Sprite();
  robot.color = '#6c757d';
  robot.width = 20;
  robot.height = 20;
  robot.collider = 'kinematic';
  robot.layer = 10;
  robot.x = squareGroup.width * 1.5 + sideMargin;
  robot.y = height - bottomMargin - squareGroup.height / 2;

  totalScore = new Sprite();
  totalScore.x = sideMargin + 60;
  totalScore.y = topMargin - 25;
  totalScore.height = 10;
  totalScore.value = 0;
  totalScore.text = "Total Score: " + totalScore.value;
  totalScore.textSize = 20;
  totalScore.color = 'white';
  totalScore.stroke = 'white';
  totalScore.collider = 'none';

  roundScore = new Sprite();
  roundScore.y = topMargin + grid + 25;
  roundScore.height = 10;
  roundScore.value = 0;
  roundScore.squareValue = 0;
  roundScore.text = "Round " + round + " Score: (" + roundScore.squareValue + " points) - (" + squarePathCount + " steps) = " + roundScore.value;
  roundScore.textSize = 16;
  roundScore.color = 'white';
  roundScore.stroke = 'white';
  roundScore.collider = 'none';

  createGrid();
  gameOn = true;
}

function createGrid(){
  let y = squareGroup.width / 2;

  squareValues = [
    [-5,-5, 0, 5, x, 5, 0, 5],
    [ x, 0, 1, 0, 5, w, 0, 0],
    [ 2, 0, 0, x, 0, 0, 0, 0],
    [ 2, 0, 0,-5, 0, 0, x, 5],
    [ 0, x,-5, 0,-3, 0, x, 5],
    [ 5, 0, 0, 0, 0, 1, 0, 0],
    [-1, 2, 0, x, x,-3, 0, 0],
    [-1, 0, 1,-1,-5, 0, 2, 0]];

  for (let j = 0; j < count; j++) {
    for (let i = 0; i < count; i++) {
      let square = new squareGroup.Sprite();
      square.x = sideMargin + i * square.width + square.width / 2;
      square.y = topMargin + y;
      square.value = squareValues[j][i];

      if (square.value == x) {
        square.color = 'black';
        square.type = 'wall';
      }
      else if (square.value == w) {
        square.color = 'gold';
        square.type = 'finish';
      } 
    }
      y += squareGroup.width;
  }
}

function checkNextSquare(hor, vert){
  // Left border
  if (robot.x + (hor * squareGroup.width) < sideMargin) {
    return false;
  } 
  // Right border
  else if (robot.x + (hor * squareGroup.width) > width - sideMargin) {
    return false;
  } 
  // Top border
  else if (robot.y + (vert * squareGroup.height) < topMargin) {
    return false;
  } 
  // Bottom border
  else if (robot.y + (vert * squareGroup.height) > height - bottomMargin) {
    return false;
  }

  for (square of squareGroup) {
    if (Math.abs(robot.x + (hor * squareGroup.width) - square.x) < 10 && Math.abs(robot.y + (vert * squareGroup.height) - square.y) < 10) {
      // Wall square
      if (square.type == 'wall') {
        return false;
      }
    }
  }

  return true;
}

function showNextButton() {
  nextButton = new Sprite();
  nextButton.color = '#ffb703';
  nextButton.y = roundScore.y + 40;
  nextButton.w = 180;
  nextButton.h = 40;
  nextButton.text = "Click For Next Round";
  nextButton.textSize = 16;
  nextButton.collider = 'static';

  nextRoundReady = true;
}

function nextRound() {
  for (square of squareGroup) {
    if (square.type == 'finish') {
      square.color = 'gold';
    } else if (square.type == 'wall') {
      square.color = 'black';  
    } else {
      square.color = squareGroup.color;
    }
    square.text = '';
    square.taken = false;
  }
  squarePathCount = 0;
  roundScore.value = 0;
  roundScore.squareValue = 0;
  roundScore.text = "Round " + round + " Score: (" + roundScore.squareValue + " points) - (" + squarePathCount + " steps) = " + roundScore.value;
  robot.x = squareGroup.width * 1.5 + sideMargin;
  robot.y = height - bottomMargin - squareGroup.height / 2;
  robot.visible = true;

  nextRoundReady = false;
  nextButton.visible = false;
  round++;
}

function showReplayButton() {
  replayButton = new Sprite();
  replayButton.color = '#219ebc';
  replayButton.y = roundScore.y + 40;
  replayButton.w = 180;
  replayButton.h = 40;
  replayButton.text = "Replay Game";
  replayButton.textSize = 16;
  replayButton.collider = 'static';

  replayReady = true;
}

function replayGame() {
  allSprites.remove();
  startGame();

  round = 1;
  nextRoundReady = false;
  replayReady = false;
  squarePathCount = 0;
  gameOn = true;

  totalScore.value = 0;
  totalScore.text = "Total Score: " + totalScore.value;
  
  roundScore.value = 0;
  roundScore.squareValue = 0;
  roundScore.text = "Round " + round + " Score: (" + roundScore.squareValue + " points) - (" + squarePathCount + " steps) = " + roundScore.value;
  
  robot.x = squareGroup.width * 1.5 + sideMargin;
  robot.y = height - bottomMargin - squareGroup.height / 2;
  robot.visible = true;

  replayButton.visible = false;
}