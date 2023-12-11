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
const showcaseWindow = showcase.contentWindow;
const key = '3czbds4c78gw6pyiwkid02s2c'; //세종대
showcase.addEventListener('load', function () {
    return __awaiter(this, void 0, void 0, function* () {
        let sdk;
        try {
            sdk = yield showcaseWindow.MP_SDK.connect(showcase, key, '3.6');
            Object(_layout_loading_init__WEBPACK_IMPORTED_MODULE_0__["default"])(sdk);
            Object(_layout_minimap_minimap_init__WEBPACK_IMPORTED_MODULE_1__["default"])(sdk);
            Object(_layout_tag_init__WEBPACK_IMPORTED_MODULE_2__["default"])(sdk);
        }
        catch (e) {
            console.error(e);
            return;
        }
    });
});


/***/ }),

/***/ "./src/layout/layout.ts":
/*!******************************!*\
  !*** ./src/layout/layout.ts ***!
  \******************************/
/*! exports provided: el_mp_floor, el_mp_minimap, el_mp_minimap_btnWrap, el_mp_minimap_user, el_mp_minimap_user_rotate, el_mp_loading, el_mp_welcome, el_mp_interface_inner, el_mp_video, el_mp_video_iframe */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "el_mp_floor", function() { return el_mp_floor; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "el_mp_minimap", function() { return el_mp_minimap; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "el_mp_minimap_btnWrap", function() { return el_mp_minimap_btnWrap; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "el_mp_minimap_user", function() { return el_mp_minimap_user; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "el_mp_minimap_user_rotate", function() { return el_mp_minimap_user_rotate; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "el_mp_loading", function() { return el_mp_loading; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "el_mp_welcome", function() { return el_mp_welcome; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "el_mp_interface_inner", function() { return el_mp_interface_inner; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "el_mp_video", function() { return el_mp_video; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "el_mp_video_iframe", function() { return el_mp_video_iframe; });
// top element for custom elements
const el_mp_interface_inner = document.getElementById('mp_interface_inner');
// custom elemnts for interface - minimap
const el_mp_floor = document.getElementById('mp_floor');
const el_mp_minimap = document.getElementById('mp_minimap');
const el_mp_minimap_btnWrap = document.createElement('div');
el_mp_minimap_btnWrap.setAttribute('id', 'mp_minimap_btnWrap');
el_mp_minimap.appendChild(el_mp_minimap_btnWrap);
const el_mp_minimap_user = document.createElement('div');
el_mp_minimap_user.classList.add('mp_minimap--userFov');
const el_mp_minimap_user_rotate = document.createElement('div');
el_mp_minimap_user_rotate.classList.add('mp_minimap--userFovRotate');
const userFov = document.createElement('img');
userFov.src = './assets/img/user_fov.png';
el_mp_minimap_user_rotate.appendChild(userFov);
el_mp_minimap_user.appendChild(el_mp_minimap_user_rotate);
el_mp_minimap_btnWrap.appendChild(el_mp_minimap_user);
// custom elemnts for interface - loading
const el_mp_loading = document.getElementById('mp_loading');
el_mp_loading.style.backgroundImage = `url(./assets/img/loading.jpg)`;
const el_mp_loading_img = document.createElement('img');
el_mp_loading_img.classList.add('mp_loading--logo');
el_mp_loading_img.src = './assets/img/loading_logo.png';
el_mp_loading.appendChild(el_mp_loading_img);
// custom element for interface = welcome
const el_mp_welcome = document.getElementById('mp_welcome');
const el_mp_welcome_imgArr = el_mp_welcome.querySelectorAll('.mp_welcome--cont-row-item-img img');
el_mp_welcome_imgArr.forEach((img, i) => {
    img.src = `./assets/img/mp_welcome_img${i}.png`;
});
// custom element for interface = video
const el_mp_video = document.getElementById('mp_video');
const el_mp_video_iframe = el_mp_video.querySelector('iframe');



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
            _layout__WEBPACK_IMPORTED_MODULE_0__["el_mp_loading"].classList.add('hide'); // 로딩화면 숨기기
            _layout__WEBPACK_IMPORTED_MODULE_0__["el_mp_welcome"].addEventListener('click', function () {
                _layout__WEBPACK_IMPORTED_MODULE_0__["el_mp_welcome"].classList.add('hide');
            });
            _layout__WEBPACK_IMPORTED_MODULE_0__["el_mp_video"].querySelector('.mp_video--dim').addEventListener('click', function () {
                _layout__WEBPACK_IMPORTED_MODULE_0__["el_mp_video"].classList.remove('show');
                _layout__WEBPACK_IMPORTED_MODULE_0__["el_mp_video_iframe"].src = '';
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
    //실시간으로 변하는 값 감지를 위한 객체
    const settings = {
        floor: 0,
        newUuid: '',
        oldUuid: ''
    };
    //변하면 어떻게 할지 정의
    Object.defineProperties(settings, {
        'floor': {
            get: function () {
                return this._floor;
            },
            set: function (floor) {
                this._floor = floor;
                changeFloor(floor);
            }
        },
        'newUuid': {
            get: function () {
                return this._newUuid;
            },
            set: function (newUuid) {
                this._newUuid = newUuid;
                const btn = document.getElementById('p' + newUuid);
                if (btn) {
                    _layout__WEBPACK_IMPORTED_MODULE_1__["el_mp_minimap"].querySelectorAll('.sweep').forEach((el) => {
                        el.classList.remove('on');
                    });
                    btn.classList.add('on');
                    let btnLeft = btn.style.left;
                    let btnTop = btn.style.top;
                    setTimeout(() => {
                        _layout__WEBPACK_IMPORTED_MODULE_1__["el_mp_minimap_user"].style.left = btnLeft;
                        _layout__WEBPACK_IMPORTED_MODULE_1__["el_mp_minimap_user"].style.top = btnTop;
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
    // 층별 버튼 생성 펑션
    function makeFloorBtn(floorName, i) {
        let btn = document.createElement('BUTTON');
        btn.classList.add("mp_floor-btn");
        btn.innerHTML = floorName;
        btn.setAttribute('data-floor', 'floor' + i);
        _layout__WEBPACK_IMPORTED_MODULE_1__["el_mp_floor"].appendChild(btn);
    }
    // 층 바뀌면 요소들도 변하는 펑션
    function changeFloor(floor) {
        _layout__WEBPACK_IMPORTED_MODULE_1__["el_mp_minimap"].querySelectorAll('button.sweep').forEach((el) => {
            el.classList.remove('active');
        });
        _layout__WEBPACK_IMPORTED_MODULE_1__["el_mp_minimap"].querySelectorAll('.mp_minimap--floor').forEach((el) => {
            el.classList.remove('active');
        });
        _layout__WEBPACK_IMPORTED_MODULE_1__["el_mp_minimap"].querySelectorAll('.mp_minimap--floor')[floor].classList.add('active');
        _layout__WEBPACK_IMPORTED_MODULE_1__["el_mp_minimap"].querySelectorAll(`button.sweep[floor="${floor}"]`).forEach((el) => {
            el.classList.add('active');
        });
    }
    //뷰포인트 따라 버튼들 만들고 이벤트 달기
    function sweepToMap(p) {
        if (p) {
            var btn = document.createElement('BUTTON');
            var cList = 'sweep z-depth-3';
            var x = Object(_util__WEBPACK_IMPORTED_MODULE_0__["scaleToContainer"])(p.x, minX, maxX, 75, 10);
            var z = Object(_util__WEBPACK_IMPORTED_MODULE_0__["scaleToContainer"])(p.y, minY, maxY, 160, 17);
            btn.setAttribute('id', 'p' + p.pid);
            btn.setAttribute('value', p.pid);
            btn.setAttribute('floor', p.floor);
            btn.style.left = x + '%';
            btn.style.top = z + '%';
            btn.setAttribute('class', cList);
            _layout__WEBPACK_IMPORTED_MODULE_1__["el_mp_minimap_btnWrap"].appendChild(btn);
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
            makeFloorBtn(floorData.floorNames[i], i);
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
            // 층별 이미지 생성
            floorPointArr.forEach((floor, i) => {
                let minimapDiv = document.createElement('DIV');
                minimapDiv.classList.add('mp_minimap--floor');
                minimapDiv.style.backgroundImage = `url(./assets/img/floor${Number(i + 1)}.png)`;
                _layout__WEBPACK_IMPORTED_MODULE_1__["el_mp_minimap"].appendChild(minimapDiv);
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
        });
    });
    // 카메라 감지
    sdk.on(sdk.Camera.Event.MOVE, (camera) => {
        // cameraY 좌표값 소수점 버리기
        _layout__WEBPACK_IMPORTED_MODULE_1__["el_mp_minimap_user_rotate"].style.transform = `rotate(${0 - Math.floor(camera.rotation.y)}deg)`;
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

function tagInit(sdk) {
    const tagArr_fontId_tag = [];
    const tagArr_fontId_video = [];
    sdk.Asset.registerTexture('tagIcon', '/assets/img/mp_tag_icon.png');
    sdk.Asset.registerTexture('tagIconHover', '/assets/img/mp_tag_icon_hover.png');
    sdk.Tag.data.subscribe({
        onAdded(_index, item, _collection) {
            if (item.fontId == 'tag') {
                tagArr_fontId_tag.push(item);
                sdk.Tag.editIcon(item.id, 'tagIcon');
            }
            if (item.fontId == 'video') {
                tagArr_fontId_video.push(item);
                sdk.Tag.allowAction(item.id, {
                    docking: false,
                    opening: false,
                    sharing: false,
                    navigating: true,
                });
            }
        },
        // onRemoved(index: any, item: any, collection: any) {
        //     console.log('Tag removed from the collection', index, item, collection);
        // },
        // onUpdated(index: any, item: any, collection: any) {
        //     console.log('Tag updated in place in the collection', index, item, collection);
        // },
        onCollectionUpdated(_collection) {
            //  console.log('The collection was updated in place', _collection)
            console.log(tagArr_fontId_video);
        }
    });
    sdk.Tag.openTags.subscribe({
        prevState: {
            hovered: null,
            docked: null,
            selected: null,
        },
        onChanged(newState) {
            if (newState.hovered !== this.prevState.hovered) {
                if (newState.hovered) {
                    tagArr_fontId_tag.map(item => item.id == newState.hovered ? sdk.Tag.editIcon(newState.hovered, 'tagIconHover') : '');
                }
                else {
                    tagArr_fontId_tag.map(item => item.id == this.prevState.hovered ? sdk.Tag.editIcon(this.prevState.hovered, 'tagIcon') : '');
                }
            }
            if (newState.docked !== this.prevState.docked) {
                if (newState.docked) {
                    console.log(newState.docked, 'was docked');
                    _layout__WEBPACK_IMPORTED_MODULE_0__["el_mp_minimap"].classList.add('close');
                }
                else {
                    console.log(this.prevState.docked, 'was undocked');
                    _layout__WEBPACK_IMPORTED_MODULE_0__["el_mp_minimap"].classList.remove('close');
                }
            }
            // only compare the first 'selected' since only one tag is currently supported
            const [selected = null] = newState.selected; // destructure and coerce the first Set element to null
            if (selected !== this.prevState.selected) {
                if (selected) {
                    if (tagArr_fontId_video.some(item => item.id == selected)) {
                        _layout__WEBPACK_IMPORTED_MODULE_0__["el_mp_video"].classList.add('show');
                        _layout__WEBPACK_IMPORTED_MODULE_0__["el_mp_video_iframe"].src = 'https://www.youtube.com/embed/_LDrTc7DOYU';
                    }
                }
                else {
                    console.log(this.prevState.selected, 'was deselected');
                }
            }
            // clone and store the new state
            this.prevState = Object.assign(Object.assign({}, newState), { selected });
        },
    });
}


/***/ })

/******/ });
//# sourceMappingURL=app.bundle.js.map