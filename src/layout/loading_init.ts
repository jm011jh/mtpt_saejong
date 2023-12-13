import { el_mp_interface_loading, el_mp_interface_welcome, el_mp_interface_video, el_mp_interface_video_iframe } from "./layout"

export default function loadingInit(sdk : any){

    sdk.App.state.subscribe(function (appState : any) {

        if(appState.phase == 'appphase.playing') { // 3d 모델링 로딩 완료

            el_mp_interface_loading.classList.add('hide') // 로딩화면 숨기기
            el_mp_interface_welcome.addEventListener('click', function(){ // 클릭하면 웰컴화면 숨기기
                el_mp_interface_welcome.classList.add('hide')
            })
            el_mp_interface_video.querySelector('.mp_interface_video--dim').addEventListener('click', function(){ // 클릭하면 비디오 화면 숨기기
                el_mp_interface_video.classList.remove('show')
                el_mp_interface_video_iframe.src = ''
            })

            console.log('세종대학교 박물관 가상전시관에 오신 것을 환영합니다.')
        }
    })

}