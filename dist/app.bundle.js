/******/ (function(modules) { // webpackBootstrap
/******/ 	// The module cache
/******/ 	var installedModules = {};
/******/
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/
/******/ 		// Check if module is in cache
/******/ 		if(installedModules[moduleId]) {
/******/ 			return installedModules[moduleId].exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = installedModules[moduleId] = {
/******/ 			i: moduleId,
/******/ 			l: false,
/******/ 			exports: {}
/******/ 		};
/******/
/******/ 		// Execute the module function
/******/ 		modules[moduleId].call(module.exports, module, module.exports, __webpack_require__);
/******/
/******/ 		// Flag the module as loaded
/******/ 		module.l = true;
/******/
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/
/******/
/******/ 	// expose the modules object (__webpack_modules__)
/******/ 	__webpack_require__.m = modules;
/******/
/******/ 	// expose the module cache
/******/ 	__webpack_require__.c = installedModules;
/******/
/******/ 	// define getter function for harmony exports
/******/ 	__webpack_require__.d = function(exports, name, getter) {
/******/ 		if(!__webpack_require__.o(exports, name)) {
/******/ 			Object.defineProperty(exports, name, { enumerable: true, get: getter });
/******/ 		}
/******/ 	};
/******/
/******/ 	// define __esModule on exports
/******/ 	__webpack_require__.r = function(exports) {
/******/ 		if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 			Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 		}
/******/ 		Object.defineProperty(exports, '__esModule', { value: true });
/******/ 	};
/******/
/******/ 	// create a fake namespace object
/******/ 	// mode & 1: value is a module id, require it
/******/ 	// mode & 2: merge all properties of value into the ns
/******/ 	// mode & 4: return value when already ns object
/******/ 	// mode & 8|1: behave like require
/******/ 	__webpack_require__.t = function(value, mode) {
/******/ 		if(mode & 1) value = __webpack_require__(value);
/******/ 		if(mode & 8) return value;
/******/ 		if((mode & 4) && typeof value === 'object' && value && value.__esModule) return value;
/******/ 		var ns = Object.create(null);
/******/ 		__webpack_require__.r(ns);
/******/ 		Object.defineProperty(ns, 'default', { enumerable: true, value: value });
/******/ 		if(mode & 2 && typeof value != 'string') for(var key in value) __webpack_require__.d(ns, key, function(key) { return value[key]; }.bind(null, key));
/******/ 		return ns;
/******/ 	};
/******/
/******/ 	// getDefaultExport function for compatibility with non-harmony modules
/******/ 	__webpack_require__.n = function(module) {
/******/ 		var getter = module && module.__esModule ?
/******/ 			function getDefault() { return module['default']; } :
/******/ 			function getModuleExports() { return module; };
/******/ 		__webpack_require__.d(getter, 'a', getter);
/******/ 		return getter;
/******/ 	};
/******/
/******/ 	// Object.prototype.hasOwnProperty.call
/******/ 	__webpack_require__.o = function(object, property) { return Object.prototype.hasOwnProperty.call(object, property); };
/******/
/******/ 	// __webpack_public_path__
/******/ 	__webpack_require__.p = "";
/******/
/******/
/******/ 	// Load entry module and return exports
/******/ 	return __webpack_require__(__webpack_require__.s = "./src/index.ts");
/******/ })
/************************************************************************/
/******/ ({

/***/ "./node_modules/animejs/lib/anime.es.js":
/*!**********************************************!*\
  !*** ./node_modules/animejs/lib/anime.es.js ***!
  \**********************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/*
 * anime.js v3.2.2
 * (c) 2023 Julian Garnier
 * Released under the MIT license
 * animejs.com
 */

// Defaults

var defaultInstanceSettings = {
  update: null,
  begin: null,
  loopBegin: null,
  changeBegin: null,
  change: null,
  changeComplete: null,
  loopComplete: null,
  complete: null,
  loop: 1,
  direction: 'normal',
  autoplay: true,
  timelineOffset: 0
};

var defaultTweenSettings = {
  duration: 1000,
  delay: 0,
  endDelay: 0,
  easing: 'easeOutElastic(1, .5)',
  round: 0
};

var validTransforms = ['translateX', 'translateY', 'translateZ', 'rotate', 'rotateX', 'rotateY', 'rotateZ', 'scale', 'scaleX', 'scaleY', 'scaleZ', 'skew', 'skewX', 'skewY', 'perspective', 'matrix', 'matrix3d'];

// Caching

var cache = {
  CSS: {},
  springs: {}
};

// Utils

function minMax(val, min, max) {
  return Math.min(Math.max(val, min), max);
}

function stringContains(str, text) {
  return str.indexOf(text) > -1;
}

function applyArguments(func, args) {
  return func.apply(null, args);
}

var is = {
  arr: function (a) { return Array.isArray(a); },
  obj: function (a) { return stringContains(Object.prototype.toString.call(a), 'Object'); },
  pth: function (a) { return is.obj(a) && a.hasOwnProperty('totalLength'); },
  svg: function (a) { return a instanceof SVGElement; },
  inp: function (a) { return a instanceof HTMLInputElement; },
  dom: function (a) { return a.nodeType || is.svg(a); },
  str: function (a) { return typeof a === 'string'; },
  fnc: function (a) { return typeof a === 'function'; },
  und: function (a) { return typeof a === 'undefined'; },
  nil: function (a) { return is.und(a) || a === null; },
  hex: function (a) { return /(^#[0-9A-F]{6}$)|(^#[0-9A-F]{3}$)/i.test(a); },
  rgb: function (a) { return /^rgb/.test(a); },
  hsl: function (a) { return /^hsl/.test(a); },
  col: function (a) { return (is.hex(a) || is.rgb(a) || is.hsl(a)); },
  key: function (a) { return !defaultInstanceSettings.hasOwnProperty(a) && !defaultTweenSettings.hasOwnProperty(a) && a !== 'targets' && a !== 'keyframes'; },
};

// Easings

function parseEasingParameters(string) {
  var match = /\(([^)]+)\)/.exec(string);
  return match ? match[1].split(',').map(function (p) { return parseFloat(p); }) : [];
}

// Spring solver inspired by Webkit Copyright © 2016 Apple Inc. All rights reserved. https://webkit.org/demos/spring/spring.js

function spring(string, duration) {

  var params = parseEasingParameters(string);
  var mass = minMax(is.und(params[0]) ? 1 : params[0], .1, 100);
  var stiffness = minMax(is.und(params[1]) ? 100 : params[1], .1, 100);
  var damping = minMax(is.und(params[2]) ? 10 : params[2], .1, 100);
  var velocity =  minMax(is.und(params[3]) ? 0 : params[3], .1, 100);
  var w0 = Math.sqrt(stiffness / mass);
  var zeta = damping / (2 * Math.sqrt(stiffness * mass));
  var wd = zeta < 1 ? w0 * Math.sqrt(1 - zeta * zeta) : 0;
  var a = 1;
  var b = zeta < 1 ? (zeta * w0 + -velocity) / wd : -velocity + w0;

  function solver(t) {
    var progress = duration ? (duration * t) / 1000 : t;
    if (zeta < 1) {
      progress = Math.exp(-progress * zeta * w0) * (a * Math.cos(wd * progress) + b * Math.sin(wd * progress));
    } else {
      progress = (a + b * progress) * Math.exp(-progress * w0);
    }
    if (t === 0 || t === 1) { return t; }
    return 1 - progress;
  }

  function getDuration() {
    var cached = cache.springs[string];
    if (cached) { return cached; }
    var frame = 1/6;
    var elapsed = 0;
    var rest = 0;
    while(true) {
      elapsed += frame;
      if (solver(elapsed) === 1) {
        rest++;
        if (rest >= 16) { break; }
      } else {
        rest = 0;
      }
    }
    var duration = elapsed * frame * 1000;
    cache.springs[string] = duration;
    return duration;
  }

  return duration ? solver : getDuration;

}

// Basic steps easing implementation https://developer.mozilla.org/fr/docs/Web/CSS/transition-timing-function

function steps(steps) {
  if ( steps === void 0 ) steps = 10;

  return function (t) { return Math.ceil((minMax(t, 0.000001, 1)) * steps) * (1 / steps); };
}

// BezierEasing https://github.com/gre/bezier-easing

var bezier = (function () {

  var kSplineTableSize = 11;
  var kSampleStepSize = 1.0 / (kSplineTableSize - 1.0);

  function A(aA1, aA2) { return 1.0 - 3.0 * aA2 + 3.0 * aA1 }
  function B(aA1, aA2) { return 3.0 * aA2 - 6.0 * aA1 }
  function C(aA1)      { return 3.0 * aA1 }

  function calcBezier(aT, aA1, aA2) { return ((A(aA1, aA2) * aT + B(aA1, aA2)) * aT + C(aA1)) * aT }
  function getSlope(aT, aA1, aA2) { return 3.0 * A(aA1, aA2) * aT * aT + 2.0 * B(aA1, aA2) * aT + C(aA1) }

  function binarySubdivide(aX, aA, aB, mX1, mX2) {
    var currentX, currentT, i = 0;
    do {
      currentT = aA + (aB - aA) / 2.0;
      currentX = calcBezier(currentT, mX1, mX2) - aX;
      if (currentX > 0.0) { aB = currentT; } else { aA = currentT; }
    } while (Math.abs(currentX) > 0.0000001 && ++i < 10);
    return currentT;
  }

  function newtonRaphsonIterate(aX, aGuessT, mX1, mX2) {
    for (var i = 0; i < 4; ++i) {
      var currentSlope = getSlope(aGuessT, mX1, mX2);
      if (currentSlope === 0.0) { return aGuessT; }
      var currentX = calcBezier(aGuessT, mX1, mX2) - aX;
      aGuessT -= currentX / currentSlope;
    }
    return aGuessT;
  }

  function bezier(mX1, mY1, mX2, mY2) {

    if (!(0 <= mX1 && mX1 <= 1 && 0 <= mX2 && mX2 <= 1)) { return; }
    var sampleValues = new Float32Array(kSplineTableSize);

    if (mX1 !== mY1 || mX2 !== mY2) {
      for (var i = 0; i < kSplineTableSize; ++i) {
        sampleValues[i] = calcBezier(i * kSampleStepSize, mX1, mX2);
      }
    }

    function getTForX(aX) {

      var intervalStart = 0;
      var currentSample = 1;
      var lastSample = kSplineTableSize - 1;

      for (; currentSample !== lastSample && sampleValues[currentSample] <= aX; ++currentSample) {
        intervalStart += kSampleStepSize;
      }

      --currentSample;

      var dist = (aX - sampleValues[currentSample]) / (sampleValues[currentSample + 1] - sampleValues[currentSample]);
      var guessForT = intervalStart + dist * kSampleStepSize;
      var initialSlope = getSlope(guessForT, mX1, mX2);

      if (initialSlope >= 0.001) {
        return newtonRaphsonIterate(aX, guessForT, mX1, mX2);
      } else if (initialSlope === 0.0) {
        return guessForT;
      } else {
        return binarySubdivide(aX, intervalStart, intervalStart + kSampleStepSize, mX1, mX2);
      }

    }

    return function (x) {
      if (mX1 === mY1 && mX2 === mY2) { return x; }
      if (x === 0 || x === 1) { return x; }
      return calcBezier(getTForX(x), mY1, mY2);
    }

  }

  return bezier;

})();

var penner = (function () {

  // Based on jQuery UI's implemenation of easing equations from Robert Penner (http://www.robertpenner.com/easing)

  var eases = { linear: function () { return function (t) { return t; }; } };

  var functionEasings = {
    Sine: function () { return function (t) { return 1 - Math.cos(t * Math.PI / 2); }; },
    Expo: function () { return function (t) { return t ? Math.pow(2, 10 * t - 10) : 0; }; },
    Circ: function () { return function (t) { return 1 - Math.sqrt(1 - t * t); }; },
    Back: function () { return function (t) { return t * t * (3 * t - 2); }; },
    Bounce: function () { return function (t) {
      var pow2, b = 4;
      while (t < (( pow2 = Math.pow(2, --b)) - 1) / 11) {}
      return 1 / Math.pow(4, 3 - b) - 7.5625 * Math.pow(( pow2 * 3 - 2 ) / 22 - t, 2)
    }; },
    Elastic: function (amplitude, period) {
      if ( amplitude === void 0 ) amplitude = 1;
      if ( period === void 0 ) period = .5;

      var a = minMax(amplitude, 1, 10);
      var p = minMax(period, .1, 2);
      return function (t) {
        return (t === 0 || t === 1) ? t : 
          -a * Math.pow(2, 10 * (t - 1)) * Math.sin((((t - 1) - (p / (Math.PI * 2) * Math.asin(1 / a))) * (Math.PI * 2)) / p);
      }
    }
  };

  var baseEasings = ['Quad', 'Cubic', 'Quart', 'Quint'];

  baseEasings.forEach(function (name, i) {
    functionEasings[name] = function () { return function (t) { return Math.pow(t, i + 2); }; };
  });

  Object.keys(functionEasings).forEach(function (name) {
    var easeIn = functionEasings[name];
    eases['easeIn' + name] = easeIn;
    eases['easeOut' + name] = function (a, b) { return function (t) { return 1 - easeIn(a, b)(1 - t); }; };
    eases['easeInOut' + name] = function (a, b) { return function (t) { return t < 0.5 ? easeIn(a, b)(t * 2) / 2 : 
      1 - easeIn(a, b)(t * -2 + 2) / 2; }; };
    eases['easeOutIn' + name] = function (a, b) { return function (t) { return t < 0.5 ? (1 - easeIn(a, b)(1 - t * 2)) / 2 : 
      (easeIn(a, b)(t * 2 - 1) + 1) / 2; }; };
  });

  return eases;

})();

function parseEasings(easing, duration) {
  if (is.fnc(easing)) { return easing; }
  var name = easing.split('(')[0];
  var ease = penner[name];
  var args = parseEasingParameters(easing);
  switch (name) {
    case 'spring' : return spring(easing, duration);
    case 'cubicBezier' : return applyArguments(bezier, args);
    case 'steps' : return applyArguments(steps, args);
    default : return applyArguments(ease, args);
  }
}

// Strings

function selectString(str) {
  try {
    var nodes = document.querySelectorAll(str);
    return nodes;
  } catch(e) {
    return;
  }
}

// Arrays

function filterArray(arr, callback) {
  var len = arr.length;
  var thisArg = arguments.length >= 2 ? arguments[1] : void 0;
  var result = [];
  for (var i = 0; i < len; i++) {
    if (i in arr) {
      var val = arr[i];
      if (callback.call(thisArg, val, i, arr)) {
        result.push(val);
      }
    }
  }
  return result;
}

function flattenArray(arr) {
  return arr.reduce(function (a, b) { return a.concat(is.arr(b) ? flattenArray(b) : b); }, []);
}

function toArray(o) {
  if (is.arr(o)) { return o; }
  if (is.str(o)) { o = selectString(o) || o; }
  if (o instanceof NodeList || o instanceof HTMLCollection) { return [].slice.call(o); }
  return [o];
}

function arrayContains(arr, val) {
  return arr.some(function (a) { return a === val; });
}

// Objects

function cloneObject(o) {
  var clone = {};
  for (var p in o) { clone[p] = o[p]; }
  return clone;
}

function replaceObjectProps(o1, o2) {
  var o = cloneObject(o1);
  for (var p in o1) { o[p] = o2.hasOwnProperty(p) ? o2[p] : o1[p]; }
  return o;
}

function mergeObjects(o1, o2) {
  var o = cloneObject(o1);
  for (var p in o2) { o[p] = is.und(o1[p]) ? o2[p] : o1[p]; }
  return o;
}

// Colors

function rgbToRgba(rgbValue) {
  var rgb = /rgb\((\d+,\s*[\d]+,\s*[\d]+)\)/g.exec(rgbValue);
  return rgb ? ("rgba(" + (rgb[1]) + ",1)") : rgbValue;
}

function hexToRgba(hexValue) {
  var rgx = /^#?([a-f\d])([a-f\d])([a-f\d])$/i;
  var hex = hexValue.replace(rgx, function (m, r, g, b) { return r + r + g + g + b + b; } );
  var rgb = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  var r = parseInt(rgb[1], 16);
  var g = parseInt(rgb[2], 16);
  var b = parseInt(rgb[3], 16);
  return ("rgba(" + r + "," + g + "," + b + ",1)");
}

function hslToRgba(hslValue) {
  var hsl = /hsl\((\d+),\s*([\d.]+)%,\s*([\d.]+)%\)/g.exec(hslValue) || /hsla\((\d+),\s*([\d.]+)%,\s*([\d.]+)%,\s*([\d.]+)\)/g.exec(hslValue);
  var h = parseInt(hsl[1], 10) / 360;
  var s = parseInt(hsl[2], 10) / 100;
  var l = parseInt(hsl[3], 10) / 100;
  var a = hsl[4] || 1;
  function hue2rgb(p, q, t) {
    if (t < 0) { t += 1; }
    if (t > 1) { t -= 1; }
    if (t < 1/6) { return p + (q - p) * 6 * t; }
    if (t < 1/2) { return q; }
    if (t < 2/3) { return p + (q - p) * (2/3 - t) * 6; }
    return p;
  }
  var r, g, b;
  if (s == 0) {
    r = g = b = l;
  } else {
    var q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    var p = 2 * l - q;
    r = hue2rgb(p, q, h + 1/3);
    g = hue2rgb(p, q, h);
    b = hue2rgb(p, q, h - 1/3);
  }
  return ("rgba(" + (r * 255) + "," + (g * 255) + "," + (b * 255) + "," + a + ")");
}

function colorToRgb(val) {
  if (is.rgb(val)) { return rgbToRgba(val); }
  if (is.hex(val)) { return hexToRgba(val); }
  if (is.hsl(val)) { return hslToRgba(val); }
}

// Units

function getUnit(val) {
  var split = /[+-]?\d*\.?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?(%|px|pt|em|rem|in|cm|mm|ex|ch|pc|vw|vh|vmin|vmax|deg|rad|turn)?$/.exec(val);
  if (split) { return split[1]; }
}

function getTransformUnit(propName) {
  if (stringContains(propName, 'translate') || propName === 'perspective') { return 'px'; }
  if (stringContains(propName, 'rotate') || stringContains(propName, 'skew')) { return 'deg'; }
}

// Values

function getFunctionValue(val, animatable) {
  if (!is.fnc(val)) { return val; }
  return val(animatable.target, animatable.id, animatable.total);
}

function getAttribute(el, prop) {
  return el.getAttribute(prop);
}

function convertPxToUnit(el, value, unit) {
  var valueUnit = getUnit(value);
  if (arrayContains([unit, 'deg', 'rad', 'turn'], valueUnit)) { return value; }
  var cached = cache.CSS[value + unit];
  if (!is.und(cached)) { return cached; }
  var baseline = 100;
  var tempEl = document.createElement(el.tagName);
  var parentEl = (el.parentNode && (el.parentNode !== document)) ? el.parentNode : document.body;
  parentEl.appendChild(tempEl);
  tempEl.style.position = 'absolute';
  tempEl.style.width = baseline + unit;
  var factor = baseline / tempEl.offsetWidth;
  parentEl.removeChild(tempEl);
  var convertedUnit = factor * parseFloat(value);
  cache.CSS[value + unit] = convertedUnit;
  return convertedUnit;
}

function getCSSValue(el, prop, unit) {
  if (prop in el.style) {
    var uppercasePropName = prop.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase();
    var value = el.style[prop] || getComputedStyle(el).getPropertyValue(uppercasePropName) || '0';
    return unit ? convertPxToUnit(el, value, unit) : value;
  }
}

function getAnimationType(el, prop) {
  if (is.dom(el) && !is.inp(el) && (!is.nil(getAttribute(el, prop)) || (is.svg(el) && el[prop]))) { return 'attribute'; }
  if (is.dom(el) && arrayContains(validTransforms, prop)) { return 'transform'; }
  if (is.dom(el) && (prop !== 'transform' && getCSSValue(el, prop))) { return 'css'; }
  if (el[prop] != null) { return 'object'; }
}

function getElementTransforms(el) {
  if (!is.dom(el)) { return; }
  var str = el.style.transform || '';
  var reg  = /(\w+)\(([^)]*)\)/g;
  var transforms = new Map();
  var m; while (m = reg.exec(str)) { transforms.set(m[1], m[2]); }
  return transforms;
}

function getTransformValue(el, propName, animatable, unit) {
  var defaultVal = stringContains(propName, 'scale') ? 1 : 0 + getTransformUnit(propName);
  var value = getElementTransforms(el).get(propName) || defaultVal;
  if (animatable) {
    animatable.transforms.list.set(propName, value);
    animatable.transforms['last'] = propName;
  }
  return unit ? convertPxToUnit(el, value, unit) : value;
}

function getOriginalTargetValue(target, propName, unit, animatable) {
  switch (getAnimationType(target, propName)) {
    case 'transform': return getTransformValue(target, propName, animatable, unit);
    case 'css': return getCSSValue(target, propName, unit);
    case 'attribute': return getAttribute(target, propName);
    default: return target[propName] || 0;
  }
}

function getRelativeValue(to, from) {
  var operator = /^(\*=|\+=|-=)/.exec(to);
  if (!operator) { return to; }
  var u = getUnit(to) || 0;
  var x = parseFloat(from);
  var y = parseFloat(to.replace(operator[0], ''));
  switch (operator[0][0]) {
    case '+': return x + y + u;
    case '-': return x - y + u;
    case '*': return x * y + u;
  }
}

function validateValue(val, unit) {
  if (is.col(val)) { return colorToRgb(val); }
  if (/\s/g.test(val)) { return val; }
  var originalUnit = getUnit(val);
  var unitLess = originalUnit ? val.substr(0, val.length - originalUnit.length) : val;
  if (unit) { return unitLess + unit; }
  return unitLess;
}

// getTotalLength() equivalent for circle, rect, polyline, polygon and line shapes
// adapted from https://gist.github.com/SebLambla/3e0550c496c236709744

function getDistance(p1, p2) {
  return Math.sqrt(Math.pow(p2.x - p1.x, 2) + Math.pow(p2.y - p1.y, 2));
}

function getCircleLength(el) {
  return Math.PI * 2 * getAttribute(el, 'r');
}

function getRectLength(el) {
  return (getAttribute(el, 'width') * 2) + (getAttribute(el, 'height') * 2);
}

function getLineLength(el) {
  return getDistance(
    {x: getAttribute(el, 'x1'), y: getAttribute(el, 'y1')}, 
    {x: getAttribute(el, 'x2'), y: getAttribute(el, 'y2')}
  );
}

function getPolylineLength(el) {
  var points = el.points;
  var totalLength = 0;
  var previousPos;
  for (var i = 0 ; i < points.numberOfItems; i++) {
    var currentPos = points.getItem(i);
    if (i > 0) { totalLength += getDistance(previousPos, currentPos); }
    previousPos = currentPos;
  }
  return totalLength;
}

function getPolygonLength(el) {
  var points = el.points;
  return getPolylineLength(el) + getDistance(points.getItem(points.numberOfItems - 1), points.getItem(0));
}

// Path animation

function getTotalLength(el) {
  if (el.getTotalLength) { return el.getTotalLength(); }
  switch(el.tagName.toLowerCase()) {
    case 'circle': return getCircleLength(el);
    case 'rect': return getRectLength(el);
    case 'line': return getLineLength(el);
    case 'polyline': return getPolylineLength(el);
    case 'polygon': return getPolygonLength(el);
  }
}

function setDashoffset(el) {
  var pathLength = getTotalLength(el);
  el.setAttribute('stroke-dasharray', pathLength);
  return pathLength;
}

// Motion path

function getParentSvgEl(el) {
  var parentEl = el.parentNode;
  while (is.svg(parentEl)) {
    if (!is.svg(parentEl.parentNode)) { break; }
    parentEl = parentEl.parentNode;
  }
  return parentEl;
}

function getParentSvg(pathEl, svgData) {
  var svg = svgData || {};
  var parentSvgEl = svg.el || getParentSvgEl(pathEl);
  var rect = parentSvgEl.getBoundingClientRect();
  var viewBoxAttr = getAttribute(parentSvgEl, 'viewBox');
  var width = rect.width;
  var height = rect.height;
  var viewBox = svg.viewBox || (viewBoxAttr ? viewBoxAttr.split(' ') : [0, 0, width, height]);
  return {
    el: parentSvgEl,
    viewBox: viewBox,
    x: viewBox[0] / 1,
    y: viewBox[1] / 1,
    w: width,
    h: height,
    vW: viewBox[2],
    vH: viewBox[3]
  }
}

function getPath(path, percent) {
  var pathEl = is.str(path) ? selectString(path)[0] : path;
  var p = percent || 100;
  return function(property) {
    return {
      property: property,
      el: pathEl,
      svg: getParentSvg(pathEl),
      totalLength: getTotalLength(pathEl) * (p / 100)
    }
  }
}

function getPathProgress(path, progress, isPathTargetInsideSVG) {
  function point(offset) {
    if ( offset === void 0 ) offset = 0;

    var l = progress + offset >= 1 ? progress + offset : 0;
    return path.el.getPointAtLength(l);
  }
  var svg = getParentSvg(path.el, path.svg);
  var p = point();
  var p0 = point(-1);
  var p1 = point(+1);
  var scaleX = isPathTargetInsideSVG ? 1 : svg.w / svg.vW;
  var scaleY = isPathTargetInsideSVG ? 1 : svg.h / svg.vH;
  switch (path.property) {
    case 'x': return (p.x - svg.x) * scaleX;
    case 'y': return (p.y - svg.y) * scaleY;
    case 'angle': return Math.atan2(p1.y - p0.y, p1.x - p0.x) * 180 / Math.PI;
  }
}

// Decompose value

function decomposeValue(val, unit) {
  // const rgx = /-?\d*\.?\d+/g; // handles basic numbers
  // const rgx = /[+-]?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?/g; // handles exponents notation
  var rgx = /[+-]?\d*\.?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?/g; // handles exponents notation
  var value = validateValue((is.pth(val) ? val.totalLength : val), unit) + '';
  return {
    original: value,
    numbers: value.match(rgx) ? value.match(rgx).map(Number) : [0],
    strings: (is.str(val) || unit) ? value.split(rgx) : []
  }
}

// Animatables

function parseTargets(targets) {
  var targetsArray = targets ? (flattenArray(is.arr(targets) ? targets.map(toArray) : toArray(targets))) : [];
  return filterArray(targetsArray, function (item, pos, self) { return self.indexOf(item) === pos; });
}

function getAnimatables(targets) {
  var parsed = parseTargets(targets);
  return parsed.map(function (t, i) {
    return {target: t, id: i, total: parsed.length, transforms: { list: getElementTransforms(t) } };
  });
}

// Properties

function normalizePropertyTweens(prop, tweenSettings) {
  var settings = cloneObject(tweenSettings);
  // Override duration if easing is a spring
  if (/^spring/.test(settings.easing)) { settings.duration = spring(settings.easing); }
  if (is.arr(prop)) {
    var l = prop.length;
    var isFromTo = (l === 2 && !is.obj(prop[0]));
    if (!isFromTo) {
      // Duration divided by the number of tweens
      if (!is.fnc(tweenSettings.duration)) { settings.duration = tweenSettings.duration / l; }
    } else {
      // Transform [from, to] values shorthand to a valid tween value
      prop = {value: prop};
    }
  }
  var propArray = is.arr(prop) ? prop : [prop];
  return propArray.map(function (v, i) {
    var obj = (is.obj(v) && !is.pth(v)) ? v : {value: v};
    // Default delay value should only be applied to the first tween
    if (is.und(obj.delay)) { obj.delay = !i ? tweenSettings.delay : 0; }
    // Default endDelay value should only be applied to the last tween
    if (is.und(obj.endDelay)) { obj.endDelay = i === propArray.length - 1 ? tweenSettings.endDelay : 0; }
    return obj;
  }).map(function (k) { return mergeObjects(k, settings); });
}


function flattenKeyframes(keyframes) {
  var propertyNames = filterArray(flattenArray(keyframes.map(function (key) { return Object.keys(key); })), function (p) { return is.key(p); })
  .reduce(function (a,b) { if (a.indexOf(b) < 0) { a.push(b); } return a; }, []);
  var properties = {};
  var loop = function ( i ) {
    var propName = propertyNames[i];
    properties[propName] = keyframes.map(function (key) {
      var newKey = {};
      for (var p in key) {
        if (is.key(p)) {
          if (p == propName) { newKey.value = key[p]; }
        } else {
          newKey[p] = key[p];
        }
      }
      return newKey;
    });
  };

  for (var i = 0; i < propertyNames.length; i++) loop( i );
  return properties;
}

function getProperties(tweenSettings, params) {
  var properties = [];
  var keyframes = params.keyframes;
  if (keyframes) { params = mergeObjects(flattenKeyframes(keyframes), params); }
  for (var p in params) {
    if (is.key(p)) {
      properties.push({
        name: p,
        tweens: normalizePropertyTweens(params[p], tweenSettings)
      });
    }
  }
  return properties;
}

// Tweens

function normalizeTweenValues(tween, animatable) {
  var t = {};
  for (var p in tween) {
    var value = getFunctionValue(tween[p], animatable);
    if (is.arr(value)) {
      value = value.map(function (v) { return getFunctionValue(v, animatable); });
      if (value.length === 1) { value = value[0]; }
    }
    t[p] = value;
  }
  t.duration = parseFloat(t.duration);
  t.delay = parseFloat(t.delay);
  return t;
}

function normalizeTweens(prop, animatable) {
  var previousTween;
  return prop.tweens.map(function (t) {
    var tween = normalizeTweenValues(t, animatable);
    var tweenValue = tween.value;
    var to = is.arr(tweenValue) ? tweenValue[1] : tweenValue;
    var toUnit = getUnit(to);
    var originalValue = getOriginalTargetValue(animatable.target, prop.name, toUnit, animatable);
    var previousValue = previousTween ? previousTween.to.original : originalValue;
    var from = is.arr(tweenValue) ? tweenValue[0] : previousValue;
    var fromUnit = getUnit(from) || getUnit(originalValue);
    var unit = toUnit || fromUnit;
    if (is.und(to)) { to = previousValue; }
    tween.from = decomposeValue(from, unit);
    tween.to = decomposeValue(getRelativeValue(to, from), unit);
    tween.start = previousTween ? previousTween.end : 0;
    tween.end = tween.start + tween.delay + tween.duration + tween.endDelay;
    tween.easing = parseEasings(tween.easing, tween.duration);
    tween.isPath = is.pth(tweenValue);
    tween.isPathTargetInsideSVG = tween.isPath && is.svg(animatable.target);
    tween.isColor = is.col(tween.from.original);
    if (tween.isColor) { tween.round = 1; }
    previousTween = tween;
    return tween;
  });
}

// Tween progress

var setProgressValue = {
  css: function (t, p, v) { return t.style[p] = v; },
  attribute: function (t, p, v) { return t.setAttribute(p, v); },
  object: function (t, p, v) { return t[p] = v; },
  transform: function (t, p, v, transforms, manual) {
    transforms.list.set(p, v);
    if (p === transforms.last || manual) {
      var str = '';
      transforms.list.forEach(function (value, prop) { str += prop + "(" + value + ") "; });
      t.style.transform = str;
    }
  }
};

// Set Value helper

function setTargetsValue(targets, properties) {
  var animatables = getAnimatables(targets);
  animatables.forEach(function (animatable) {
    for (var property in properties) {
      var value = getFunctionValue(properties[property], animatable);
      var target = animatable.target;
      var valueUnit = getUnit(value);
      var originalValue = getOriginalTargetValue(target, property, valueUnit, animatable);
      var unit = valueUnit || getUnit(originalValue);
      var to = getRelativeValue(validateValue(value, unit), originalValue);
      var animType = getAnimationType(target, property);
      setProgressValue[animType](target, property, to, animatable.transforms, true);
    }
  });
}

// Animations

function createAnimation(animatable, prop) {
  var animType = getAnimationType(animatable.target, prop.name);
  if (animType) {
    var tweens = normalizeTweens(prop, animatable);
    var lastTween = tweens[tweens.length - 1];
    return {
      type: animType,
      property: prop.name,
      animatable: animatable,
      tweens: tweens,
      duration: lastTween.end,
      delay: tweens[0].delay,
      endDelay: lastTween.endDelay
    }
  }
}

function getAnimations(animatables, properties) {
  return filterArray(flattenArray(animatables.map(function (animatable) {
    return properties.map(function (prop) {
      return createAnimation(animatable, prop);
    });
  })), function (a) { return !is.und(a); });
}

// Create Instance

function getInstanceTimings(animations, tweenSettings) {
  var animLength = animations.length;
  var getTlOffset = function (anim) { return anim.timelineOffset ? anim.timelineOffset : 0; };
  var timings = {};
  timings.duration = animLength ? Math.max.apply(Math, animations.map(function (anim) { return getTlOffset(anim) + anim.duration; })) : tweenSettings.duration;
  timings.delay = animLength ? Math.min.apply(Math, animations.map(function (anim) { return getTlOffset(anim) + anim.delay; })) : tweenSettings.delay;
  timings.endDelay = animLength ? timings.duration - Math.max.apply(Math, animations.map(function (anim) { return getTlOffset(anim) + anim.duration - anim.endDelay; })) : tweenSettings.endDelay;
  return timings;
}

var instanceID = 0;

function createNewInstance(params) {
  var instanceSettings = replaceObjectProps(defaultInstanceSettings, params);
  var tweenSettings = replaceObjectProps(defaultTweenSettings, params);
  var properties = getProperties(tweenSettings, params);
  var animatables = getAnimatables(params.targets);
  var animations = getAnimations(animatables, properties);
  var timings = getInstanceTimings(animations, tweenSettings);
  var id = instanceID;
  instanceID++;
  return mergeObjects(instanceSettings, {
    id: id,
    children: [],
    animatables: animatables,
    animations: animations,
    duration: timings.duration,
    delay: timings.delay,
    endDelay: timings.endDelay
  });
}

// Core

var activeInstances = [];

var engine = (function () {
  var raf;

  function play() {
    if (!raf && (!isDocumentHidden() || !anime.suspendWhenDocumentHidden) && activeInstances.length > 0) {
      raf = requestAnimationFrame(step);
    }
  }
  function step(t) {
    // memo on algorithm issue:
    // dangerous iteration over mutable `activeInstances`
    // (that collection may be updated from within callbacks of `tick`-ed animation instances)
    var activeInstancesLength = activeInstances.length;
    var i = 0;
    while (i < activeInstancesLength) {
      var activeInstance = activeInstances[i];
      if (!activeInstance.paused) {
        activeInstance.tick(t);
        i++;
      } else {
        activeInstances.splice(i, 1);
        activeInstancesLength--;
      }
    }
    raf = i > 0 ? requestAnimationFrame(step) : undefined;
  }

  function handleVisibilityChange() {
    if (!anime.suspendWhenDocumentHidden) { return; }

    if (isDocumentHidden()) {
      // suspend ticks
      raf = cancelAnimationFrame(raf);
    } else { // is back to active tab
      // first adjust animations to consider the time that ticks were suspended
      activeInstances.forEach(
        function (instance) { return instance ._onDocumentVisibility(); }
      );
      engine();
    }
  }
  if (typeof document !== 'undefined') {
    document.addEventListener('visibilitychange', handleVisibilityChange);
  }

  return play;
})();

function isDocumentHidden() {
  return !!document && document.hidden;
}

// Public Instance

function anime(params) {
  if ( params === void 0 ) params = {};


  var startTime = 0, lastTime = 0, now = 0;
  var children, childrenLength = 0;
  var resolve = null;

  function makePromise(instance) {
    var promise = window.Promise && new Promise(function (_resolve) { return resolve = _resolve; });
    instance.finished = promise;
    return promise;
  }

  var instance = createNewInstance(params);
  var promise = makePromise(instance);

  function toggleInstanceDirection() {
    var direction = instance.direction;
    if (direction !== 'alternate') {
      instance.direction = direction !== 'normal' ? 'normal' : 'reverse';
    }
    instance.reversed = !instance.reversed;
    children.forEach(function (child) { return child.reversed = instance.reversed; });
  }

  function adjustTime(time) {
    return instance.reversed ? instance.duration - time : time;
  }

  function resetTime() {
    startTime = 0;
    lastTime = adjustTime(instance.currentTime) * (1 / anime.speed);
  }

  function seekChild(time, child) {
    if (child) { child.seek(time - child.timelineOffset); }
  }

  function syncInstanceChildren(time) {
    if (!instance.reversePlayback) {
      for (var i = 0; i < childrenLength; i++) { seekChild(time, children[i]); }
    } else {
      for (var i$1 = childrenLength; i$1--;) { seekChild(time, children[i$1]); }
    }
  }

  function setAnimationsProgress(insTime) {
    var i = 0;
    var animations = instance.animations;
    var animationsLength = animations.length;
    while (i < animationsLength) {
      var anim = animations[i];
      var animatable = anim.animatable;
      var tweens = anim.tweens;
      var tweenLength = tweens.length - 1;
      var tween = tweens[tweenLength];
      // Only check for keyframes if there is more than one tween
      if (tweenLength) { tween = filterArray(tweens, function (t) { return (insTime < t.end); })[0] || tween; }
      var elapsed = minMax(insTime - tween.start - tween.delay, 0, tween.duration) / tween.duration;
      var eased = isNaN(elapsed) ? 1 : tween.easing(elapsed);
      var strings = tween.to.strings;
      var round = tween.round;
      var numbers = [];
      var toNumbersLength = tween.to.numbers.length;
      var progress = (void 0);
      for (var n = 0; n < toNumbersLength; n++) {
        var value = (void 0);
        var toNumber = tween.to.numbers[n];
        var fromNumber = tween.from.numbers[n] || 0;
        if (!tween.isPath) {
          value = fromNumber + (eased * (toNumber - fromNumber));
        } else {
          value = getPathProgress(tween.value, eased * toNumber, tween.isPathTargetInsideSVG);
        }
        if (round) {
          if (!(tween.isColor && n > 2)) {
            value = Math.round(value * round) / round;
          }
        }
        numbers.push(value);
      }
      // Manual Array.reduce for better performances
      var stringsLength = strings.length;
      if (!stringsLength) {
        progress = numbers[0];
      } else {
        progress = strings[0];
        for (var s = 0; s < stringsLength; s++) {
          var a = strings[s];
          var b = strings[s + 1];
          var n$1 = numbers[s];
          if (!isNaN(n$1)) {
            if (!b) {
              progress += n$1 + ' ';
            } else {
              progress += n$1 + b;
            }
          }
        }
      }
      setProgressValue[anim.type](animatable.target, anim.property, progress, animatable.transforms);
      anim.currentValue = progress;
      i++;
    }
  }

  function setCallback(cb) {
    if (instance[cb] && !instance.passThrough) { instance[cb](instance); }
  }

  function countIteration() {
    if (instance.remaining && instance.remaining !== true) {
      instance.remaining--;
    }
  }

  function setInstanceProgress(engineTime) {
    var insDuration = instance.duration;
    var insDelay = instance.delay;
    var insEndDelay = insDuration - instance.endDelay;
    var insTime = adjustTime(engineTime);
    instance.progress = minMax((insTime / insDuration) * 100, 0, 100);
    instance.reversePlayback = insTime < instance.currentTime;
    if (children) { syncInstanceChildren(insTime); }
    if (!instance.began && instance.currentTime > 0) {
      instance.began = true;
      setCallback('begin');
    }
    if (!instance.loopBegan && instance.currentTime > 0) {
      instance.loopBegan = true;
      setCallback('loopBegin');
    }
    if (insTime <= insDelay && instance.currentTime !== 0) {
      setAnimationsProgress(0);
    }
    if ((insTime >= insEndDelay && instance.currentTime !== insDuration) || !insDuration) {
      setAnimationsProgress(insDuration);
    }
    if (insTime > insDelay && insTime < insEndDelay) {
      if (!instance.changeBegan) {
        instance.changeBegan = true;
        instance.changeCompleted = false;
        setCallback('changeBegin');
      }
      setCallback('change');
      setAnimationsProgress(insTime);
    } else {
      if (instance.changeBegan) {
        instance.changeCompleted = true;
        instance.changeBegan = false;
        setCallback('changeComplete');
      }
    }
    instance.currentTime = minMax(insTime, 0, insDuration);
    if (instance.began) { setCallback('update'); }
    if (engineTime >= insDuration) {
      lastTime = 0;
      countIteration();
      if (!instance.remaining) {
        instance.paused = true;
        if (!instance.completed) {
          instance.completed = true;
          setCallback('loopComplete');
          setCallback('complete');
          if (!instance.passThrough && 'Promise' in window) {
            resolve();
            promise = makePromise(instance);
          }
        }
      } else {
        startTime = now;
        setCallback('loopComplete');
        instance.loopBegan = false;
        if (instance.direction === 'alternate') {
          toggleInstanceDirection();
        }
      }
    }
  }

  instance.reset = function() {
    var direction = instance.direction;
    instance.passThrough = false;
    instance.currentTime = 0;
    instance.progress = 0;
    instance.paused = true;
    instance.began = false;
    instance.loopBegan = false;
    instance.changeBegan = false;
    instance.completed = false;
    instance.changeCompleted = false;
    instance.reversePlayback = false;
    instance.reversed = direction === 'reverse';
    instance.remaining = instance.loop;
    children = instance.children;
    childrenLength = children.length;
    for (var i = childrenLength; i--;) { instance.children[i].reset(); }
    if (instance.reversed && instance.loop !== true || (direction === 'alternate' && instance.loop === 1)) { instance.remaining++; }
    setAnimationsProgress(instance.reversed ? instance.duration : 0);
  };

  // internal method (for engine) to adjust animation timings before restoring engine ticks (rAF)
  instance._onDocumentVisibility = resetTime;

  // Set Value helper

  instance.set = function(targets, properties) {
    setTargetsValue(targets, properties);
    return instance;
  };

  instance.tick = function(t) {
    now = t;
    if (!startTime) { startTime = now; }
    setInstanceProgress((now + (lastTime - startTime)) * anime.speed);
  };

  instance.seek = function(time) {
    setInstanceProgress(adjustTime(time));
  };

  instance.pause = function() {
    instance.paused = true;
    resetTime();
  };

  instance.play = function() {
    if (!instance.paused) { return; }
    if (instance.completed) { instance.reset(); }
    instance.paused = false;
    activeInstances.push(instance);
    resetTime();
    engine();
  };

  instance.reverse = function() {
    toggleInstanceDirection();
    instance.completed = instance.reversed ? false : true;
    resetTime();
  };

  instance.restart = function() {
    instance.reset();
    instance.play();
  };

  instance.remove = function(targets) {
    var targetsArray = parseTargets(targets);
    removeTargetsFromInstance(targetsArray, instance);
  };

  instance.reset();

  if (instance.autoplay) { instance.play(); }

  return instance;

}

// Remove targets from animation

function removeTargetsFromAnimations(targetsArray, animations) {
  for (var a = animations.length; a--;) {
    if (arrayContains(targetsArray, animations[a].animatable.target)) {
      animations.splice(a, 1);
    }
  }
}

function removeTargetsFromInstance(targetsArray, instance) {
  var animations = instance.animations;
  var children = instance.children;
  removeTargetsFromAnimations(targetsArray, animations);
  for (var c = children.length; c--;) {
    var child = children[c];
    var childAnimations = child.animations;
    removeTargetsFromAnimations(targetsArray, childAnimations);
    if (!childAnimations.length && !child.children.length) { children.splice(c, 1); }
  }
  if (!animations.length && !children.length) { instance.pause(); }
}

function removeTargetsFromActiveInstances(targets) {
  var targetsArray = parseTargets(targets);
  for (var i = activeInstances.length; i--;) {
    var instance = activeInstances[i];
    removeTargetsFromInstance(targetsArray, instance);
  }
}

// Stagger helpers

function stagger(val, params) {
  if ( params === void 0 ) params = {};

  var direction = params.direction || 'normal';
  var easing = params.easing ? parseEasings(params.easing) : null;
  var grid = params.grid;
  var axis = params.axis;
  var fromIndex = params.from || 0;
  var fromFirst = fromIndex === 'first';
  var fromCenter = fromIndex === 'center';
  var fromLast = fromIndex === 'last';
  var isRange = is.arr(val);
  var val1 = isRange ? parseFloat(val[0]) : parseFloat(val);
  var val2 = isRange ? parseFloat(val[1]) : 0;
  var unit = getUnit(isRange ? val[1] : val) || 0;
  var start = params.start || 0 + (isRange ? val1 : 0);
  var values = [];
  var maxValue = 0;
  return function (el, i, t) {
    if (fromFirst) { fromIndex = 0; }
    if (fromCenter) { fromIndex = (t - 1) / 2; }
    if (fromLast) { fromIndex = t - 1; }
    if (!values.length) {
      for (var index = 0; index < t; index++) {
        if (!grid) {
          values.push(Math.abs(fromIndex - index));
        } else {
          var fromX = !fromCenter ? fromIndex%grid[0] : (grid[0]-1)/2;
          var fromY = !fromCenter ? Math.floor(fromIndex/grid[0]) : (grid[1]-1)/2;
          var toX = index%grid[0];
          var toY = Math.floor(index/grid[0]);
          var distanceX = fromX - toX;
          var distanceY = fromY - toY;
          var value = Math.sqrt(distanceX * distanceX + distanceY * distanceY);
          if (axis === 'x') { value = -distanceX; }
          if (axis === 'y') { value = -distanceY; }
          values.push(value);
        }
        maxValue = Math.max.apply(Math, values);
      }
      if (easing) { values = values.map(function (val) { return easing(val / maxValue) * maxValue; }); }
      if (direction === 'reverse') { values = values.map(function (val) { return axis ? (val < 0) ? val * -1 : -val : Math.abs(maxValue - val); }); }
    }
    var spacing = isRange ? (val2 - val1) / maxValue : val1;
    return start + (spacing * (Math.round(values[i] * 100) / 100)) + unit;
  }
}

// Timeline

function timeline(params) {
  if ( params === void 0 ) params = {};

  var tl = anime(params);
  tl.duration = 0;
  tl.add = function(instanceParams, timelineOffset) {
    var tlIndex = activeInstances.indexOf(tl);
    var children = tl.children;
    if (tlIndex > -1) { activeInstances.splice(tlIndex, 1); }
    function passThrough(ins) { ins.passThrough = true; }
    for (var i = 0; i < children.length; i++) { passThrough(children[i]); }
    var insParams = mergeObjects(instanceParams, replaceObjectProps(defaultTweenSettings, params));
    insParams.targets = insParams.targets || params.targets;
    var tlDuration = tl.duration;
    insParams.autoplay = false;
    insParams.direction = tl.direction;
    insParams.timelineOffset = is.und(timelineOffset) ? tlDuration : getRelativeValue(timelineOffset, tlDuration);
    passThrough(tl);
    tl.seek(insParams.timelineOffset);
    var ins = anime(insParams);
    passThrough(ins);
    children.push(ins);
    var timings = getInstanceTimings(children, params);
    tl.delay = timings.delay;
    tl.endDelay = timings.endDelay;
    tl.duration = timings.duration;
    tl.seek(0);
    tl.reset();
    if (tl.autoplay) { tl.play(); }
    return tl;
  };
  return tl;
}

anime.version = '3.2.1';
anime.speed = 1;
// TODO:#review: naming, documentation
anime.suspendWhenDocumentHidden = true;
anime.running = activeInstances;
anime.remove = removeTargetsFromActiveInstances;
anime.get = getOriginalTargetValue;
anime.set = setTargetsValue;
anime.convertPx = convertPxToUnit;
anime.path = getPath;
anime.setDashoffset = setDashoffset;
anime.stagger = stagger;
anime.timeline = timeline;
anime.easing = parseEasings;
anime.penner = penner;
anime.random = function (min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; };

/* harmony default export */ __webpack_exports__["default"] = (anime);


/***/ }),

