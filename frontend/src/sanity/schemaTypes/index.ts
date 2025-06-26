
import { type SchemaTypeDefinition } from 'sanity'
//importHere
	import { textAndImage } from './textAndImage';
	import { twoColumnSlider } from './twoColumnSlider';
	import { textTwoImages } from './textTwoImages';
	import { textImageButton } from './textImageButton';
	import { richTextComp } from './richTextComp';
	import { heroBannerImg } from './heroBannerImg';
	import { gridLinksCarousel } from './gridLinksCarousel';
	import { fullPageZoom } from './fullPageZoom';
	import { fullPageHero } from './fullPageHero';
	import { ctasCarousel } from './ctasCarousel';
	import { ctaTitleImg } from './ctaTitleImg';
import {galleryCollage} from './galleryCollage'
import {pages} from './pages'
import {footer} from './footer'
import {hero} from './hero'
import {resume} from './resume'
import {header} from './header'
import {hardcodedBlocks} from './hardcodedBlocks'
import { contentBubbles } from './contentBubbles';



export const schema: { types: SchemaTypeDefinition[] } = {
  types: [
    //associateHere
textAndImage,
twoColumnSlider,
textTwoImages,
textImageButton,
richTextComp,
heroBannerImg,
gridLinksCarousel,
fullPageZoom,
fullPageHero,
ctasCarousel,
ctaTitleImg,
    hardcodedBlocks,
     footer, 
     header, 
     hero, 
     pages, 
     galleryCollage, 
     resume,
     contentBubbles,
    ],
}
