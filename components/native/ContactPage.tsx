import {inline} from "../Layout";
import {SiteHeader,SiteFooter} from '../site/SiteChrome';
import {ContentSections} from './ContentSections';
import {ContactForm} from './ContactForm';
import {uiStringsFor} from '../../lib/ui-strings';
import type {NativeRouteProps} from './registry';
export function ContactPage({content,config,route}:NativeRouteProps){return <><SiteHeader config={config} currentPath={route.path}/><main id="main" className="inner-page"><header className="inner-heading"><h1>{content.h1}</h1><p>{inline(content.heroText)}</p><ContactForm t={uiStringsFor(config.language)}/></header><ContentSections content={content}/></main><SiteFooter config={config}/></>}
