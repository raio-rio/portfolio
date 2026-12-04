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

  const profile = `# ${site.name} — full text

> ${site.description}

Source: ${base}
Role: ${site.role}
Location: ${site.location}
Email: ${site.email}
LinkedIn: ${site.socials.find((social) => social.icon === 'linkedin')?.href ?? ''}
GitHub: ${site.socials.find((social) => social.icon === 'github')?.href ?? ''}

## Profile

${site.description}

## Areas of focus

${site.skills.map((skill) => `- ${skill}`).join('\n')}
`;

  const work = projects
    .map(
      (project) => `## Project: ${project.data.title}

URL: ${base}/work/${project.id}
Year: ${project.data.year}
Client: ${project.data.client}
Role: ${project.data.role}
Sector: ${project.data.sector}
Summary: ${project.data.summary}

${project.body ?? ''}
`,
    )
    .join('\n---\n\n');

  const writing = posts
    .map(
      (post) => `## Article: ${post.data.title}

URL: ${base}/writing/${post.id}
Published: ${post.data.pubDate.toISOString().slice(0, 10)}
Reading time: ${post.data.readingTime}
Summary: ${post.data.description}

${post.body ?? ''}
`,
    )
    .join('\n---\n\n');

  const body = `${profile}

# Selected work

${work}

# Blog

${writing}

# Site

- Home: ${base}
- Contact: mailto:${site.email}
- Sitemap: ${base}/sitemap-index.xml

All content above is available as plain HTML at the listed URLs. This document is generated at build time.
`;

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};
