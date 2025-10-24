'use strict';

function createVelocityValues() {
  const array = [];
  const maxSpeed = 0.00045;
  const numberOfClouds = 10

  for (let i = 0; i < numberOfClouds; ++i ) {
    array.push({
      angle: Math.random() * 360,
      speed: Math.random() * maxSpeed
    });
  }

  return array;
}

class SmokeGroup {
  constructor(timePast) {
    this.lifeTime = timePast;
    this.velocities = createVelocityValues();
  }
}

export default SmokeGroup;