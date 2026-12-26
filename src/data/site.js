import { projects } from './projects.js'

export const name = 'Muhammad Usman Farhan'
export const email = 'roxenusman@gmail.com'
export const socials = [
  { label: 'GitHub', text: 'usman4116', href: 'https://github.com/usman4116' },
  { label: 'LinkedIn', text: 'usmanfarhan', href: 'https://www.linkedin.com/in/usmanfarhan/' },
]
export const projectUrl = (slug) => '/projects/' + slug + '/'
export const pages = [
  { path: '/', key: 'home', label: 'Home', title: 'Muhammad Usman Farhan | Applied AI & Software', description: 'Explore the work of Muhammad Usman Farhan, a BS Computer Science student at UMT building applied AI, data tools, research, and web applications.' },
  { path: '/about/', key: 'about', label: 'About', description: 'Learn about Usman Farhan’s computer science studies, interests, and co-authored PM2.5 research.' },
  { path: '/projects/', key: 'portfolio', label: 'Portfolio', description: 'Explore 18 case studies from Usman Farhan, including AetherSync IDE, PM2.5 research, Python developer tools, and web applications.' },
  { path: '/contact/', key: 'contact', label: 'Contact', description: 'Contact Usman Farhan about remote part-time opportunities in applied AI, data science, research, and software engineering.' },
  { path: '/stack/', key: 'stack', label: 'Stack', description: 'See the tools behind Usman Farhan’s projects, from Python and Pandas to React, Supabase, and Three.js.' },
  { path: '/resume/', key: 'resume', label: 'Résumé', description: 'View Usman Farhan’s education, technical skills, co-authored research, and selected projects.' },
  { path: '/research/', key: 'research', label: 'Research', description: 'An unpublished study of how next-day PM2.5 forecasts agree with modeled estimates and measured pollution across Punjab.' },
  { path: '/experience/', key: 'experience', label: 'Experience & Skills', description: 'Usman Farhan’s computer science education, technical skills, and research and project experience.' },
].map(page => ({ title: page.label + ' | Usman Farhan', ...page }))

export const routes = [
  ...pages,
  ...projects.map((project) => ({
    path: projectUrl(project.slug), key: 'project', label: project.title,
    title: project.title + ' | Usman Farhan', description: project.summary, project,
  })),
]

export function getPage(path) {
  return routes.find(page => page.path === path.replace(/\/?$/, '/'))
}

export function trail(page) {
  if (page.key === 'home') return []
  return page.project ? [pages[0], pages[2], page] : [pages[0], page]
}

export const aliases = Object.fromEntries([
  ['/portfolio/', '/projects/'],
  ...projects.map(project => ['/portfolio/' + project.slug + '/', projectUrl(project.slug)]),
])
