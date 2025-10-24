'use strict';

import states from "./states.js";

const buttons = (() => {
  // Create buttons from template
  const Template = Object.freeze({
    START: {
      text: 'start',
      classList: 'stop-watch-button stop-watch-button--cta stop-watch-button--start',
      handler: () => states.handleInput('START')
    },
    STOP: { 
      text: 'stop',
      classList: 'stop-watch-button stop-watch-button--cta stop-watch-button--stop',
      handler: () => states.handleInput('STOP')
    },
    RESET: {
      text: 'reset',
      classList: 'stop-watch-button',
      handler: () => states.handleInput('RESET')
    },
    LAP: {
      text: 'lap',
      classList: 'stop-watch-button',
      handler: () => states.handleInput('LAP')
    }
  });

  // Keep track of onscreen buttons
  const onscreen = [];

  // Functions
  function add(button) {
    const child = document.createElement('button');
    child.type = 'button';
    child.classList = Template[button].classList;
    child.innerText = Template[button].text;
    child.addEventListener('click', Template[button].handler);
    document.getElementById('stop-watch-buttons').append(child);
    onscreen.push({ element: child, handler: Template[button].handler });
  }
  function remove() {
    onscreen.forEach(button => {
      button.element.removeEventListener('click', button.handler);
      button.element.remove();
    });
    onscreen.splice(0);
  }

  return {
    add: add,
    remove: remove
  };
})();

export default buttons;