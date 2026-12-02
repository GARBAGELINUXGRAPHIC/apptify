/** Move a painted contact patch. Its outline stays the same for the whole loop. */
export function shadowStamp(element: SVGGraphicsElement) {
  let lastOpacity = '', lastTransform = ''
  return (x: number, y: number, scale: number, strength: number) => {
    const opacity = Math.max(0, Math.min(1, strength)).toFixed(2)
    if (opacity !== lastOpacity) {
      element.setAttribute('opacity', opacity)
      lastOpacity = opacity
    }
    if (opacity === '0.00') return
    const transform = `translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${scale.toFixed(2)})`
    if (transform !== lastTransform) {
      element.setAttribute('transform', transform)
      lastTransform = transform
    }
  }
}
