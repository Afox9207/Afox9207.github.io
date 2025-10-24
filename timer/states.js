'use strict';

import buttons from "./buttons.js";
import stopWatch from "./stopWatch.js";

const states = (() => {
  // Enum
  const Enum = Object.freeze({
    INITIAL: 0,
    RUNNING: 1,
    PAUSED: 2,
    LAP_MODE_INITIAL: 3,
    LAP_MODE_RUNNING: 4,
    LAP_MODE_PAUSED: 5,
  });

  // States
  const initial = Object.freeze({
    enter() {
      buttons.remove();
      buttons.add('START');
      stopWatch.reset();
    },
    handleInput(input) {
      switch (input) {
        case 'START':
          set('RUNNING');
          break;
      }
    }
  });
  const running = Object.freeze({
    enter() {
      buttons.remove();
      buttons.add('STOP');
      buttons.add('RESET');
      buttons.add('LAP');
      stopWatch.start();
    },
    handleInput(input) {
      switch (input) {
        case 'STOP':
          set('PAUSED');
          break;
        case 'RESET':
          set('INITIAL');
          break;
        case 'LAP':
          set('LAP_MODE_INITIAL');
          break;
      }
    },
    update() {
      stopWatch.updateTotalTimeDisplay();
    }
  });
  const paused = Object.freeze({
    enter() {
      buttons.remove();
      buttons.add('START');
      buttons.add('RESET');
      stopWatch.pause();
    },
    handleInput(input) {
      switch (input) {
        case 'START':
          set('RUNNING');
          break;
        case 'RESET':
          set('INITIAL');
          break;
      }
    }
  });
  const lapModeInitial = Object.freeze({
    enter() {
      stopWatch.createCurrentLapElement();
      stopWatch.initialLapRecords();
      stopWatch.createCurrentLapElement();
      stopWatch.pause();
      set('LAP_MODE_RUNNING');
    }
  });
  const lapModeRunning = Object.freeze({
    enter() {
      buttons.remove();
      buttons.add('STOP');
      buttons.add('RESET');
      buttons.add('LAP');
      stopWatch.start();
    },
    handleInput(input) {
      switch (input) {
        case 'STOP':
          set('LAP_MODE_PAUSED');
          break;
        case 'RESET':
          set('INITIAL');
          break;
        case 'LAP':
          stopWatch.recordLap();
          stopWatch.createCurrentLapElement();
          break;
      }
    },
    update() {
      stopWatch.updateTotalTimeDisplay();
      stopWatch.updateCurrentLapDisplay();
    }
  });
  const lapModePaused = Object.freeze({
    enter() {
      buttons.remove();
      buttons.add('START');
      buttons.add('RESET');
      stopWatch.pause();
    },
    handleInput(input) {
      switch (input) {
        case 'START':
          set('LAP_MODE_RUNNING');
          break;
        case 'RESET':
          set('INITIAL');
          break;
      }
    }
  });

  // States Array
  const states = [
    initial,
    running,
    paused,
    lapModeInitial,
    lapModeRunning,
    lapModePaused
  ];
  let current;

  // Functions
  function set(state) {
    console.log(state);
    current = states[Enum[state]];
    current.enter();
  }
  function handleInput(input) {
    current.handleInput(input);
  }
  function update(deltaTime) {
    current.update(deltaTime);
  }

  // Initialize
  set('INITIAL');

  return {
    handleInput: handleInput,
    update: update
  };
})();

export default states;