import {inline} from "../Layout";
import {SiteHeader,SiteFooter} from '../site/SiteChrome';
import {ContentSections} from './ContentSections';
import type {NativeRouteProps} from './registry';
export function PrivacyPage({content,config,route}:NativeRouteProps){return <><SiteHeader config={config} currentPath={route.path}/><main id="main" className="inner-page"><header className="inner-heading"><h1>{content.h1}</h1><p>{inline(content.heroText)}</p></header><ContentSections content={content}/></main><SiteFooter config={config}/></>}
