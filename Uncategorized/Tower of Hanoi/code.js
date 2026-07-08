// import visualization libraries {
const { Tracer, Array2DTracer, LogTracer, Layout, VerticalLayout } = require('algorithm-visualizer');
// }

const numberOfDisks = 5;
const towerCount = 3;
const towers = Array.from({ length: towerCount }, () => []);
for (let disk = numberOfDisks; disk >= 1; disk--) {
  towers[0].push(disk);
}

// define tracer variables {
const towerTracer = new Array2DTracer('Towers');
const logger = new LogTracer();
Layout.setRoot(new VerticalLayout([towerTracer, logger]));
const display = Array.from({ length: numberOfDisks + 1 }, () => Array(towerCount).fill(' '));

function updateDisplay() {
  for (let row = 0; row < numberOfDisks + 1; row++) {
    for (let tower = 0; tower < towerCount; tower++) {
      display[row][tower] = ' ';
    }
  }

  for (let tower = 0; tower < towerCount; tower++) {
    display[numberOfDisks][tower] = '|';
  }

  towers.forEach((stack, towerIndex) => {
    stack.forEach((disk, stackIndex) => {
      const row = numberOfDisks - 1 - stackIndex;
      display[row][towerIndex] = '█'.repeat(disk);
    });
  });

  towerTracer.set(display);
}

updateDisplay();
Tracer.delay();
// }

function moveDisks(count, source, auxiliary, target, sourceName, auxiliaryName, targetName) {
  if (count === 0) {
    return;
  }

  moveDisks(count - 1, source, target, auxiliary, sourceName, targetName, auxiliaryName);

  const disk = source.pop();
  target.push(disk);

  // logger {
  logger.println(`Move disk ${disk} from tower ${sourceName} to tower ${targetName}`);
  // }
  // visualize {
  updateDisplay();
  Tracer.delay();
  // }

  moveDisks(count - 1, auxiliary, source, target, auxiliaryName, sourceName, targetName);
}

logger.println(`Starting Tower of Hanoi with ${numberOfDisks} disks`);
moveDisks(numberOfDisks, towers[0], towers[1], towers[2], 'A', 'B', 'C');
logger.println('All disks have been moved to tower C');
