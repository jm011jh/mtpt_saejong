// top element for custom elements

// custom elemnts for interface - minimap
const el_mp_interface_minimap = document.getElementById('mp_interface_minimap') as HTMLDivElement;
const el_mp_interface_minimap_inner = document.getElementById('mp_interface_minimap_inner') as HTMLDivElement;
const el_mp_interface_minimap_floor = document.getElementById('mp_interface_minimap_floor') as HTMLDivElement;
const el_mp_interface_minimap_box = document.getElementById('mp_interface_minimap_box') as HTMLDivElement;
const el_mp_interface_minimap_box_btnWrap = document.createElement('div') as HTMLDivElement;
    el_mp_interface_minimap_box_btnWrap.setAttribute('id', 'mp_interface_minimap_box_btnWrap');
    el_mp_interface_minimap_box.appendChild(el_mp_interface_minimap_box_btnWrap);

const el_mp_interface_minimap_box_user = document.createElement('div') as HTMLDivElement;
    el_mp_interface_minimap_box_user.classList.add('mp_interface_minimap_box--userFov');
      
const el_mp_interface_minimap_box_user_rotate = document.createElement('div') as HTMLDivElement;
    el_mp_interface_minimap_box_user_rotate.classList.add('mp_interface_minimap_box--userFovRotate');

const userFov = document.createElement('img') as HTMLImageElement;
    userFov.src = './assets/img/user_fov.png';
el_mp_interface_minimap_box_user_rotate.appendChild(userFov)
el_mp_interface_minimap_box_user.appendChild(el_mp_interface_minimap_box_user_rotate)
el_mp_interface_minimap_box_btnWrap.appendChild(el_mp_interface_minimap_box_user);

const el_mp_interface_minimap_menu = document.getElementById('mp_interface_minimap_menu') as HTMLDivElement;

// custom elemnts for interface - loading
const el_mp_interface_loading = document.getElementById('mp_interface_loading') as HTMLDivElement;
    el_mp_interface_loading.style.backgroundImage = `url(./assets/img/loading.jpg)`;

const el_mp_interface_loading_img = document.createElement('img') as HTMLImageElement;
    el_mp_interface_loading_img.classList.add('mp_interface_loading--logo');
    el_mp_interface_loading_img.src = './assets/img/loading_logo.png';
    el_mp_interface_loading.appendChild(el_mp_interface_loading_img);

// custom element for interface = welcome
const el_mp_interface_welcome = document.getElementById('mp_interface_welcome') as HTMLDivElement;
const el_mp_interface_welcome_imgArr = el_mp_interface_welcome.querySelectorAll('.mp_interface_welcome--cont-row-item-img img') as NodeListOf<HTMLImageElement>;
el_mp_interface_welcome_imgArr.forEach((img : HTMLImageElement, i : number) => {
    img.src = `./assets/img/mp_interface_welcome_img${i}.png`;
})

// custom element for interface = video
const el_mp_interface_video = document.getElementById('mp_interface_video') as HTMLDivElement;
const el_mp_interface_video_iframe = el_mp_interface_video.querySelector('iframe') as HTMLIFrameElement;

// custom element for interface = floor
const el_mp_interface_floor = document.getElementById('mp_interface_floor') as HTMLDivElement;
const el_mp_interface_floor_wrap = document.getElementById('mp_interface_floor_wrap') as HTMLDivElement;

export {
    el_mp_interface_minimap,
    el_mp_interface_minimap_floor, 
    el_mp_interface_minimap_box, 
    el_mp_interface_minimap_box_btnWrap, 
    el_mp_interface_minimap_box_user, 
    el_mp_interface_minimap_box_user_rotate, 
    el_mp_interface_loading, 
    el_mp_interface_welcome, 
    el_mp_interface_minimap_inner,
    el_mp_interface_minimap_menu,
    el_mp_interface_video, 
    el_mp_interface_video_iframe, 
    el_mp_interface_floor_wrap, 
    el_mp_interface_floor
}