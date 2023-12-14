import FloorMap from "./floorplan_obj";
import anime from 'animejs/lib/anime.es.js';
import {el_mp_interface_floor, el_mp_interface_minimap_box } from "../layout";
export default async function floorplanInit(sdk: any) {
  // 뷰 스위치 버튼과 클릭 이벤트 부여 
  const btnViewInside = document.getElementById('mp_interface_minimap_viewinside') as HTMLDivElement;
  const btnViewDollhouse = document.getElementById('mp_interface_minimap_viewdollhouse') as HTMLDivElement;
  const btnViewFloorplan = document.getElementById('mp_interface_minimap_viewfloorplan') as HTMLDivElement;
  btnViewInside.addEventListener('click', () => { sdk.Mode.moveTo(sdk.Mode.Mode.INSIDE) })
  btnViewDollhouse.addEventListener('click', () => { sdk.Mode.moveTo(sdk.Mode.Mode.DOLLHOUSE) })
  btnViewFloorplan.addEventListener('click', () => { sdk.Mode.moveTo(sdk.Mode.Mode.FLOORPLAN) })

  // 층이미지 오브젝트를 메타포트에 등록
  const floorMapFactory = () => { return new FloorMap(); }
  sdk.Scene.registerComponents([
    { name: 'floormap', factory: floorMapFactory}
  ]);
  // sdk.Scene.configure(function(renderer : any, three : any, effectComposer : any) {})

  // 등록한 층이미지 오브젝트를 사용하여 오브젝트 소환
  const [sceneObject] = await sdk.Scene.createObjects(1);
  const node_floorplan0 = sceneObject.addNode()
  const node_floorplan1 = sceneObject.addNode()
  const node_floorplan2 = sceneObject.addNode()  
  node_floorplan0.addComponent('floormap', { imgPath: '/assets/img/floorplan_floor0.png' })
  node_floorplan1.addComponent('floormap', { imgPath: '/assets/img/floorplan_floor1.png' })
  node_floorplan2.addComponent('floormap', { imgPath: '/assets/img/floorplan_floor2.png' })
  node_floorplan0.start()
  node_floorplan1.start()
  node_floorplan2.start()
  node_floorplan0.obj3D.children[0].material.opacity = 0
  node_floorplan1.obj3D.children[0].material.opacity = 0
  node_floorplan2.obj3D.children[0].material.opacity = 0
  const node_floorplanArr = <any>[];
  node_floorplanArr.push(node_floorplan0, node_floorplan1, node_floorplan2)

  // 현재 층, 플로어플랜모드 여부에 따라 층 이미지 투명도 조절
  var floorNow = 0;
  var isFloorPlan = false;
  // 뷰 변경 감지
  sdk.Mode.current.subscribe(function (mode: any, previous: any) {
    if (mode == 'mode.floorplan') {
      isFloorPlan = true;
    } else if (mode == 'mode.inside' || mode == 'mode.dollhouse') {
      isFloorPlan = false;
    }

    // 뷰 변경에 따라 각 버튼 활성화
    if (mode == 'mode.dollhouse') {
      btnViewDollhouse.classList.add('active')
      btnViewInside.classList.remove('active')
      btnViewFloorplan.classList.remove('active')
    } else if (mode == 'mode.inside') {
      btnViewDollhouse.classList.remove('active')
      btnViewInside.classList.add('active')
      btnViewFloorplan.classList.remove('active')
    } else if (mode == 'mode.floorplan') {
      btnViewDollhouse.classList.remove('active')
      btnViewInside.classList.remove('active')
      btnViewFloorplan.classList.add('active')
    }
  })
  // 층 바뀌면 요소들도 변하는 펑션
  function changeFloor(floor:number){
    console.log(floor)
    if(floor > 2) {floor = 2}
    if(floor < 0) {floor = 0}
    if(typeof floor !== 'number') return;
      el_mp_interface_floor.setAttribute('data-floor', 'floor' + floor);
      el_mp_interface_minimap_box.querySelectorAll('button.sweep').forEach((el : any) => {
        if(el){
          el.classList.remove('active');
        }
      })
      el_mp_interface_minimap_box.querySelectorAll('.mp_interface_minimap_box--floor').forEach((el : any) => {
        if(el){
          el.classList.remove('active');
        }
      })
      if(el_mp_interface_minimap_box.querySelectorAll('.mp_interface_minimap_box--floor')[floor]){
        el_mp_interface_minimap_box.querySelectorAll('.mp_interface_minimap_box--floor')[floor].classList.add('active');
      }
      el_mp_interface_minimap_box.querySelectorAll(`button.sweep[floor="${floor}"]`).forEach((el : any) => {
        if(el){
          el.classList.add('active');
        }
      })
  }
  // 층 변경 감지
  sdk.Floor.current.subscribe(function (currentFloor: any) {
    floorNow = currentFloor.sequence // 층 변경되면 floorNow에 현재 층 번호 저장
    // is floorNow number
    if (typeof floorNow === 'number') {
      changeFloor(floorNow)
    }
    // changeFloor(floorNow)
    if (isFloorPlan) { // 플로어플랜 모드일 때만 층 이미지 투명도 조절
      node_floorplanArr.forEach((floor: any, i: any) => {
        anime({
          targets: floor.obj3D.children[0].material,
          opacity: i == floorNow ? 0.9 : 0,
          duration: 300,
          easing: 'easeInOutQuad'
        })
      })
    } else { // 플로어플랜 모드가 아니면 모든 층 이미지 투명도 0
      node_floorplanArr.forEach((floor: any, i: any) => {
        anime({
          targets: floor.obj3D.children[0].material,
          opacity: 0,
          duration: 100,
          easing: 'easeInOutQuad'
        })
      })
    }
  })

}