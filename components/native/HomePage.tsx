import {inline} from "../Layout";
import { HeroTool, Section, Faq } from "../Layout";
import { SiteHeader, SiteFooter } from "../site/SiteChrome";
import { FocusTimer } from "./FocusTimer";
import { uiStringsFor } from "../../lib/ui-strings";
import type { NativeRouteProps } from "./registry";

export function HomePage({content,config,route}:NativeRouteProps) {
 return <><SiteHeader config={config} currentPath={route.path}/><main id="main"><HeroTool id="focus-tool" title={content.h1} intro={inline(content.heroText)}><FocusTimer t={uiStringsFor(config.language)}/></HeroTool>{content.sections.map(s=><Section key={s.id} id={s.id} title={s.title} lead={s.body}>{s.items?.map(i=><div key={i.title}><h3>{i.title}</h3><p>{inline(i.body)}</p></div>)}{s.steps?.map(i=><div key={i.title}><h3>{i.title}</h3><p>{inline(i.body)}</p></div>)}</Section>)}{content.faq && <Faq items={content.faq}/>}<div className="closing"><a href="#focus-tool">Start the timer</a></div></main><SiteFooter config={config}/></>;
}