/***/ "./src/index.ts":
/*!**********************!*\
  !*** ./src/index.ts ***!
  \**********************/
/*! no exports provided */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _layout_loading_init__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./layout/loading_init */ "./src/layout/loading_init.ts");
/* harmony import */ var _layout_minimap_minimap_init__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./layout/minimap/minimap_init */ "./src/layout/minimap/minimap_init.ts");
/* harmony import */ var _layout_tag_init__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./layout/tag_init */ "./src/layout/tag_init.ts");
/* harmony import */ var _layout_floorplan_floorplan_init__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./layout/floorplan/floorplan_init */ "./src/layout/floorplan/floorplan_init.ts");
var __awaiter = (undefined && undefined.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};




const showcase = document.getElementById('showcase');
const spaceId = 'L2nh435osXk';
const key = '3czbds4c78gw6pyiwkid02s2c'; //세종대
showcase.src = `bundle/showcase.html?m=${spaceId}&play=1&qs=1&log=0&applicationKey=${key}`;
const showcaseWindow = showcase.contentWindow;
showcase.addEventListener('load', function () {
    return __awaiter(this, void 0, void 0, function* () {
        let sdk;
        try {
            sdk = yield showcaseWindow.MP_SDK.connect(showcase, key, '3.6');
            Object(_layout_loading_init__WEBPACK_IMPORTED_MODULE_0__["default"])(sdk);
            Object(_layout_minimap_minimap_init__WEBPACK_IMPORTED_MODULE_1__["default"])(sdk);
            Object(_layout_tag_init__WEBPACK_IMPORTED_MODULE_2__["default"])(sdk);
            Object(_layout_floorplan_floorplan_init__WEBPACK_IMPORTED_MODULE_3__["default"])(sdk);
            showcase.contentWindow.postMessage('hello from parent', '*');
        }
        catch (e) {
            console.error(e);
            return;
        }
    });
});


