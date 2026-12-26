import { name, socials, trail } from '../src/data/site.js'

const escape = (value) => value.replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
const tag = (attribute, key, value) => '<meta ' + attribute + '="' + key + '" content="' + escape(value) + '" />'

export function metadata(page, origin = '') {
  const url = origin + page.path
  const person = {
    '@type': 'Person', '@id': (origin || '') + '/about/#usman',
    name, image: origin + '/profile.jpg', sameAs: socials.map(item => item.href),
    affiliation: { '@type': 'CollegeOrUniversity', name: 'University of Management and Technology' },
  }
  const graph = [person]
  if (page.key === 'about') graph.push({ '@type': 'ProfilePage', name: page.title, mainEntity: { '@id': person['@id'] }, ...(origin ? { url } : {}) })
  const crumbs = trail(page)
  if (origin && crumbs.length) graph.push({
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((entry, i) => ({ '@type': 'ListItem', position: i + 1, name: entry.label, item: origin + entry.path })),
  })
  if (page.project?.slug === 'pm25-forecasts') graph.push({
    '@type': 'ScholarlyArticle',
    headline: 'Evaluating PM2.5 Forecasts Against Modeled Estimates and Ground Measurements in Punjab, Pakistan',
    description: page.description,
    creativeWorkStatus: 'Unpublished manuscript',
    author: [
      { '@id': person['@id'] },
      { '@type': 'Person', name: 'Hafiz Muhammad Ahmad' },
      { '@type': 'Person', name: 'Muhammad Rumaan' },
    ],
    sameAs: page.project.repo,
  })
  else if (page.project?.repo) graph.push({
    '@type': 'SoftwareSourceCode', name: page.label, description: page.description,
    codeRepository: page.project.repo,
    ...(page.project.live ? { associatedMedia: { '@type': 'WebPage', url: page.project.live } } : {}),
  })
  const socialImage = origin + '/social-preview.jpg'
  return [
    '<script>try { if (!localStorage.getItem("usman-portfolio-theme")) document.documentElement.dataset.theme = ' + JSON.stringify(page.key === 'portfolio' || page.key === 'project' ? 'light' : 'dark') + '; } catch {}</script>',
    ...(page.key === 'home' || page.key === 'about' ? ['<link rel="preload" href="/fonts/open-sauce-two-500.woff2" as="font" type="font/woff2" crossorigin />'] : []),
    '<title>' + escape(page.title) + '</title>',
    tag('name', 'description', page.description),
    tag('name', 'robots', origin ? 'index, follow, max-image-preview:large' : 'noindex, nofollow'),
    tag('property', 'og:type', page.key === 'about' ? 'profile' : 'website'),
    tag('property', 'og:site_name', name),
    tag('property', 'og:title', page.title),
    tag('property', 'og:description', page.description),
    tag('name', 'twitter:card', 'summary_large_image'),
    tag('name', 'twitter:title', page.title),
    tag('name', 'twitter:description', page.description),
    ...(origin ? [
      '<link rel="canonical" href="' + escape(url) + '" />',
      tag('property', 'og:url', url),
      tag('property', 'og:image', socialImage),
      tag('property', 'og:image:alt', 'Muhammad Usman Farhan, applied AI and software portfolio'),
      tag('name', 'twitter:image', socialImage),
      tag('name', 'twitter:image:alt', 'Muhammad Usman Farhan, applied AI and software portfolio'),
    ] : []),
    '<script type="application/ld+json">' + JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replaceAll('<', '\\u003c') + '</script>',
  ].join('\n    ')
}
