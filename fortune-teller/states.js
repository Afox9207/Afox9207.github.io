'use strict';

import handleResize from "./handleResize.js";
import button from "./button.js";
import animator from "./animator.js";
import brightness from "./brightness.js";
import smokeGenerator from "./smokeGenerator.js";
import answer from "./answer.js";

const states = (() => {
  const Enum = Object.freeze({
    LOAD_IMAGES: 0,
    INITIAL: 1,
    FIRST_RUN: 2,
    GIVE_ANSWER: 3,
    READY: 4,
    ACTIVE: 5
  });

  const loadImages = Object.freeze({
    enter() {
      let imagesLoaded = 0;
      const backgroundElement = document.getElementById('background');
      const background = new Image();
      const smoke = document.getElementById('smoke');
      const images = [background, smoke];

      window.addEventListener('resize', handleResize);
      handleResize();

      images.forEach(image => image.addEventListener('load', () => {
        imagesLoaded++;
        if (imagesLoaded === 2) {
          backgroundElement.style.backgroundImage = `url(${background.src})`;
          set('INITIAL');
        };
      }));

      background.src = './resources/background.jpg';
      smoke.src = './resources/smoke.png';
    }
  });
  const initial = Object.freeze({
    enter() {
      button.makePressable();
    },
    handleInput() {
      button.disable();
      set('FIRST_RUN');
    }
  });
  const firstRun = Object.freeze({
    enter() {
      animator.start();
      brightness.startTransition();
      smokeGenerator.start();
    },
    update(deltaTime) {
      if (!brightness.isDone) brightness.update(deltaTime);
      if (!smokeGenerator.isDone) smokeGenerator.create(deltaTime);
      smokeGenerator.update(deltaTime);
      if (smokeGenerator.isDone && brightness.isDone) set('GIVE_ANSWER');
    }
  });
  const giveAnswer = Object.freeze({
    enter() {
      answer.generate();
      answer.startTransition();
      brightness.startTransition();
    },
    update(deltaTime) {
      if (!answer.isDone) answer.update(deltaTime);
      if (!brightness.isDone) brightness.update(deltaTime);
      if (smokeGenerator.doCloudsExist) smokeGenerator.update(deltaTime);
      if (!smokeGenerator.doCloudsExist && brightness.isDone && answer.isDone) set('READY');
    }
  });
  const ready = Object.freeze({
    enter() {
      animator.stop();
      button.makePressable();
    },
    handleInput() {
      button.disable();
      animator.start();
      set('ACTIVE');
    }
  });
  const active = Object.freeze({
    enter() {
      answer.startTransition();
      brightness.startTransition();
      smokeGenerator.start();
    },
    update(deltaTime) {
      if (!answer.isDone) answer.update(deltaTime);
      if (!brightness.isDone) brightness.update(deltaTime);
      if (!smokeGenerator.isDone) smokeGenerator.create(deltaTime);
      smokeGenerator.update(deltaTime);
      if (
        smokeGenerator.isDone && brightness.isDone && answer.isDone
      ) set('GIVE_ANSWER');
    }
  }); 

  const states = [
    loadImages,
    initial,
    firstRun,
    giveAnswer,
    ready,
    active
  ];
  let current;

  function set(state) {
    current = states[Enum[state]];
    if (current.enter) current.enter();
  }
  function handleInput() {
    current.handleInput();
  }
  function update(deltaTime) {
    current.update(deltaTime);
  }

  set('LOAD_IMAGES');

  return Object.freeze({
    set: set,
    handleInput: handleInput,
    update: update
  });
})();

export default states;