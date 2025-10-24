'use strict';

import states from "./states.js";

function handleInput() {
  states.handleInput();
}

const button = Object.freeze({
  makePressable: () => {
    const button = document.getElementById('orb');

    button.removeAttribute('disabled');
    button.style.cursor = 'pointer';
    button.addEventListener('click', handleInput);
  },
  disable: () => {
    const button = document.getElementById('orb');

    button.setAttribute('disabled', '');
    button.style.cursor = 'none';
    button.removeEventListener('click', handleInput);
  }
});

export default button;