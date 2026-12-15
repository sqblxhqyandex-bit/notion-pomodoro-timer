"use client";
import { usePathname } from "next/navigation";
import type { SiteConfig } from "../../lib/site-config";
import { SiteEvents } from "../SiteEvents";
import { AnalyticsTags } from "../AnalyticsTags";


export function SiteHeader({config, currentPath}: {config:SiteConfig; currentPath:string}) {
 const pathname = usePathname();
 return <><a className="skip-link" href="#main">Skip to content</a><SiteEvents/><AnalyticsTags/><header className="site-header"><div className="site-bar"><a className="brand" href="/">{config.brandLogo ? <img src={config.brandLogo} alt=""/> : <span className="brand-mark" aria-hidden="true">◷</span>}<span>Notion Pomodoro Timer</span></a><nav aria-label="Main navigation">{config.nav.filter(x=>x.href!=="/").map(x=><a key={x.href} href={x.href} aria-current={(pathname || currentPath)===x.href?"page":undefined}>{x.label}</a>)}</nav></div></header></>;
}
export function SiteFooter({config}:{config:SiteConfig}) {return <footer className="site-footer"><div className="footer-inner"><div><strong>Notion Pomodoro Timer</strong><p>{config.footerNote}</p></div>{config.footerGroups?.map(g=><div key={g.title}><strong>{g.title}</strong><ul>{g.links.map(l=><li key={l.href}><a href={l.href}>{l.label}</a></li>)}</ul></div>)}<a href="https://shipsite.ai/">Built with ShipSite</a></div></footer>}
