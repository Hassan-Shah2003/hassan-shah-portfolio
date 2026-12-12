# Hassan Shah — Developer Portfolio

Responsive dark portfolio built with React, Vite, Tailwind CSS v4, Framer Motion and Lucide icons.

## Run

```bash
npm install
npm run dev        # development
npm run build      # production build
npm run preview    # preview the build
```

## Structure

```
src/
  components/   Header, Hero, About, Skills, Backend, Projects, Contact, Footer, ProjectVisual
  data/         site.js (contact + nav), projects.js (projects + skills), backend.js (backend work cards)
  lib/          motion.js (shared animation variants)
public/         hassan-shah.jpg, favicon.svg
```

## Updating content

- Contact details and social links: `src/data/site.js`
- Projects, links and skills: `src/data/projects.js`
- Resume: replace `public/Hassan-Shah-Resume.pdf` (keep the same file name)
- Photo: replace `public/hassan-shah.jpg` (4:5 portrait works best)
