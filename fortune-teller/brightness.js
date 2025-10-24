'use strict';

import background from "./background.js";
import orb from "./orb.js";

const brightness = (() => {
  const duration = 1000;
  let isForward = true;
  let timeElapsed = 0;

  function startTransition() {
    timeElapsed = 0;
  }
  function update(deltaTime) {
    let progress;
    
    timeElapsed += deltaTime;
    progress = timeElapsed / duration;
    if (progress > 1) progress = 1;

    orb.updateTransition(isForward, progress);
    background.updateTransition(isForward, progress);

    if (progress === 1) isForward = !isForward;
  }

  return Object.freeze({
    startTransition: startTransition,
    update: update,
    get isDone() {
      if (timeElapsed >= duration) {
        return true;
      }
    }
  });
})();

export default brightness;