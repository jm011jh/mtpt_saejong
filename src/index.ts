
import loadingInit from "./layout/loading_init";
import minimapInit from "./layout/minimap/minimap_init";
import tagInit from "./layout/tag_init";
import floorplanInit from "./layout/floorplan/floorplan_init";
const showcase = document.getElementById('showcase') as HTMLIFrameElement;
const spaceId = 'L2nh435osXk';
const key = '3czbds4c78gw6pyiwkid02s2c';//세종대
showcase.src = `bundle/showcase.html?m=${spaceId}&play=1&qs=1&log=0&applicationKey=${key}`;
const showcaseWindow = showcase.contentWindow;

// declare this file is a module
export {};

// augment window with the MP_SDK property
declare global {
  interface Window {
    MP_SDK: any;
  }
}
showcase.addEventListener('load', async function() {
  let sdk;
  try {
    sdk = await showcaseWindow.MP_SDK.connect(showcase, key, '3.6')

    loadingInit(sdk);
    minimapInit(sdk);
    tagInit(sdk);
    floorplanInit(sdk);

    const iframeDocument = showcase.contentDocument || showcase.contentWindow.document;
    const iframeBody = iframeDocument.querySelector('body') as HTMLBodyElement;
    console.log(iframeBody)
    showcase.contentWindow.postMessage('hello from parent','*')
  }
  catch(e) {
    console.error(e);
    return;
  }
});

