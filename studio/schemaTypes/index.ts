import {codingProject} from './codingProject'
import {homePage} from './homePage'
import {titledItem} from './objects/titledItem'
import {project} from './project'
import {siteSettings} from './siteSettings'

export const SINGLETONS = ['siteSettings', 'homePage']

export const schemaTypes = [siteSettings, homePage, project, codingProject, titledItem]
