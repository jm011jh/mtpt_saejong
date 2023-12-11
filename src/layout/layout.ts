// top element for custom elements
const el_mp_interface_inner = document.getElementById('mp_interface_inner') as HTMLDivElement;

// custom elemnts for interface - minimap
const el_mp_floor = document.getElementById('mp_floor') as HTMLDivElement;
const el_mp_minimap = document.getElementById('mp_minimap') as HTMLDivElement;
const el_mp_minimap_btnWrap = document.createElement('div') as HTMLDivElement;
    el_mp_minimap_btnWrap.setAttribute('id', 'mp_minimap_btnWrap');
    el_mp_minimap.appendChild(el_mp_minimap_btnWrap);

const el_mp_minimap_user = document.createElement('div') as HTMLDivElement;
    el_mp_minimap_user.classList.add('mp_minimap--userFov');
      
const el_mp_minimap_user_rotate = document.createElement('div') as HTMLDivElement;
    el_mp_minimap_user_rotate.classList.add('mp_minimap--userFovRotate');

const userFov = document.createElement('img') as HTMLImageElement;
    userFov.src = './assets/img/user_fov.png';
el_mp_minimap_user_rotate.appendChild(userFov)
el_mp_minimap_user.appendChild(el_mp_minimap_user_rotate)
el_mp_minimap_btnWrap.appendChild(el_mp_minimap_user);

// custom elemnts for interface - loading
const el_mp_loading = document.getElementById('mp_loading') as HTMLDivElement;
    el_mp_loading.style.backgroundImage = `url(./assets/img/loading.jpg)`;

const el_mp_loading_img = document.createElement('img') as HTMLImageElement;
    el_mp_loading_img.classList.add('mp_loading--logo');
    el_mp_loading_img.src = './assets/img/loading_logo.png';
    el_mp_loading.appendChild(el_mp_loading_img);

// custom element for interface = welcome
const el_mp_welcome = document.getElementById('mp_welcome') as HTMLDivElement;
const el_mp_welcome_imgArr = el_mp_welcome.querySelectorAll('.mp_welcome--cont-row-item-img img') as NodeListOf<HTMLImageElement>;
el_mp_welcome_imgArr.forEach((img : HTMLImageElement, i : number) => {
    img.src = `./assets/img/mp_welcome_img${i}.png`;
})

// custom element for interface = video
const el_mp_video = document.getElementById('mp_video') as HTMLDivElement;
const el_mp_video_iframe = el_mp_video.querySelector('iframe') as HTMLIFrameElement;
export {el_mp_floor, el_mp_minimap, el_mp_minimap_btnWrap, el_mp_minimap_user, el_mp_minimap_user_rotate, el_mp_loading, el_mp_welcome, el_mp_interface_inner, el_mp_video, el_mp_video_iframe}