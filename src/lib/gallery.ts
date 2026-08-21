/**
 * Castle Lawns project gallery.
 *
 * Real Metro Detroit projects photographed for the client. The image files
 * live in /public/gallery/<file>. If a file is ever missing, the <Img>
 * component shows a branded placeholder with the caption instead of a broken
 * image. To add, remove, or reorder photos, edit this list.
 *
 * Recommended for new photos: landscape or portrait, ~1200–1600px, optimized
 * JPG/WebP.
 */

export interface GalleryItem {
  file: string
  alt: string
  caption: string
  tag: 'Design' | 'Groundcover' | 'Detail'
}

export const gallery: GalleryItem[] = [
  {
    file: 'hakone-grass-walkway.jpg',
    alt: 'Vibrant golden Japanese forest grass mounding along a curved brick walkway',
    caption: 'Golden Hakone grass along a brick walkway',
    tag: 'Design',
  },
  {
    file: 'hakone-grass-row-pine.jpg',
    alt: 'A row of golden Japanese forest grass beneath a mature pine beside a brick path',
    caption: 'A crisp row of Hakone grass beneath a pine',
    tag: 'Design',
  },
  {
    file: 'shade-bed-hosta-heuchera.jpg',
    alt: 'Layered shade bed with hostas, purple heuchera and natural stone edging',
    caption: 'Layered shade bed with hosta & heuchera',
    tag: 'Design',
  },
  {
    file: 'hakone-grass-pine-path.jpg',
    alt: 'Golden forest grass and fresh mulch beneath a pine, edged by a brick path',
    caption: 'Freshly mulched bed beneath a mature pine',
    tag: 'Detail',
  },
  {
    file: 'juniper-vinca-streetview.jpg',
    alt: 'Spreading juniper over glossy vinca groundcover in a manicured front yard',
    caption: 'Juniper & vinca groundcover, kept crisp',
    tag: 'Groundcover',
  },
  {
    file: 'juniper-vinca-path.jpg',
    alt: 'Established juniper and vinca groundcover edging a brick path',
    caption: 'Established groundcover along a brick path',
    tag: 'Groundcover',
  },
  {
    file: 'hakone-grass-cluster.jpg',
    alt: 'A cluster of golden Japanese forest grass beneath a pine with a brick path below',
    caption: 'Golden grass detail beneath the pines',
    tag: 'Detail',
  },
]

/** Path to a gallery image in /public. */
export function gallerySrc(file: string): string {
  return `/gallery/${file}`
}
