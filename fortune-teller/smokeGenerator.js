'use strict';

import SmokeGroup from "./SmokeGroup.js";

const maxSize = 0.1184;
const growRate = 0.0002;
const frameInterval = 1000 / 30;
const numberOfFrames = 45;
const frameSize = 128;
const lifeSpan = 2000;

const smokeGenerator = (() => {
  const duration = 7000;
  let timeElapsed = 0;
  const smokeInterval = 1000 / 60;
  let smokeTimer = 0;
  const canvas = document.getElementById('orb-canvas');
  let canvasSize;
  const ctx = canvas.getContext('2d');
  const smokeGroups = [];
  const smoke = document.getElementById('smoke');

  function setSize(orbSize) {
    const dpi = window.devicePixelRatio;

    canvas.width = orbSize * dpi;
    canvas.height = orbSize * dpi;

    canvasSize = orbSize;

    canvas.style.width = canvasSize + 'px';
    canvas.style.height = canvasSize + 'px';

    ctx.scale(dpi, dpi);

    ctx.imageSmoothingEnabled = false;
  }
  function start() {
    timeElapsed = 0;
  }
  function create(deltaTime) {
    smokeTimer += deltaTime;

    while (smokeTimer >= smokeInterval) {
      const timePast = smokeTimer - smokeInterval;
      smokeGroups.unshift(new SmokeGroup(timePast));
      smokeTimer -= smokeInterval;
    }
  }
  function calculateFrame() {
    return Math.floor(timeElapsed / frameInterval) % numberOfFrames;
  }
  function calculateGroupSize(lifeTime) {
    let size;

    if (lifeTime < lifeSpan) {
      size = lifeTime * growRate;
      if (size > maxSize) size = maxSize;
    } else {
      size = maxSize - (lifeTime - lifeSpan) * growRate;
    }

    return size;
  }
  function calculateCloudPositions(group, offset) {
    const array = [];

    group.velocities.forEach(velocity => {
      let hypotenuse = group.lifeTime * velocity.speed;
      let x;
      let y;

      if (hypotenuse > 0.5) hypotenuse = 0.5;

      x = 0.5 - offset + Math.cos(velocity.angle) * hypotenuse;
      y = 0.5 - offset + Math.sin(velocity.angle) * hypotenuse;

      array.push({ x: x, y: y });
    });

    return array;
  }
  function scaleUnit(unit) {
    return Math.floor(unit * canvasSize);
  }
  function update(deltaTime) {
    let frame;

    timeElapsed += deltaTime;
    frame = calculateFrame();
    ctx.clearRect(0, 0, canvasSize, canvasSize);

    smokeGroups.forEach((group, index) => {
      let size;

      group.lifeTime += deltaTime;
      size = calculateGroupSize(group.lifeTime);

      if (size > 0) {
        const offset = size / 2;
        const positions = calculateCloudPositions(group, offset);

        // scale units
        size = scaleUnit(size);
        positions.forEach(position => {
          position.x = scaleUnit(position.x);
          position.y = scaleUnit(position.y);
        });

        drawSmokeGroup(frame, size, positions)

      } else {
        smokeGroups.splice(index, 1);
      }
    });
  }
  function drawSmokeGroup(frame, size, positions) {
    positions.forEach(position => {
      ctx.drawImage(
        smoke,
        frameSize * frame,
        0,
        frameSize,
        frameSize,
        position.x,
        position.y,
        size,
        size
      );
    });
  }
  
  return Object.freeze({
    setSize: setSize,
    start: start,
    create: create,
    update: update,
    get isDone() {
      if (timeElapsed >= duration) {
        return true;
      }
    },
    get doCloudsExist() {
      if (smokeGroups.length !== 0) return true;
    }
  });
})();

export default smokeGenerator;