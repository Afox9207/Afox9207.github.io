'use strict';

import states from "./states.js";
import buttons from "./buttons.js";
import stopWatch from "./stopWatch.js";
import handleResize from "./handleResize.js";

handleResize();
window.addEventListener('resize', handleResize);
