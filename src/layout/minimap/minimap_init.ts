import { scaleToContainer } from "./util";
import {el_mp_interface_minimap_floor, el_mp_interface_minimap_box, el_mp_interface_minimap_box_btnWrap, el_mp_interface_minimap_box_user, el_mp_interface_minimap_box_user_rotate, el_mp_interface_floor_wrap, el_mp_interface_floor} from '../layout'
export default function minimapInit(sdk : any){
    var minX : number, minY : number, maxX : number, maxY : number;

    //실시간으로 변하는 값 감지를 위한 객체
    const settings = {
        floor: 0,
        newUuid: '',
        oldUuid: ''
    }
    //변하면 어떻게 할지 정의
    Object.defineProperties(settings,{
        'floor':{
            get: function(){
                return this._floor;
            },
            set: function(floor : any){
                this._floor = floor;
                changeFloor(floor)
            }
        },
        'newUuid':{
            get: function(){
                return this._newUuid;
            },
            set: function(newUuid : any){
                this._newUuid = newUuid;

                const btn = document.getElementById('p' + newUuid);

                if (btn) {
                    el_mp_interface_minimap_box.querySelectorAll('.sweep').forEach((el : any) => {
                        el.classList.remove('on');
                    })
                    btn.classList.add('on');
                    let btnLeft = btn.style.left;
                    let btnTop = btn.style.top;
                    setTimeout(() => {
                        el_mp_interface_minimap_box_user.style.left = btnLeft;
                        el_mp_interface_minimap_box_user.style.top = btnTop;
                    })
                }
            }
        },
    })
    // 뷰포인트 좌표값 비교해서 최소 최대값 구하기
    function setMinAndMax(x : number,y : number) {
        // Compare a set of coordinates to update min and max
        minX = Math.min(minX, x);
        maxX = Math.max(maxX, x);
        minY = Math.min(minY, y);
        maxY = Math.max(maxX, y);
      }
    // 층별 버튼 생성 펑션
    // var floorNow = 0;
    function makeFloorBtn(floorName : string, i : number, floorLength : number){
        let btn = document.createElement('button');
        let span = document.createElement('span');
        span.innerHTML = floorName;
        btn.appendChild(span);
        btn.classList.add("mp_interface_minimap_floor--btn")
        btn.setAttribute('data-floor', 'floor' + i);

        if(btn.getAttribute('data-floor') == ('floor1')){
            btn.classList.add('active');
        }else{
            btn.classList.remove('active');
        }
        btn.addEventListener('click',function(){
            sdk.Floor.moveTo(i);
            btn.classList.remove('active');
            if(i < floorLength - 1){
                document.querySelector('button[data-floor="floor' + (i+1) + '"]').classList.add('active');
            }else {
                document.querySelector('button[data-floor="floor0"]').classList.add('active');
            }
        })
        el_mp_interface_minimap_floor.appendChild(btn);
    }
    function makeFloorBtnOnTop (floorName : string, i : number, floorLength : number){
        let btn = document.createElement('button');
        let txt_floorCount = document.createElement('span');
        let txt_floorName = document.createElement('span');
        txt_floorCount.innerHTML = `${i+2}F`;
        txt_floorCount.classList.add('mp_interface_floor_wrap--btn-count');
        txt_floorName.classList.add('mp_interface_floor_wrap--btn-name');
        txt_floorName.innerHTML = floorName.substring(3);
        btn.appendChild(txt_floorCount);
        btn.appendChild(txt_floorName);
        btn.setAttribute('data-floor', 'floor' + i);
        btn.addEventListener('click',function(){
            sdk.Floor.moveTo(i);
        })
        el_mp_interface_floor_wrap.appendChild(btn);
    }
    // 층 바뀌면 요소들도 변하는 펑션
    function changeFloor(floor:number){
        el_mp_interface_floor.setAttribute('data-floor', 'floor' + floor);

        el_mp_interface_minimap_box.querySelectorAll('button.sweep').forEach((el : any) => {
            el.classList.remove('active');
        })
        el_mp_interface_minimap_box.querySelectorAll('.mp_interface_minimap_box--floor').forEach((el : any) => {
            el.classList.remove('active');
        })
        el_mp_interface_minimap_box.querySelectorAll('.mp_interface_minimap_box--floor')[floor].classList.add('active');
        el_mp_interface_minimap_box.querySelectorAll(`button.sweep[floor="${floor}"]`).forEach((el : any) => {
            el.classList.add('active');
        })
    }

    //뷰포인트 따라 버튼들 만들고 이벤트 달기
    function sweepToMap(p : any){
        if (p) {

            var btn = document.createElement('BUTTON');
            var cList = 'sweep z-depth-3';
            var x = scaleToContainer(p.x, minX, maxX, 75, 10);
            var z = scaleToContainer(p.y, minY, maxY, 160, 17);
    
            btn.setAttribute('id', 'p' + p.pid);
            btn.setAttribute('value', p.pid);
            btn.setAttribute('floor', p.floor)
            btn.style.left = x + '%';
            btn.style.top = z + '%';
            btn.setAttribute('class', cList);
            el_mp_interface_minimap_box_btnWrap.appendChild(btn);
            btn.addEventListener('click', function(e){
                sdk.Sweep.moveTo(p.pid);
            });

        }
    }

    // 층별 데이터 가져오기
    sdk.Floor.getData().then((floorData: any) => {

        const floorPointArr = <any>[]
        for(let i = 0; i < floorData.totalFloors; i++){
            floorPointArr.push([])
            makeFloorBtn(floorData.floorNames[i], i, floorData.totalFloors)
            makeFloorBtnOnTop(floorData.floorNames[i], i, floorData.totalFloors)
        }
        
        // 층별 데이터 받고 ~ 뷰포인트 받기
        sdk.Model.getData().then((data: any) => {
            minX = maxX = minY = maxY = 0;
            // 뷰포인트 정보값을 넣은 뷰포인트 배열 생성
            var sweeps = data.sweeps.map(function (sweep : any) {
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
            
                  return p
                } else {
                    return null;
                }
            });
            // 뷰포인트 정보를 토대로 버튼 생성
            sweeps.map(sweepToMap);

            //추후 추가할 층별 버튼 이벤트를 위한 배열 생성
            for(let i = 0; i < data.sweeps.length; i++){
                const viewPoint = data.sweeps[i];
                floorPointArr[viewPoint.floor].push(viewPoint);
            }
            
            // 층별 이미지 생성
            floorPointArr.forEach((floor : any, i : any) => {
                let minimapDiv = document.createElement('DIV');
                minimapDiv.classList.add('mp_interface_minimap_box--floor');
                minimapDiv.style.backgroundImage = `url(./assets/img/floor${Number(i + 1)}.png)`;
                el_mp_interface_minimap_box.appendChild(minimapDiv);
            })
            // 위치 이동 감지... 뷰포인트 버튼을 생성하고 나서 실행해야해서 이 곳에 위치했습니다.
            let thisFloor = 0; //최초 층 값 0 설정
            settings.floor = thisFloor; // 층 값 설정
            sdk.on(sdk.Sweep.Event.ENTER, (from : any, to : any) => {
                sdk.Floor.getData().then((data: any) => {
                    //층 값 바뀌면 setting floor 값 변경
                    if(thisFloor !== data.currentFloor){
                        thisFloor = data.currentFloor;
                        settings.floor = data.currentFloor;
                    }
                })
                settings.newUuid = to;
                settings.oldUuid = from;
                
            })
            
        })

    })

    // 카메라 감지
    sdk.on(sdk.Camera.Event.MOVE, ( camera : any ) => {
        // cameraY 좌표값 소수점 버리기
        el_mp_interface_minimap_box_user_rotate.style.transform = `rotate(${0 - Math.floor(camera.rotation.y)}deg)`;
    })
}