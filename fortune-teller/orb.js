'use strict';

const orb = (() => {
  const orb = document.getElementById('orb');
  let isTransitioning = false;
  let isActive = false;
  const defaultBlurValues = {
    innerWhite: null,
    innerColor: null,
    outerWhite: null,
    outerColor: null
  };
  const activeBlurValues = {
    innerWhite: null,
    innerColor: null,
    outerWhite: null,
    outerColor: null
  };
  const blurValueRanges = {
    innerWhiteRange: null,
    innerColorRange: null,
    outerWhiteRange: null,
    outerColorRange: null
  };

  function setSize(size, scale) {
    orb.style.width = size + 'px';
    orb.style.height = size + 'px';

    defaultBlurValues.innerWhite = 5 * scale;
    defaultBlurValues.innerColor = 10 * scale;
    defaultBlurValues.outerWhite = 1 * scale;
    defaultBlurValues.outerColor = 2 * scale;

    activeBlurValues.innerWhite = 10 * scale;
    activeBlurValues.innerColor = 20 * scale;
    activeBlurValues.outerWhite = 2 * scale;
    activeBlurValues.outerColor = 4 * scale;

    blurValueRanges.innerWhiteRange = activeBlurValues.innerWhite - defaultBlurValues.innerWhite;
    blurValueRanges.innerColorRange = activeBlurValues.innerColor - defaultBlurValues.innerColor;
    blurValueRanges.outerWhiteRange = activeBlurValues.outerWhite - defaultBlurValues.outerWhite;
    blurValueRanges.outerColorRange = activeBlurValues.outerColor - defaultBlurValues.outerColor;

    if (!isTransitioning) {
      let blur;

      if (!isActive) {
        blur = defaultBlurValues;
      } else {
        blur = activeBlurValues;
      }

      orb.style.boxShadow = `
        inset 0 0 ${blur.innerWhite}px var(--clr-white),
        inset 0 0 ${blur.innerColor}px var(--clr-primary),
        0 0 ${blur.outerWhite}px var(--clr-white),
        0 0 ${blur.outerColor}px var(--clr-primary)
        `;
    }
  }
  function toggleTransitioningFlag() {
    isTransitioning = !isTransitioning;
  }
  function toggleActiveFlag() {
    isActive = !isActive;
  }
  function updateTransition(isForward, progress) {
    const { innerWhiteRange, innerColorRange, outerWhiteRange, outerColorRange } = blurValueRanges;
    const blur = {};

    if (isForward) {
      const { innerWhite, innerColor, outerWhite, outerColor } = defaultBlurValues;

      blur.innerWhite = innerWhite + (progress * innerWhiteRange);
      blur.innerColor = innerColor + (progress * innerColorRange);
      blur.outerWhite = outerWhite + (progress * outerWhiteRange);
      blur.outerColor = outerColor + (progress * outerColorRange);
    } else {
      const { innerWhite, innerColor, outerWhite, outerColor } = activeBlurValues;

      blur.innerWhite = innerWhite - (progress * innerWhiteRange);
      blur.innerColor = innerColor - (progress * innerColorRange);
      blur.outerWhite = outerWhite - (progress * outerWhiteRange);
      blur.outerColor = outerColor - (progress * outerColorRange);
    }

    orb.style.boxShadow = `
      inset 0 0 ${blur.innerWhite}px var(--clr-white),
      inset 0 0 ${blur.innerColor}px var(--clr-primary),
      0 0 ${blur.outerWhite}px var(--clr-white),
      0 0 ${blur.outerColor}px var(--clr-primary)
      `;
  }

  return Object.freeze({
    setSize: setSize,
    toggleTransitioningFlag: toggleTransitioningFlag,
    toggleActiveFlag: toggleActiveFlag,
    updateTransition: updateTransition
  });
})();

export default orb;