# Project photos

These are the client's real Metro Detroit project photos. They appear across
the site: the homepage "Our Work" preview, the **Gallery** page, and the
Services page banner. Captions and ordering are defined in
[`src/lib/gallery.ts`](../../src/lib/gallery.ts).

| Filename | Subject |
| --- | --- |
| `hakone-grass-walkway.jpg` | Golden Hakone grass along a curved brick walkway (sunny) |
| `hakone-grass-row-pine.jpg` | A row of golden grass beneath a mature pine |
| `hakone-grass-pine-path.jpg` | Freshly mulched bed beneath a pine, brick path |
| `hakone-grass-cluster.jpg` | Golden grass detail beneath the pines |
| `shade-bed-hosta-heuchera.jpg` | Shade bed with hostas, heuchera & stone edging |
| `juniper-vinca-streetview.jpg` | Juniper over vinca groundcover (wide street view) |
| `juniper-vinca-path.jpg` | Established juniper & vinca along a brick path |

## Replacing or adding photos

Drop a new file in this folder and reference it from `src/lib/gallery.ts`. If a
referenced file is missing, the site shows a tasteful branded placeholder with
the caption rather than a broken image.

**Guidelines:** JPG or WebP, ~1200–1600px, ideally under ~400 KB each
(the current photos are ~0.5 MB; compressing them further would trim page
weight). The gallery crops to 4:3 and the Services banner to 21:9, so leave a
little headroom around the subject.
