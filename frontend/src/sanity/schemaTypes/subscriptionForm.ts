import {defineField, defineType} from 'sanity'
import {ComponentName} from './preview/ComponentName'

export const subscriptionForm = defineType({
  name: 'subscriptionForm',
  title: 'SubscriptionForm',
  type: 'document',
  components: {preview: ComponentName('SubscriptionForm')},
  preview: {
    select: {
      title: 'title',
    },
  },
  fields: [
    defineField({
      name: 'info',
      title: 'Component Information',
      type: 'text',
      rows: 3,
      readOnly: true,
      initialValue: 'Component Information Description',
    }),
    {
      
      name: 'email',
      title: 'Email Address',
      type: 'string',
      validation: Rule => Rule.required().email(),
    },
    {
      name: 'createdAt',
      title: 'Subscribed At',
      type: 'datetime',
      options: {
        dateFormat: 'YYYY-MM-DD HH:mm',
      },
    },
    {
      name: 'source',
      title: 'Source',
      type: 'string',
      description: 'Where this sign-up originated (e.g. footer form, modal)',
    },
    {
      name: 'tags',
      title: 'Tags',
      type: 'array',
      of: [{ type: 'string' }],
      description: 'Optional tags for segmenting subscribers',
    },

  ],
})