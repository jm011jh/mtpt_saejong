import { el_mp_interface_minimap_inner, el_mp_interface_video, el_mp_interface_video_iframe, el_mp_interface_minimap_menu } from "./layout";

export default function tagInit(sdk: any) {

    const tagArr_fontId_tag : any[] = []
    const tagArr_fontId_video : any[] = []
    
    sdk.Asset.registerTexture('tagIcon', '/assets/img/mp_tag_icon.png');
    sdk.Asset.registerTexture('tagIconHover', '/assets/img/mp_tag_icon_hover.png');

    sdk.Tag.data.subscribe({

        onAdded(_index: any, item: any, _collection: any) {

            if(item.fontId == 'tag') {
                tagArr_fontId_tag.push(item)
                sdk.Tag.editIcon(item.id, 'tagIcon')
            } else if(item.fontId == 'video') {
                console.log(item)
                tagArr_fontId_video.push(item)
                sdk.Tag.allowAction(item.id,{
                    docking:false,
                    opening: false,
                    sharing: false,
                    navigating: true,
                })
            }

        },

        // onRemoved(index: any, item: any, collection: any) {
        //     console.log('Tag removed from the collection', index, item, collection);
        // },
        // onUpdated(index: any, item: any, collection: any) {
        //     console.log('Tag updated in place in the collection', index, item, collection);
        // },
        onCollectionUpdated(_collection: any) {
            //  console.log('The collection was updated in place', _collection)
            console.log(tagArr_fontId_video)
        }

    })

    sdk.Tag.openTags.subscribe({
        prevState: {
            hovered: null, // 태그 호버 여부
            docked: null, // 태크 클릭 시 나오는 더보기 팝업
            selected: null, // 태그 클릭 후 포커싱 여부
        },
        onChanged(newState: any) {
            
            if (newState.hovered !== this.prevState.hovered) {
                if (newState.hovered) {
                    tagArr_fontId_tag.map(item => item.id == newState.hovered ? sdk.Tag.editIcon(newState.hovered, 'tagIconHover') : '')
                } else {
                    tagArr_fontId_tag.map(item => item.id == this.prevState.hovered ? sdk.Tag.editIcon(this.prevState.hovered, 'tagIcon') : '')
                }
            }

            if (newState.docked !== this.prevState.docked) {
                if (newState.docked) {
                    console.log(newState.docked, 'was docked');
                    el_mp_interface_minimap_inner.classList.add('close')
                    el_mp_interface_minimap_menu.classList.add('close')
                } else {
                    console.log(this.prevState.docked, 'was undocked');
                    el_mp_interface_minimap_inner.classList.remove('close')
                    el_mp_interface_minimap_menu.classList.remove('close')
                }
            }

            // only compare the first 'selected' since only one tag is currently supported
            const [selected = null] = newState.selected; // destructure and coerce the first Set element to null
            if (selected !== this.prevState.selected) {
                if (selected) {
                    console.log(selected, 'was selected')

                    if(tagArr_fontId_video.some(item => item.id == selected)) {

                        el_mp_interface_video.classList.add('show')
                        el_mp_interface_video_iframe.src = 'https://www.youtube.com/embed/_LDrTc7DOYU'

                    }
                    
                } else {
                    console.log(this.prevState.selected, 'was deselected');
                }
            }

            // clone and store the new state
            this.prevState = {
                ...newState,
                selected,
            };
        },
    })

}