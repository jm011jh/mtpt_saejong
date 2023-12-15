interface FloorMapConstructor {
    new (): FloorMap;
  }
  
interface FloorMap {
    inputs: { visible: boolean, imgPath : string };
    onInit: () => void;
    onEvent: (type: string, data: any) => void;
    onInputsUpdated: (previous: any) => void;
    onTick: (tickDelta: number) => void;
    onDestroy: () => void;
    context: any;
    outputs: any;
    material: any;
}
const FloorMap: FloorMapConstructor = function (this: FloorMap) {
    this.inputs = {
      visible: false,
      imgPath : '',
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
        var mesh = new THREE.Mesh( geometry, this.material );
        mesh.position.set(22.3, 6, -3.5);
        mesh.rotation.x = -Math.PI / 2;
        this.outputs.objectRoot = mesh;
    };
 
    this.onEvent = (type : any, data : any) => {
        if (type == 'close') {
            // console.log('this one is closed')
        } else if (type == 'open') {
            // console.log('this one is opened')
        }
    }
 
    this.onInputsUpdated = (previous : any) => { 
    };
 
    this.onTick = (tickDelta : any) => {
    }
 
    this.onDestroy = () => {
        this.material.dispose();
    };
} as any

export default FloorMap;