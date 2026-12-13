import type { ImageMetadata } from 'astro';
import panDeMuerto from '../assets/photos/pan-de-muerto.jpg';
import tartaVasca from '../assets/photos/tarta-vasca.jpg';
import poundCake from '../assets/photos/pound-cake-lavanda.jpg';
import barraCoco from '../assets/photos/barra-coco.jpg';
import choux from '../assets/photos/choux-corazon.jpg';
import rosca from '../assets/photos/rosca-sabores.jpg';

/** Gallery photos, in the same order as each language's `gallery` captions. */
export const photos: ImageMetadata[] = [panDeMuerto, tartaVasca, poundCake, barraCoco, choux, rosca];