/***/ }),

/***/ "./src/layout/floorplan/floorplan_init.ts":
/*!************************************************!*\
  !*** ./src/layout/floorplan/floorplan_init.ts ***!
  \************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "default", function() { return floorplanInit; });
/* harmony import */ var _floorplan_obj__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./floorplan_obj */ "./src/layout/floorplan/floorplan_obj.ts");
/* harmony import */ var animejs_lib_anime_es_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! animejs/lib/anime.es.js */ "./node_modules/animejs/lib/anime.es.js");
/* harmony import */ var _layout__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../layout */ "./src/layout/layout.ts");
var __awaiter = (undefined && undefined.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};



function floorplanInit(sdk) {
    return __awaiter(this, void 0, void 0, function* () {
        // 뷰 스위치 버튼과 클릭 이벤트 부여 
        const btnViewInside = document.getElementById('mp_interface_minimap_viewinside');
        const btnViewDollhouse = document.getElementById('mp_interface_minimap_viewdollhouse');
        const btnViewFloorplan = document.getElementById('mp_interface_minimap_viewfloorplan');
        btnViewInside.addEventListener('click', () => { sdk.Mode.moveTo(sdk.Mode.Mode.INSIDE); });
        btnViewDollhouse.addEventListener('click', () => { sdk.Mode.moveTo(sdk.Mode.Mode.DOLLHOUSE); });
        btnViewFloorplan.addEventListener('click', () => { sdk.Mode.moveTo(sdk.Mode.Mode.FLOORPLAN); });
        // 층이미지 오브젝트를 메타포트에 등록
        const floorMapFactory = () => { return new _floorplan_obj__WEBPACK_IMPORTED_MODULE_0__["default"](); };
        sdk.Scene.registerComponents([
            { name: 'floormap', factory: floorMapFactory }
        ]);
        // sdk.Scene.configure(function(renderer : any, three : any, effectComposer : any) {})
        // 등록한 층이미지 오브젝트를 사용하여 오브젝트 소환
        const [sceneObject] = yield sdk.Scene.createObjects(1);
        const node_floorplan0 = sceneObject.addNode();
        const node_floorplan1 = sceneObject.addNode();
        const node_floorplan2 = sceneObject.addNode();
        node_floorplan0.addComponent('floormap', { imgPath: '/assets/img/floorplan_floor0.png' });
        node_floorplan1.addComponent('floormap', { imgPath: '/assets/img/floorplan_floor1.png' });
        node_floorplan2.addComponent('floormap', { imgPath: '/assets/img/floorplan_floor2.png' });
        node_floorplan0.start();
        node_floorplan1.start();
        node_floorplan2.start();
        node_floorplan0.obj3D.children[0].material.opacity = 0;
        node_floorplan1.obj3D.children[0].material.opacity = 0;
        node_floorplan2.obj3D.children[0].material.opacity = 0;
        const node_floorplanArr = [];
        node_floorplanArr.push(node_floorplan0, node_floorplan1, node_floorplan2);
        // 현재 층, 플로어플랜모드 여부에 따라 층 이미지 투명도 조절
        var floorNow = 0;
        var isFloorPlan = false;
        // 뷰 변경 감지
        yield sdk.Mode.current.subscribe(function (mode, previous) {
            if (mode == 'mode.floorplan') {
                isFloorPlan = true;
            }
            else if (mode == 'mode.inside' || mode == 'mode.dollhouse') {
                isFloorPlan = false;
            }
            // 뷰 변경에 따라 각 버튼 활성화
            if (mode == 'mode.dollhouse') {
                btnViewDollhouse.classList.add('active');
                btnViewInside.classList.remove('active');
                btnViewFloorplan.classList.remove('active');
            }
            else if (mode == 'mode.inside') {
                btnViewDollhouse.classList.remove('active');
                btnViewInside.classList.add('active');
                btnViewFloorplan.classList.remove('active');
            }
            else if (mode == 'mode.floorplan') {
                btnViewDollhouse.classList.remove('active');
                btnViewInside.classList.remove('active');
                btnViewFloorplan.classList.add('active');
            }
        });
        // 층 바뀌면 요소들도 변하는 펑션
        function changeFloor(floor) {
            if (floor > 2) {
                floor = 2;
            }
            if (floor < 0) {
                floor = 0;
            }
            if (typeof floor !== 'number')
                return;
            _layout__WEBPACK_IMPORTED_MODULE_2__["el_mp_interface_floor"].setAttribute('data-floor', 'floor' + floor);
            _layout__WEBPACK_IMPORTED_MODULE_2__["el_mp_interface_minimap_box"].querySelectorAll('button.sweep').forEach((el) => {
                if (el) {
                    el.classList.remove('active');
                }
            });
            _layout__WEBPACK_IMPORTED_MODULE_2__["el_mp_interface_minimap_box"].querySelectorAll('.mp_interface_minimap_box--floor').forEach((el) => {
                if (el) {
                    el.classList.remove('active');
                }
            });
            if (_layout__WEBPACK_IMPORTED_MODULE_2__["el_mp_interface_minimap_box"].querySelectorAll('.mp_interface_minimap_box--floor')[floor]) {
                _layout__WEBPACK_IMPORTED_MODULE_2__["el_mp_interface_minimap_box"].querySelectorAll('.mp_interface_minimap_box--floor')[floor].classList.add('active');
            }
            _layout__WEBPACK_IMPORTED_MODULE_2__["el_mp_interface_minimap_box"].querySelectorAll(`button.sweep[floor="${floor}"]`).forEach((el) => {
                if (el) {
                    el.classList.add('active');
                }
            });
        }
        // 층 변경 감지
        sdk.Floor.current.subscribe(function (currentFloor) {
            floorNow = currentFloor.sequence; // 층 변경되면 floorNow에 현재 층 번호 저장
            // is floorNow number
            if (typeof floorNow === 'number') {
                changeFloor(floorNow);
            }
            // changeFloor(floorNow)
            if (isFloorPlan) { // 플로어플랜 모드일 때만 층 이미지 투명도 조절
                node_floorplanArr.forEach((floor, i) => {
                    Object(animejs_lib_anime_es_js__WEBPACK_IMPORTED_MODULE_1__["default"])({
                        targets: floor.obj3D.children[0].material,
                        opacity: i == floorNow ? 0.9 : 0,
                        duration: 300,
                        easing: 'easeInOutQuad'
                    });
                });
            }
            else { // 플로어플랜 모드가 아니면 모든 층 이미지 투명도 0
                node_floorplanArr.forEach((floor, i) => {
                    Object(animejs_lib_anime_es_js__WEBPACK_IMPORTED_MODULE_1__["default"])({
                        targets: floor.obj3D.children[0].material,
                        opacity: 0,
                        duration: 100,
                        easing: 'easeInOutQuad'
                    });
                });
            }
        });
    });
}


