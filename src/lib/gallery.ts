/**
 * Castle Lawns project gallery.
 *
 * These entries describe the client's real Metro Detroit projects. The image
 * files themselves belong in /public/gallery/<file>. Until they're added, the
 * <Img> component shows a branded placeholder with the caption. Drop the JPGs
 * in with these exact filenames and the photos appear across the site.
 *
 * Recommended: landscape ~1600px wide, optimized JPG/WebP, < 400 KB each.
 */

export interface GalleryItem {
  file: string
  alt: string
  caption: string
  tag: 'Summer' | 'Design' | 'Groundcover'
}

export const gallery: GalleryItem[] = [
  {
    file: 'hakone-grass-walkway.jpg',
    alt: 'Golden Japanese forest grass mounding along a brick garden walkway',
    caption: 'Golden Hakone grass framing a brick walkway',
    tag: 'Design',
  },
  {
    file: 'hakone-grass-pine.jpg',
    alt: 'Chartreuse Japanese forest grass planted beneath a mature pine',
    caption: 'Layered plantings beneath a mature pine',
    tag: 'Design',
  },
  {
    file: 'shade-bed-hosta-heuchera.jpg',
    alt: 'Shade bed with hostas, purple heuchera and stone edging by a porch',
    caption: 'Curated shade bed with hosta & heuchera',
    tag: 'Design',
  },
  {
    file: 'juniper-vinca-streetview.jpg',
    alt: 'Spreading juniper over glossy vinca groundcover in a front yard',
    caption: 'Juniper & vinca groundcover, kept crisp',
    tag: 'Groundcover',
  },
  {
    file: 'juniper-vinca-path.jpg',
    alt: 'Established juniper and vinca groundcover edging a brick path',
    caption: 'Established groundcover along a brick path',
    tag: 'Groundcover',
  },
]

/** Path to a gallery image in /public. */
export function gallerySrc(file: string): string {
  return `/gallery/${file}`
}
