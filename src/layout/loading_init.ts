import { el_mp_loading, el_mp_welcome } from "./layout"

export default function loadingInit(sdk : any){

    sdk.App.state.subscribe(function (appState : any) {

        if(appState.phase == 'appphase.playing') { // 3d 모델링 로딩 완료

            el_mp_loading.classList.add('hide') // 로딩화면 숨기기
            el_mp_welcome.addEventListener('click', function(){ // 클릭하면 웰컴화면 숨기기
                el_mp_welcome.classList.add('hide')
            })

            console.log('세종대학교 박물관 가상전시관에 오신 것을 환영합니다.')
        }
    })

}