/***/ }),

/***/ "./src/layout/floorplan/floorplan_obj.ts":
/*!***********************************************!*\
  !*** ./src/layout/floorplan/floorplan_obj.ts ***!
  \***********************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
const FloorMap = function () {
    this.inputs = {
        visible: false,
        imgPath: '',
    };
    this.onInit = () => {
        var THREE = this.context.three;
        const loader = new THREE.TextureLoader();
        const texture = loader.load(this.inputs.imgPath);
        var geometry = new THREE.PlaneGeometry(56, 32);
        this.material = new THREE.MeshBasicMaterial({
            map: texture,
            transparent: true,
            opacity: 0.9,
        });
        var mesh = new THREE.Mesh(geometry, this.material);
        mesh.position.set(22.3, 6, -3.5);
        mesh.rotation.x = -Math.PI / 2;
        this.outputs.objectRoot = mesh;
    };
    this.onEvent = (type, data) => {
        if (type == 'close') {
            // console.log('this one is closed')
        }
        else if (type == 'open') {
            // console.log('this one is opened')
        }
    };
    this.onInputsUpdated = (previous) => {
    };
    this.onTick = (tickDelta) => {
    };
    this.onDestroy = () => {
        this.material.dispose();
    };
};
/* harmony default export */ __webpack_exports__["default"] = (FloorMap);


