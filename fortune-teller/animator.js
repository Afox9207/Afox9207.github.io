'use strict';

import states from "./states.js";

const animator = (() => {
  let request;
  let previousTime;

  function start() {
    request = requestAnimationFrame(nextFrame);
    previousTime = null;
  }
  function stop() {
    cancelAnimationFrame(request);
  }
  function nextFrame(timeStamp) {
    request = requestAnimationFrame(nextFrame);
    if (previousTime) {
      states.update(timeStamp - previousTime);
    }
    previousTime = timeStamp;
  }

  return Object.freeze({
    start: start,
    stop: stop
  });
})();

export default animator;