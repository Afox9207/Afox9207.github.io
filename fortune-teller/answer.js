'use strict';

const answer = (() => {
  const answer = document.getElementById('orb-answer');
  const duration = 2000;
  let isForward = true;
  let timeElapsed = 0;

  function setSize(scale) {
    answer.style.fontSize = 10 * scale + 'px';
  }
  function generate() {
    const answers = [
      'It is certain',
      'It is decidedly so',
      'Without a doubt',
      'Yes definitely',
      'You may rely on it',
      'As I see it, yes',
      'Most likely',
      'Outlook good',
      'Yes',
      'Signs point to yes',
      'Reply hazy, try again',
      'Ask again later',
      'Better not tell you now',
      'Cannot predict now',
      'Concentrate and ask again',
      `Don’t count on it`,
      'My reply is no',
      'My sources say no',
      'Outlook not so good',
      'Very doubtful'
    ];
    const randomNumber = Math.floor(Math.random() * 20);

    answer.innerText = answers[randomNumber];
  }
  function startTransition() {
    timeElapsed = 0;
  }
  function update(deltaTime) {
    let progress;
    let scale;
    
    timeElapsed += deltaTime;
    progress = timeElapsed / duration;
    if (progress > 1) progress = 1;
    
    if (isForward) {
      scale = progress;
    } else {
      scale = 1 - progress;
    }

    answer.style.scale = scale;

    if (progress === 1) isForward = !isForward;
  }

  return Object.freeze({
    setSize: setSize,
    generate: generate,
    startTransition: startTransition,
    update: update,
    get isDone() {
      if (timeElapsed >= duration) {
        return true;
      }
    }
  });
})();

export default answer;