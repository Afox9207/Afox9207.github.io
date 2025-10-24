'use strict';

function handleResize() {
  const stopWatch = document.getElementById('stop-watch');
  const [appWidth, appHeight] = getDimensions(document.getElementById('app'));
  const [stopWatchWidth, stopWatchHeight] = getDimensions(stopWatch);

  function getDimensions(element) {
    const rect = element.getBoundingClientRect();
    return [rect.width, rect.height]
  }

  if (stopWatchWidth < appWidth) {
    stopWatch.classList.add('stop-watch--margin-inline');
  } else {
    stopWatch.classList.remove('stop-watch--margin-inline');
  }

  if (stopWatchHeight < appWidth) {
    stopWatch.classList.add('stop-watch--margin-block');
  } else {
    stopWatch.classList.remove('stop-watch--margin-block');
  }

  if (stopWatchWidth < appWidth && stopWatchHeight < appWidth) {
    stopWatch.classList.add('stop-watch--center');
  } else {
    stopWatch.classList.remove('stop-watch--center');
  }

  stopWatch.style.left = appWidth / 2 - stopWatchWidth / 2 + 'px';
  stopWatch.style.top = appHeight / 2 - stopWatchHeight / 2 + 'px';
}

export default handleResize;