import { SITE_CONFIG } from '../config';
import { playgroundList } from '../data/playground';
import { projectsList } from '../data/projects';
import { toolsList } from '../data/tools';
import { withBase } from '../lib/url';

export interface Command {
  title: string;
  group: 'Page' | 'Tool' | 'Project' | 'Playground' | 'Link' | 'Action';
  /** Extra words the palette matches but does not show. */
  keywords?: string;
  href?: string;
  /** Handled in SearchPalette.astro. */
  action?: 'theme' | 'email';
  /** Shown before anything is typed. */
  pinned?: boolean;
}

/** Commands of the Ctrl+K palette. Fetched when it first opens, so pages do not carry the list. */
export function GET() {
  const commands: Command[] = [
    { title: 'Home', group: 'Page', href: withBase(), keywords: 'profile about biography', pinned: true },
    { title: 'Blog', group: 'Page', href: withBase('blog/'), keywords: 'articles posts maqolalar', pinned: true },
    { title: 'Projects', group: 'Page', href: withBase('projects/'), keywords: 'work portfolio loyihalar', pinned: true },
    { title: 'Tools', group: 'Page', href: withBase('tools/'), keywords: 'utilities asboblar', pinned: true },
    { title: 'Playground', group: 'Page', href: withBase('playground/'), keywords: 'games demos', pinned: true },
    { title: 'Contact', group: 'Page', href: withBase('contact/'), keywords: 'message form aloqa' },
    { title: 'Blog topics', group: 'Page', href: withBase('blog/tags/'), keywords: 'tags' },
    { title: 'Switch theme', group: 'Action', action: 'theme', keywords: 'dark light mode tungi', pinned: true },
    { title: 'Show email address', group: 'Action', action: 'email', keywords: 'contact copy mail', pinned: true },
    ...projectsList.map((p): Command => ({ title: p.title, group: 'Project', href: withBase(`projects/${p.slug}/`), keywords: p.tags.join(' ') })),
    ...toolsList.map((t): Command => ({ title: t.title, group: 'Tool', href: withBase(`tools/${t.slug}/`), keywords: t.slug.replaceAll('-', ' ') })),
    ...playgroundList.map((d): Command => ({ title: d.title, group: 'Playground', href: withBase(`${d.href ?? `playground/${d.slug}`}/`) })),
    { title: 'GitHub', group: 'Link', href: SITE_CONFIG.github, keywords: 'source code' },
    { title: 'Telegram', group: 'Link', href: SITE_CONFIG.telegram, keywords: 'chat message' },
    { title: 'RSS feed', group: 'Link', href: withBase('rss.xml'), keywords: 'subscribe' },
  ];
  return new Response(JSON.stringify(commands), { headers: { 'Content-Type': 'application/json' } });
}
