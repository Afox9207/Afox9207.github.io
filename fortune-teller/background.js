'use strict';

const background = (() => {
  const background = document.getElementById('background');

  function updateTransition(isForward, progress) {
    let brightness;

    if (isForward) {
      brightness = 1 - (progress * 0.5);
    } else {
      brightness = 0.5 + (progress * 0.5);
    }

    background.style.filter = `brightness(${brightness})`;
  }

  return Object.freeze({
    updateTransition: updateTransition
  });
})();

export default background;