import { el_mp_minimap } from "./layout";

export default function tagInit(sdk: any) {
    
    sdk.Asset.registerTexture('iconOff', '/assets/img/mp_tag_icon.png');
    sdk.Asset.registerTexture('iconOn', '/assets/img/mp_tag_icon_hover.png');

    sdk.Tag.data.subscribe({
        onAdded(index: any, _item: any, _collection: any) {
            if(_item.fontId != 'tag') {
                console.log(_item)
            }
            // sdk.Tag.editIcon(index, 'iconOff')
        },
        // onRemoved(index: any, item: any, collection: any) {
        //     console.log('Tag removed from the collection', index, item, collection);
        // },
        // onUpdated(index: any, item: any, collection: any) {
        //     console.log('Tag updated in place in the collection', index, item, collection);
        // },
        // onCollectionUpdated(collection: any) {
        //     console.log('The full collection of Tags looks like', collection);
        // }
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
                    console.log(newState.hovered, 'was hovered');
                    sdk.Tag.editIcon(newState.hovered, 'iconOn')
                } else {
                    console.log(this.prevState.hovered, 'is no longer hovered');
                    sdk.Tag.editIcon(this.prevState.hovered, 'iconOff')
                }
            }
            if (newState.docked !== this.prevState.docked) {
                if (newState.docked) {
                    console.log(newState.docked, 'was docked');
                    el_mp_minimap.classList.add('close')
                } else {
                    console.log(this.prevState.docked, 'was undocked');
                    el_mp_minimap.classList.remove('close')
                }
            }

            // only compare the first 'selected' since only one tag is currently supported
            const [selected = null] = newState.selected; // destructure and coerce the first Set element to null
            if (selected !== this.prevState.selected) {
                if (selected) {
                    console.log(selected, 'was selected');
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