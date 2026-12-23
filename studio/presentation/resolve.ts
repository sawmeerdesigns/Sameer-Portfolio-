import {defineLocations, type PresentationPluginOptions} from 'sanity/presentation'

// Where each document shows up on the site, for the Presentation tool's "Used on" links.
export const resolve: PresentationPluginOptions['resolve'] = {
  locations: {
    homePage: defineLocations({message: 'The homepage', locations: [{title: 'Home', href: '/'}]}),
    siteSettings: defineLocations({message: 'Every page', locations: [{title: 'Home', href: '/'}]}),
    codingProject: defineLocations({message: 'Builds on the homepage', locations: [{title: 'Home', href: '/'}]}),
  },
}
