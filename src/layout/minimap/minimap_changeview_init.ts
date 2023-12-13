export default function minimapChangeviewInit( sdk : any ) {
    const btnViewInside = document.getElementById('mp_interface_minimap_viewinside') as HTMLDivElement;
    const btnViewDollhouse = document.getElementById('mp_interface_minimap_viewdollhouse') as HTMLDivElement;
    const btnViewFloorplan = document.getElementById('mp_interface_minimap_viewfloorplan') as HTMLDivElement;
    const el_mp_interface_floorplan = document.getElementById('mp_interface_floorplan') as HTMLDivElement;

    btnViewInside.addEventListener('click', function(){
        sdk.Mode.moveTo(sdk.Mode.Mode.INSIDE)
    })
    btnViewDollhouse.addEventListener('click', function(){
        sdk.Mode.moveTo(sdk.Mode.Mode.DOLLHOUSE)
    })
    btnViewFloorplan.addEventListener('click', function(){
        sdk.Mode.moveTo(sdk.Mode.Mode.FLOORPLAN)
    })
    sdk.Mode.current.subscribe(function (mode : any) {
        console.log(mode)
        if(mode == 'mode.dollhouse') {
            btnViewDollhouse.classList.add('active')
            btnViewInside.classList.remove('active')
            btnViewFloorplan.classList.remove('active')
        } else if(mode == 'mode.inside') {
            btnViewDollhouse.classList.remove('active')
            btnViewInside.classList.add('active')
            btnViewFloorplan.classList.remove('active')
        } else if(mode == 'mode.floorplan') {
            btnViewDollhouse.classList.remove('active')
            btnViewInside.classList.remove('active')
            btnViewFloorplan.classList.add('active')
        }

        if(mode == 'mode.floorplan') {
            el_mp_interface_floorplan.classList.add('active')
        } else {
            el_mp_interface_floorplan.classList.remove('active')
        }
    })
}