/***/ }),

/***/ "./src/layout/layout.ts":
/*!******************************!*\
  !*** ./src/layout/layout.ts ***!
  \******************************/
/*! exports provided: el_mp_interface_minimap, el_mp_interface_minimap_floor, el_mp_interface_minimap_box, el_mp_interface_minimap_box_btnWrap, el_mp_interface_minimap_box_user, el_mp_interface_minimap_box_user_rotate, el_mp_interface_loading, el_mp_interface_welcome, el_mp_interface_minimap_inner, el_mp_interface_minimap_menu, el_mp_interface_video, el_mp_interface_video_iframe, el_mp_interface_floor_wrap, el_mp_interface_floor */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "el_mp_interface_minimap", function() { return el_mp_interface_minimap; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "el_mp_interface_minimap_floor", function() { return el_mp_interface_minimap_floor; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "el_mp_interface_minimap_box", function() { return el_mp_interface_minimap_box; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "el_mp_interface_minimap_box_btnWrap", function() { return el_mp_interface_minimap_box_btnWrap; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "el_mp_interface_minimap_box_user", function() { return el_mp_interface_minimap_box_user; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "el_mp_interface_minimap_box_user_rotate", function() { return el_mp_interface_minimap_box_user_rotate; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "el_mp_interface_loading", function() { return el_mp_interface_loading; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "el_mp_interface_welcome", function() { return el_mp_interface_welcome; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "el_mp_interface_minimap_inner", function() { return el_mp_interface_minimap_inner; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "el_mp_interface_minimap_menu", function() { return el_mp_interface_minimap_menu; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "el_mp_interface_video", function() { return el_mp_interface_video; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "el_mp_interface_video_iframe", function() { return el_mp_interface_video_iframe; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "el_mp_interface_floor_wrap", function() { return el_mp_interface_floor_wrap; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "el_mp_interface_floor", function() { return el_mp_interface_floor; });
// top element for custom elements
// custom elemnts for interface - minimap
const el_mp_interface_minimap = document.getElementById('mp_interface_minimap');
const el_mp_interface_minimap_inner = document.getElementById('mp_interface_minimap_inner');
const el_mp_interface_minimap_floor = document.getElementById('mp_interface_minimap_floor');
const el_mp_interface_minimap_box = document.getElementById('mp_interface_minimap_box');
const el_mp_interface_minimap_box_btnWrap = document.createElement('div');
el_mp_interface_minimap_box_btnWrap.setAttribute('id', 'mp_interface_minimap_box_btnWrap');
el_mp_interface_minimap_box.appendChild(el_mp_interface_minimap_box_btnWrap);
const el_mp_interface_minimap_box_user = document.createElement('div');
el_mp_interface_minimap_box_user.classList.add('mp_interface_minimap_box--userFov');
const el_mp_interface_minimap_box_user_rotate = document.createElement('div');
el_mp_interface_minimap_box_user_rotate.classList.add('mp_interface_minimap_box--userFovRotate');
const userFov = document.createElement('img');
userFov.src = './assets/img/user_fov.png';
el_mp_interface_minimap_box_user_rotate.appendChild(userFov);
el_mp_interface_minimap_box_user.appendChild(el_mp_interface_minimap_box_user_rotate);
el_mp_interface_minimap_box_btnWrap.appendChild(el_mp_interface_minimap_box_user);
const el_mp_interface_minimap_menu = document.getElementById('mp_interface_minimap_menu');
// custom elemnts for interface - loading
const el_mp_interface_loading = document.getElementById('mp_interface_loading');
el_mp_interface_loading.style.backgroundImage = `url(./assets/img/loading.jpg)`;
const el_mp_interface_loading_img = document.createElement('img');
el_mp_interface_loading_img.classList.add('mp_interface_loading--logo');
el_mp_interface_loading_img.src = './assets/img/loading_logo.png';
el_mp_interface_loading.appendChild(el_mp_interface_loading_img);
// custom element for interface = welcome
const el_mp_interface_welcome = document.getElementById('mp_interface_welcome');
const el_mp_interface_welcome_imgArr = el_mp_interface_welcome.querySelectorAll('.mp_interface_welcome--cont-row-item-img img');
el_mp_interface_welcome_imgArr.forEach((img, i) => {
    img.src = `./assets/img/mp_interface_welcome_img${i}.png`;
});
// custom element for interface = video
const el_mp_interface_video = document.getElementById('mp_interface_video');
const el_mp_interface_video_iframe = el_mp_interface_video.querySelector('iframe');
// custom element for interface = floor
const el_mp_interface_floor = document.getElementById('mp_interface_floor');
const el_mp_interface_floor_wrap = document.getElementById('mp_interface_floor_wrap');



/***/ }),

/***/ "./src/layout/loading_init.ts":
/*!************************************!*\
  !*** ./src/layout/loading_init.ts ***!
  \************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "default", function() { return loadingInit; });
/* harmony import */ var _layout__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./layout */ "./src/layout/layout.ts");

function loadingInit(sdk) {
    sdk.App.state.subscribe(function (appState) {
        if (appState.phase == 'appphase.playing') { // 3d 모델링 로딩 완료
            _layout__WEBPACK_IMPORTED_MODULE_0__["el_mp_interface_loading"].classList.add('hide'); // 로딩화면 숨기기
            _layout__WEBPACK_IMPORTED_MODULE_0__["el_mp_interface_welcome"].addEventListener('click', function () {
                _layout__WEBPACK_IMPORTED_MODULE_0__["el_mp_interface_welcome"].classList.add('hide');
            });
            _layout__WEBPACK_IMPORTED_MODULE_0__["el_mp_interface_video"].querySelector('.mp_interface_video--dim').addEventListener('click', function () {
                _layout__WEBPACK_IMPORTED_MODULE_0__["el_mp_interface_video"].classList.remove('show');
                _layout__WEBPACK_IMPORTED_MODULE_0__["el_mp_interface_video_iframe"].src = '';
            });
            console.log('세종대학교 박물관 가상전시관에 오신 것을 환영합니다.');
        }
    });
}


/***/ }),

/***/ "./src/layout/minimap/minimap_init.ts":
/*!********************************************!*\
  !*** ./src/layout/minimap/minimap_init.ts ***!
  \********************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "default", function() { return minimapInit; });
/* harmony import */ var _util__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./util */ "./src/layout/minimap/util.ts");
/* harmony import */ var _layout__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../layout */ "./src/layout/layout.ts");


function minimapInit(sdk) {
    var minX, minY, maxX, maxY;
    var mapX = 188;
    var mapY = 75;
    var mapXPadding = 5;
    var mapYPadding = 10;
    //실시간으로 변하는 값 감지를 위한 객체
    const settings = {
        floor: 0,
        newUuid: '',
        oldUuid: ''
    };
    //변하면 어떻게 할지 정의
    Object.defineProperties(settings, {
        'newUuid': {
            get: function () {
                return this._newUuid;
            },
            set: function (newUuid) {
                this._newUuid = newUuid;
                const btn = document.getElementById('p' + newUuid);
                if (btn) {
                    _layout__WEBPACK_IMPORTED_MODULE_1__["el_mp_interface_minimap_box"].querySelectorAll('.sweep').forEach((el) => {
                        el.classList.remove('on');
                    });
                    btn.classList.add('on');
                    let btnLeft = btn.style.left;
                    let btnTop = btn.style.top;
                    setTimeout(() => {
                        _layout__WEBPACK_IMPORTED_MODULE_1__["el_mp_interface_minimap_box_user"].style.left = btnLeft;
                        _layout__WEBPACK_IMPORTED_MODULE_1__["el_mp_interface_minimap_box_user"].style.top = btnTop;
                    });
                }
            }
        },
    });
    // 뷰포인트 좌표값 비교해서 최소 최대값 구하기
    function setMinAndMax(x, y) {
        // Compare a set of coordinates to update min and max
        minX = Math.min(minX, x);
        maxX = Math.max(maxX, x);
        minY = Math.min(minY, y);
        maxY = Math.max(maxX, y);
    }
    // 층별 버튼 만들기
    function makeFloorBtn(floorName, i, floorLength) {
        let btn = document.createElement('button');
        let span = document.createElement('span');
        span.innerHTML = floorName;
        btn.appendChild(span);
        btn.classList.add("mp_interface_minimap_floor--btn");
        btn.setAttribute('data-floor', 'floor' + i);
        if (btn.getAttribute('data-floor') == ('floor1')) {
            btn.classList.add('active');
        }
        else {
            btn.classList.remove('active');
        }
        btn.addEventListener('click', function () {
            sdk.Floor.moveTo(i);
            btn.classList.remove('active');
            if (i < floorLength - 1) {
                document.querySelector('button[data-floor="floor' + (i + 1) + '"]').classList.add('active');
            }
            else {
                document.querySelector('button[data-floor="floor0"]').classList.add('active');
            }
        });
        _layout__WEBPACK_IMPORTED_MODULE_1__["el_mp_interface_minimap_floor"].appendChild(btn);
    }
    // 층별 버튼 만들기 (위에 덮어씌울 버튼)
    function makeFloorBtnOnTop(floorName, i, floorLength) {
        let btn = document.createElement('button');
        let txt_floorCount = document.createElement('span');
        let txt_floorName = document.createElement('span');
        txt_floorCount.innerHTML = `${i + 2}F`;
        txt_floorCount.classList.add('mp_interface_floor_wrap--btn-count');
        txt_floorName.classList.add('mp_interface_floor_wrap--btn-name');
        txt_floorName.innerHTML = floorName.substring(3);
        btn.appendChild(txt_floorCount);
        btn.appendChild(txt_floorName);
        btn.setAttribute('data-floor', 'floor' + i);
        btn.addEventListener('click', function () {
            sdk.Floor.moveTo(i);
        });
        _layout__WEBPACK_IMPORTED_MODULE_1__["el_mp_interface_floor_wrap"].appendChild(btn);
    }
    //뷰포인트 따라 버튼들 만들고 이벤트 달기
    function sweepToMap(p) {
        if (p) {
            var btn = document.createElement('BUTTON');
            var cList = 'sweep z-depth-3';
            var x = Object(_util__WEBPACK_IMPORTED_MODULE_0__["scaleToContainer"])(p.x, minX, maxX, mapY, mapYPadding);
            var z = Object(_util__WEBPACK_IMPORTED_MODULE_0__["scaleToContainer"])(p.y, minY, maxY, mapX, mapXPadding);
            btn.setAttribute('id', 'p' + p.pid);
            btn.setAttribute('value', p.pid);
            btn.setAttribute('floor', p.floor);
            btn.style.left = x + '%';
            btn.style.top = z + '%';
            btn.setAttribute('class', cList);
            _layout__WEBPACK_IMPORTED_MODULE_1__["el_mp_interface_minimap_box_btnWrap"].appendChild(btn);
            btn.addEventListener('click', function (e) {
                sdk.Sweep.moveTo(p.pid);
            });
        }
    }
    // 층별 데이터 가져오기
    sdk.Floor.getData().then((floorData) => {
        const floorPointArr = [];
        for (let i = 0; i < floorData.totalFloors; i++) {
            floorPointArr.push([]);
            makeFloorBtn(floorData.floorNames[i], i, floorData.totalFloors);
            makeFloorBtnOnTop(floorData.floorNames[i], i, floorData.totalFloors);
        }
        // 층별 데이터 받고 ~ 뷰포인트 받기
        sdk.Model.getData().then((data) => {
            minX = maxX = minY = maxY = 0;
            // 뷰포인트 정보값을 넣은 뷰포인트 배열 생성
            var sweeps = data.sweeps.map(function (sweep) {
                if (sweep.position) {
                    // Format data
                    var p = {
                        pid: sweep.uuid,
                        x: sweep.position.x || 0,
                        y: sweep.position.z || 0,
                        floor: sweep.floor || 0
                    };
                    // Define min and max values for each axis
                    setMinAndMax(p.x, p.y);
                    return p;
                }
                else {
                    return null;
                }
            });
            // 뷰포인트 정보를 토대로 버튼 생성
            sweeps.map(sweepToMap);
            //추후 추가할 층별 버튼 이벤트를 위한 배열 생성
            for (let i = 0; i < data.sweeps.length; i++) {
                const viewPoint = data.sweeps[i];
                floorPointArr[viewPoint.floor].push(viewPoint);
            }
            // 미니맵에 층별 이미지 생성
            floorPointArr.forEach((floor, i) => {
                let minimapDiv = document.createElement('DIV');
                minimapDiv.classList.add('mp_interface_minimap_box--floor');
                minimapDiv.style.backgroundImage = `url(./assets/img/floor${Number(i + 1)}.png)`;
                _layout__WEBPACK_IMPORTED_MODULE_1__["el_mp_interface_minimap_box"].appendChild(minimapDiv);
            });
            // 위치 이동 감지... 뷰포인트 버튼을 생성하고 나서 실행해야해서 이 곳에 위치했습니다.
            let thisFloor = 0; //최초 층 값 0 설정
            settings.floor = thisFloor; // 층 값 설정
            sdk.on(sdk.Sweep.Event.ENTER, (from, to) => {
                sdk.Floor.getData().then((data) => {
                    //층 값 바뀌면 setting floor 값 변경
                    if (thisFloor !== data.currentFloor) {
                        thisFloor = data.currentFloor;
                        settings.floor = data.currentFloor;
                    }
                });
                settings.newUuid = to;
                settings.oldUuid = from;
            });
            //마지막으로 유저 아이콘 위치 시작지점에 배치
            const startPosition = sdk.Camera.getPose();
            startPosition.then((data) => {
                var x = Object(_util__WEBPACK_IMPORTED_MODULE_0__["scaleToContainer"])(data.position.x, minX, maxX, mapY, mapYPadding);
                var z = Object(_util__WEBPACK_IMPORTED_MODULE_0__["scaleToContainer"])(data.position.z, minY, maxY, mapX, mapXPadding);
                console.log(x, z);
                _layout__WEBPACK_IMPORTED_MODULE_1__["el_mp_interface_minimap_box_user"].style.left = x.toString() + '%';
                _layout__WEBPACK_IMPORTED_MODULE_1__["el_mp_interface_minimap_box_user"].style.top = z.toString() + '%';
            });
        });
    });
    sdk.Camera.pose.subscribe(function (camera) {
        _layout__WEBPACK_IMPORTED_MODULE_1__["el_mp_interface_minimap_box_user_rotate"].style.transform = `rotate(${0 - Math.floor(camera.rotation.y)}deg)`;
    });
    document.getElementById('mp_interface_link_start').addEventListener('click', function () {
        sdk.Tour.step(0);
    });
}


/***/ }),

/***/ "./src/layout/minimap/util.ts":
/*!************************************!*\
  !*** ./src/layout/minimap/util.ts ***!
  \************************************/
/*! exports provided: scaleToContainer */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "scaleToContainer", function() { return scaleToContainer; });
function scaleToContainer(num, min, max, scale, offset) {
    return (((num - min) / (max - min)) * scale) + offset;
}


/***/ }),

