
import { type SchemaTypeDefinition } from 'sanity'
//importHere
	import { subscriptionForm } from './subscriptionForm';
	import { richTextComp } from './richTextComp';
	import { fullPageHero } from './fullPageHero';
import {pages} from './pages'
import {footer} from './footer'
import {header} from './header'
import {hardcodedBlocks} from './hardcodedBlocks'


export const schema: { types: SchemaTypeDefinition[] } = {
  types: [
    //associateHere
subscriptionForm,
richTextComp,
fullPageHero,
    hardcodedBlocks,
     footer, 
     header, 
     pages, 
    ],
}
