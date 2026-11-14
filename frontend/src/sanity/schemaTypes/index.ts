
import { type SchemaTypeDefinition } from 'sanity'
//importHere
	import { circleImageCtAs } from '../../components/CircleImageCtAs/circleImageCtAs.schema';
	import { imageCarousel } from '../../components/ImageCarousel/imageCarousel.schema';
	import { basicHero } from '../../components/BasicHero/basicHero.schema';
	import { richTextComp } from '../../components/RichTextComp/richTextComp.schema';
	import { fullPageHero } from '../../components/FullPageHero/fullPageHero.schema';
import {pages} from './pages'
import {footer} from '../../components/Footer/footer.schema'
import {header} from '../../components/Header/header.schema'
import {hardcodedBlocks} from './hardcodedBlocks'
import {siteSettings} from './siteSettings'


export const schema: { types: SchemaTypeDefinition[] } = {
  types: [
    //associateHere
circleImageCtAs,
imageCarousel,
basicHero,
richTextComp,
fullPageHero,
    hardcodedBlocks,
     siteSettings,
     footer, 
     header, 
     pages, 
    ],
}