/***/ "./src/layout/tag_init.ts":
/*!********************************!*\
  !*** ./src/layout/tag_init.ts ***!
  \********************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "default", function() { return tagInit; });
/* harmony import */ var _layout__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./layout */ "./src/layout/layout.ts");
var __awaiter = (undefined && undefined.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};

function tagInit(sdk) {
    return __awaiter(this, void 0, void 0, function* () {
        var onetimePush = true;
        const tagArr = [];
        const tagPosArr = [];
        const tagIdArr = [];
        const tagArr_fontId_tag = [];
        const tagArr_fontId_video = [];
        const tagArr_fontId_link = [];
        const tagArr_fontId_down = [];
        const tagArr_fontId_up = [];
        const tagArr_fontId_right = [];
        yield sdk.Asset.registerTexture('tag_icon_tag', '/assets/img/mp_tag_icon_tag.png');
        yield sdk.Asset.registerTexture('tag_icon_tag_hover', '/assets/img/mp_tag_icon_tag_hover.png');
        yield sdk.Asset.registerTexture('tag_icon_video', '/assets/img/mp_tag_icon_video.png');
        yield sdk.Asset.registerTexture('tag_icon_video_hover', '/assets/img/mp_tag_icon_video_hover.png');
        yield sdk.Asset.registerTexture('tag_icon_link', '/assets/img/mp_tag_icon_link.png');
        yield sdk.Asset.registerTexture('tag_icon_link_hover', '/assets/img/mp_tag_icon_link_hover.png');
        yield sdk.Asset.registerTexture('tag_icon_down', '/assets/img/mp_tag_icon_down.png');
        yield sdk.Asset.registerTexture('tag_icon_down_hover', '/assets/img/mp_tag_icon_down_hover.png');
        yield sdk.Asset.registerTexture('tag_icon_up', '/assets/img/mp_tag_icon_up.png');
        yield sdk.Asset.registerTexture('tag_icon_up_hover', '/assets/img/mp_tag_icon_up_hover.png');
        yield sdk.Asset.registerTexture('tag_icon_right', '/assets/img/mp_tag_icon_right.png');
        yield sdk.Asset.registerTexture('tag_icon_right_hover', '/assets/img/mp_tag_icon_right_hover.png');
        yield sdk.Tag.data.subscribe({
            onAdded(_index, item, _collection) {
                // sdk.Tag.editBillboard(item.id,{
                //     description: item.description,
                // })
                sdk.Tag.editStem(item.id, { stemVisible: false });
                if (item.fontId === 'tag') {
                    sdk.Tag.editIcon(item.id, 'tag_icon_tag');
                    tagArr_fontId_tag.push(item);
                    sdk.Tag.allowAction(item.id, {
                        docking: true,
                        opening: true,
                        sharing: false,
                        navigating: true,
                    });
                }
                else if (item.fontId === 'video') {
                    sdk.Tag.editIcon(item.id, 'tag_icon_video');
                    tagArr_fontId_video.push(item);
                    sdk.Tag.allowAction(item.id, {
                        docking: false,
                        opening: false,
                        sharing: false,
                        navigating: false,
                    });
                }
                else if (item.fontId === 'link') {
                    sdk.Tag.editIcon(item.id, 'tag_icon_link');
                    tagArr_fontId_link.push(item);
                    sdk.Tag.allowAction(item.id, {
                        docking: false,
                        opening: true,
                        sharing: false,
                        navigating: true,
                    });
                }
                else if (item.fontId === 'arrow-alt-circle-down') {
                    sdk.Tag.editIcon(item.id, 'tag_icon_down');
                    tagArr_fontId_down.push(item);
                    sdk.Tag.allowAction(item.id, {
                        docking: true,
                        opening: true,
                        sharing: false,
                        navigating: true,
                    });
                }
                else if (item.fontId === 'arrow-alt-circle-up') {
                    sdk.Tag.editIcon(item.id, 'tag_icon_up');
                    tagArr_fontId_up.push(item);
                    sdk.Tag.allowAction(item.id, {
                        docking: true,
                        opening: true,
                        sharing: false,
                        navigating: true,
                    });
                }
                else if (item.fontId === 'arrow-alt-circle-right') {
                    sdk.Tag.editIcon(item.id, 'tag_icon_right');
                    tagArr_fontId_right.push(item);
                    sdk.Tag.allowAction(item.id, {
                        docking: true,
                        opening: true,
                        sharing: false,
                        navigating: true,
                    });
                }
                else {
                    // console.log(item.fontId)
                }
            },
            onCollectionUpdated(collection) {
                if (onetimePush) {
                    tagIdArr.length = 0;
                    tagArr.length = 0;
                    tagPosArr.length = 0;
                    for (let tag of collection) {
                        tagIdArr.push(tag[0]);
                        tagArr.push(Object.assign({}, tag[1]));
                        tagPosArr.push(Object.assign({}, tag[1].anchorPosition));
                    }
                }
                onetimePush = false;
            },
        });
        yield sdk.Tag.openTags.subscribe({
            prevState: {
                hovered: null,
                docked: null,
                selected: null,
            },
            onChanged(newState) {
                if (newState.hovered !== this.prevState.hovered) {
                    if (newState.hovered) {
                        tagArr_fontId_tag.map(item => item.id == newState.hovered ? sdk.Tag.editIcon(newState.hovered, 'tag_icon_tag_hover') : '');
                        tagArr_fontId_video.map(item => item.id == newState.hovered ? sdk.Tag.editIcon(newState.hovered, 'tag_icon_video_hover') : '');
                        tagArr_fontId_link.map(item => item.id == newState.hovered ? sdk.Tag.editIcon(newState.hovered, 'tag_icon_link_hover') : '');
                        tagArr_fontId_down.map(item => item.id == newState.hovered ? sdk.Tag.editIcon(newState.hovered, 'tag_icon_down_hover') : '');
                        tagArr_fontId_up.map(item => item.id == newState.hovered ? sdk.Tag.editIcon(newState.hovered, 'tag_icon_up_hover') : '');
                        tagArr_fontId_right.map(item => item.id == newState.hovered ? sdk.Tag.editIcon(newState.hovered, 'tag_icon_right_hover') : '');
                        // tagArr_fontId_video.forEach(item => { if(item.id == newState.hovered) { sdk.Tag.editIcon(item.id, 'tag_icon_video_hover') } })
                    }
                    else {
                        tagArr_fontId_tag.map(item => item.id == this.prevState.hovered ? sdk.Tag.editIcon(this.prevState.hovered, 'tag_icon_tag') : '');
                        tagArr_fontId_video.map(item => item.id == this.prevState.hovered ? sdk.Tag.editIcon(this.prevState.hovered, 'tag_icon_video') : '');
                        tagArr_fontId_link.map(item => item.id == this.prevState.hovered ? sdk.Tag.editIcon(this.prevState.hovered, 'tag_icon_link') : '');
                        tagArr_fontId_down.map(item => item.id == this.prevState.hovered ? sdk.Tag.editIcon(this.prevState.hovered, 'tag_icon_down') : '');
                        tagArr_fontId_up.map(item => item.id == this.prevState.hovered ? sdk.Tag.editIcon(this.prevState.hovered, 'tag_icon_up') : '');
                        tagArr_fontId_right.map(item => item.id == this.prevState.hovered ? sdk.Tag.editIcon(this.prevState.hovered, 'tag_icon_right') : '');
                    }
                }
                if (newState.docked !== this.prevState.docked) {
                    if (newState.docked) {
                        _layout__WEBPACK_IMPORTED_MODULE_0__["el_mp_interface_minimap"].classList.add('close');
                        _layout__WEBPACK_IMPORTED_MODULE_0__["el_mp_interface_minimap_inner"].classList.add('close');
                        _layout__WEBPACK_IMPORTED_MODULE_0__["el_mp_interface_minimap_menu"].classList.add('close');
                        _layout__WEBPACK_IMPORTED_MODULE_0__["el_mp_interface_floor"].classList.add('close');
                    }
                    else {
                        _layout__WEBPACK_IMPORTED_MODULE_0__["el_mp_interface_minimap"].classList.remove('close');
                        _layout__WEBPACK_IMPORTED_MODULE_0__["el_mp_interface_minimap_inner"].classList.remove('close');
                        _layout__WEBPACK_IMPORTED_MODULE_0__["el_mp_interface_minimap_menu"].classList.remove('close');
                        _layout__WEBPACK_IMPORTED_MODULE_0__["el_mp_interface_floor"].classList.remove('close');
                    }
                }
                // only compare the first 'selected' since only one tag is currently supported
                const [selected = null] = newState.selected; // destructure and coerce the first Set element to null
                if (selected !== this.prevState.selected) {
                    if (selected) {
                        if (tagArr_fontId_video.some(item => item.id == selected)) {
                            _layout__WEBPACK_IMPORTED_MODULE_0__["el_mp_interface_video"].classList.add('show');
                            _layout__WEBPACK_IMPORTED_MODULE_0__["el_mp_interface_video_iframe"].src = 'https://www.youtube.com/embed/_LDrTc7DOYU';
                        }
                    }
                    else {
                        // console.log(this.prevState.selected, 'was deselected');
                    }
                }
                // clone and store the new state
                this.prevState = Object.assign(Object.assign({}, newState), { selected });
            },
        });
        yield sdk.Mode.current.subscribe(function (mode, _previous) {
            if (mode == 'mode.inside') {
                tagIdArr.forEach((item, idx) => {
                    sdk.Tag.editPosition(item, {
                        anchorPosition: {
                            x: tagPosArr[idx].x,
                            y: tagPosArr[idx].y,
                            z: tagPosArr[idx].z,
                        }
                    });
                });
            }
            else {
                tagIdArr.forEach((item) => {
                    sdk.Tag.editPosition(item, {
                        anchorPosition: {
                            x: 9999,
                            y: 9999,
                            z: 9999,
                        }
                    });
                });
            }
        });
    });
}


/***/ })

/******/ });
//# sourceMappingURL=app.bundle.js.map