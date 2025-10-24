'use strict';

import orb from "./orb.js";
import smokeGenerator from "./smokeGenerator.js";
import answer from "./answer.js";

function handleResize() {
  const appContainer = document.getElementById('app-container');
  const appContainerRect = appContainer.getBoundingClientRect();
  const maxScreenSize = Math.min(appContainerRect.width, appContainerRect.height);
  const minMargin = 16;
  const maxMargin = 48;
  const idealMarginPercentage = .08;
  let margin;
  let orbSize;
  let scale;

  function calculateMarginPercentageSize() {
    return maxScreenSize * idealMarginPercentage;
  }

  if (minMargin > calculateMarginPercentageSize()) {
    margin = minMargin;
  } else if (maxMargin < calculateMarginPercentageSize()) {
    margin = maxMargin;
  } else {
    margin = calculateMarginPercentageSize();
  }

  orbSize = Math.floor(maxScreenSize - margin);
  if (orbSize > 1080) orbSize = 1080;
  scale = orbSize / 100;

  orb.setSize(orbSize, scale);
  smokeGenerator.setSize(orbSize);
  answer.setSize(scale);
}

export default handleResize;