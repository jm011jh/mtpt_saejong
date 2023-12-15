export default async function testInit(sdk : any) {
    interface BoxConstructor {
        new (): Box;
      }
      
    interface Box {
        inputs: { visible: boolean };
        onInit: () => void;
        onEvent: (type: string, data: any) => void;
        onInputsUpdated: (previous: any) => void;
        onTick: (tickDelta: number) => void;
        onDestroy: () => void;
        context: any;
        outputs: any;
        material: any;
    }
    const Box: BoxConstructor = function (this: Box) {
        this.inputs = {
          visible: false,
        };
     
        this.onInit = () => {
          var THREE = this.context.three;
          var geometry = new THREE.BoxGeometry(1, 1, 1);
          this.material = new THREE.MeshBasicMaterial();
          this.material.color.setRGB(1, 0, 0);
          var mesh = new THREE.Mesh( geometry, this.material );
          mesh.position.set(38, -3, 4);
          this.outputs.objectRoot = mesh;
        };
     
        this.onEvent = (type : any, data : any) => {
        }
     
        this.onInputsUpdated = (previous : any) => { 
        };
     
        this.onTick = (tickDelta : any) => {
        }
     
        this.onDestroy = () => {
          this.material.dispose();
        };
     } as any
     const boxFactory = () => {
        return new Box();
     }

    sdk.Scene.registerComponents([
        {
            name : 'testbox',
            factory : boxFactory
        }
    ]);
    sdk.Scene.configure(function(renderer : any, three : any, effectComposer : any) {
        // console.log("renderer...")
        // console.log(renderer)
        // console.log("three...")
        // console.log(three)
    })
    const [sceneObject] = await sdk.Scene.createObjects(1);
    // console.log(sceneObject)
    const node_testBox = sceneObject.addNode()
    // const node_testBox = sdk.Scene.createNode()
    node_testBox.addComponent('testbox')
    node_testBox.start()
    
}