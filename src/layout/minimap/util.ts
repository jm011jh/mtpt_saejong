export function scaleToContainer(num : number, min : number, max : number, scale : number, offset : number) {
    return ( ((num - min) / (max - min)) * scale ) + offset;
}