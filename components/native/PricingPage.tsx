import {inline} from "../Layout";
import {SiteHeader,SiteFooter} from '../site/SiteChrome';
import {ContentSections} from './ContentSections';
import {ConversionProof} from '../site/ConversionProof';
import type {NativeRouteProps} from './registry';
export function PricingPage({content,config,route}:NativeRouteProps){return <><SiteHeader config={config} currentPath={route.path}/><main id="main" className="inner-page"><header className="inner-heading"><h1>{content.h1}</h1><p>{inline(content.heroText)}</p></header><ConversionProof/><ContentSections content={content}/></main><SiteFooter config={config}/></>}
