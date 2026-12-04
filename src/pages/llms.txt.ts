import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { site } from '../data/site';

export const prerender = true;

export const GET: APIRoute = async ({ site: astroSite }) => {
  const base = (astroSite ?? new URL(site.url)).href.replace(/\/$/, '');
  const projects = (
    await getCollection('projects', ({ data }) => !data.draft)
  ).sort((a, b) => a.data.order - b.data.order);
  const posts = (
    await getCollection('writing', ({ data }) => !data.draft)
  ).sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());

  const work = projects
    .map(
      (project) =>
        `- [${project.data.title}](${base}/work/${project.id}): ${project.data.summary}.`,
    )
    .join('\n');

  const writing = posts
    .map(
      (post) =>
        `- [${post.data.title}](${base}/writing/${post.id}): ${post.data.description}`,
    )
    .join('\n');

  const body = `# ${site.name}

> ${site.description}

## Profile

- Role: ${site.role}
- Location: ${site.location}
- Email: ${site.email}
- Website: ${base}
- LinkedIn: ${site.socials.find((social) => social.icon === 'linkedin')?.href ?? ''}
- GitHub: ${site.socials.find((social) => social.icon === 'github')?.href ?? ''}

## Selected work

${work}

## Blog

${writing}

## Pages

- [Home](${base}/): Intro, selected work, and blog.
- [Full text](${base}/llms-full.txt): Every page and article as plain text.
- [Sitemap](${base}/sitemap-index.xml)
- [RSS](${base}/rss.xml)

## Notes

This site is static HTML. All core content is available without JavaScript. Images on this template are placeholders until real project photography is added.
`;

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};
