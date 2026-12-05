// Personal projects shown on the Projects page. Add new entries here.
// Each slug with an in-site demo must also be registered in src/pages/ProjectDetail.jsx.
// Projects with a liveUrl are hosted on their own GitHub Pages site; the Projects
// page links straight there (like /Poe/ does).
export const projects = [
  {
    slug: 'sketchpad',
    title: 'Sketchpad',
    description:
      'A freehand drawing canvas. Draw with a mouse or your finger on a touch screen.',
    tags: ['React', 'Canvas API', 'Pointer events'],
    repo: 'https://github.com/kylertlove/sketchpad--',
  },
  {
    slug: 'drones',
    title: 'Drones',
    description:
      'An arcade-style flying shooter built with TypeScript and HTML5 Canvas. Still a work in progress.',
    tags: ['TypeScript', 'HTML5 Canvas', 'RequireJS'],
    repo: 'https://github.com/kylertlove/Drones',
    liveUrl: 'https://kylertlove.github.io/Drones/',
  },
  {
    slug: 'ng-statistics',
    title: 'ng-statistics',
    description:
      'An exportable Angular library of statistics helpers: descriptive stats, percentiles, correlation, linear regression, and z-scores.',
    tags: ['Angular', 'TypeScript', 'npm library'],
    repo: 'https://github.com/kylertlove/ng-statistics',
    liveUrl: 'https://kylertlove.github.io/ng-statistics/',
    preview: '/projects/ng-statistics-normalcdf.png',
  },
]
