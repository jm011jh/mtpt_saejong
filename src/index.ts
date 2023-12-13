
import loadingInit from "./layout/loading_init";
import minimapChangeviewInit from "./layout/minimap/minimap_changeview_init";
import minimapInit from "./layout/minimap/minimap_init";
import tagInit from "./layout/tag_init";
const showcase = document.getElementById('showcase') as HTMLIFrameElement;
const showcaseWindow = showcase.contentWindow;
const key = '3czbds4c78gw6pyiwkid02s2c';//세종대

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
    minimapChangeviewInit(sdk);
    tagInit(sdk);
    
  }
  catch(e) {
    console.error(e);
    return;
  }
});

