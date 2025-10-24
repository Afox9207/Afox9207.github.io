'use strict';

import states from "./states.js";

const stopWatch = (() => {
  let request;
  let previousTimeStamp;
  let currentLapTime;
  let totalTime;
  let slowestTime;
  let fastestTime;
  let slowestTimeElement;
  let fastestTimeElement;
  const lapTimes = [];
  const totalTimeElement = document.getElementById('running-time');
  let currentLapContainer;
  let currentLapTimeElement;
  let currentLapTotalTimeElement;
  
  // Helper Functions
  function formatTime(ms) {
    let remainingTime = ms;
    let hours;
    let minutes;
    let seconds;
    let centiSeconds;

    function calculateUnit(ms) {
      const unit = Math.floor(remainingTime / ms);
      remainingTime -= unit * ms;
      
      return unit;
    }
    function formatUnit(unit) {
      return unit.toString().padStart(2, '0');
    }

    hours = calculateUnit(36000000);
    minutes = calculateUnit(60000);
    seconds = calculateUnit(1000);
    centiSeconds = calculateUnit(10);

    hours = formatUnit(hours);
    minutes = formatUnit(minutes);
    seconds = formatUnit(seconds);
    centiSeconds = formatUnit(centiSeconds);

    return `${hours}:${minutes}:${seconds}:${centiSeconds}`;
  }

  // Update current state
  function update(timeStamp) {
    request = requestAnimationFrame(update);
    if (previousTimeStamp) {
      const deltaTime = timeStamp - previousTimeStamp;
      updateTime(deltaTime);
      states.update();
    }
    previousTimeStamp = timeStamp;
  }

  function updateTime(deltaTime) {
    totalTime += deltaTime;
    currentLapTime += deltaTime;
  }

  // Update displays
  function updateTotalTimeDisplay() {
    totalTimeElement.innerText = formatTime(totalTime);
  }
  function updateCurrentLapDisplay() {
    currentLapTimeElement.innerText = formatTime(currentLapTime);
    currentLapTotalTimeElement.innerText = formatTime(totalTime);
  }

  // Clock functions
  function start() {
    request = requestAnimationFrame(update);
    totalTimeElement.classList = 'running-time running-time--started';
  }
  function pause() {
    cancelAnimationFrame(request);
    previousTimeStamp = null;
    totalTimeElement.classList = 'running-time running-time--paused';
  }
  function reset() {
    cancelAnimationFrame(request);
    previousTimeStamp = null;
    totalTime = 0;
    currentLapTime = 0;
    slowestTime = null;
    fastestTime = null;
    slowestTimeElement = null;
    fastestTimeElement = null;
    lapTimes.forEach(element => element.remove());
    lapTimes.splice(0);
    updateTotalTimeDisplay();
    totalTimeElement.classList = 'running-time';
  }

  // Lap functions
  function createCurrentLapElement() {
    const parent = document.getElementById('lap-times');
    currentLapContainer = document.createElement('div');
    const lapNumber = document.createElement('div');
    currentLapTimeElement = document.createElement('div');
    currentLapTotalTimeElement = document.createElement('div');

    currentLapContainer.classList = 'lap-time';
    lapNumber.innerText = (lapTimes.length + 1).toString().padStart(2, '0');
    currentLapTimeElement.innerText = formatTime(currentLapTime);
    currentLapTotalTimeElement.innerText = formatTime(totalTime);

    parent.append(currentLapContainer);
    currentLapContainer.append(lapNumber);
    currentLapContainer.append(currentLapTimeElement);
    currentLapContainer.append(currentLapTotalTimeElement);

    currentLapContainer.scrollIntoView({ behavior: 'smooth' });

    lapTimes.push(currentLapContainer);
  }
  function initialLapRecords() {
    slowestTime = currentLapTime;
    fastestTime = currentLapTime;
    slowestTimeElement = currentLapContainer;
    fastestTimeElement = currentLapContainer;
    currentLapTime = 0;
  }
  function recordLap() {
    slowestTimeElement.classList = 'lap-time';
    fastestTimeElement.classList = 'lap-time';
    if (currentLapTime > slowestTime) {
      slowestTime = currentLapTime;
      slowestTimeElement = currentLapContainer;
    } else if (currentLapTime < fastestTime) {
      fastestTime = currentLapTime;
      fastestTimeElement = currentLapContainer;
    }
    slowestTimeElement.classList = 'lap-time lap-time--slowest';
    fastestTimeElement.classList = 'lap-time lap-time--fastest';
    currentLapTime = 0;
  }

  return {
    start: start,
    pause: pause,
    reset: reset,
    createCurrentLapElement: createCurrentLapElement,
    initialLapRecords: initialLapRecords,
    recordLap: recordLap,
    updateTime: updateTime,
    updateTotalTimeDisplay: updateTotalTimeDisplay,
    updateCurrentLapDisplay: updateCurrentLapDisplay
  };
})();

export default stopWatch;