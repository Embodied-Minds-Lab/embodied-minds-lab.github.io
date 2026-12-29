# Embodied Minds Lab Website

Official website for the Embodied Minds Lab at Harvard University, led by Professor Yilun Du.

## 🚀 Quick Start

### Development

```sh
npm install
npm run dev     # Starts local development server at http://localhost:4321
```

### Building

```sh
npm run build   # Builds static site to dist/
```

## 📁 Project Structure

```
├── src/
│   ├── content/
│   │   ├── preface/        # Homepage content
│   │   ├── publications/   # Lab publications
│   │   └── information/    # About, join page content
│   ├── data/
│   │   └── people.ts       # Lab members data
│   ├── pages/
│   │   └── [...locale]/
│   │       ├── index.astro          # Homepage
│   │       ├── people/index.astro   # People page
│   │       └── publications/        # Publications page
│   └── layouts/
├── public/
│   └── people/             # Profile images
├── astro.config.ts         # Astro configuration
└── site.config.json        # Site metadata
```

## 🔧 Configuration

### Site Settings

Edit `site.config.json` to update:
- Site title and description
- Social media links
- Navigation menu

### Astro Configuration

Edit `astro.config.ts` for:
- Base URL and deployment settings
- Build configuration

### Environment Variables

Create a `.env` file for environment-specific settings.

## 👥 Managing People

Edit `src/data/people.ts` to add, remove, or update lab members:

```typescript
{
  name: "Person Name",
  position: "PhD Student",
  image: "/people/person.jpg",
  bio: "Short bio...",
  research: "Research interests...",
  links: {
    website: "https://...",
    email: "email@example.com",
    scholar: "https://scholar.google.com/...",
    github: "https://github.com/..."
  }
}
```

Profile images go in `public/people/`. For the homepage, add a small square WebP to `public/people/thumbs/` named after the person's anchor on the People page. The grid falls back to the original profile photo.

## 📝 Managing Publications

Use one Markdown file per paper in `src/content/publications/en/`. Keep existing filenames stable because they determine the public URLs. See `pub_187.md` for a featured paper.

- Include `title`, `authors`, `venue`, `year`, and the public `paper` URL. Add `website`, `code`, `blog`, and `post` where available.
- Set `lab: true` and `draft: false` for publicly attributed lab work approved for the list and feed. Older non-draft records retain their standalone pages. Keep confidential submissions out of this public repository.
- Use `venue: "arXiv"` for preprints and `kind: "other"` for journals, tutorials, and reports. Other venues default to conferences.
- To feature a paper, add a unique positive `selected` rank and a short `question`. The Highlighted Research section uses the homepage order and a thin crimson border. The remaining papers appear under Publications. Optional `featuredTitle` and `featuredPdf` change the homepage presentation only.
- To change the two lead papers or the order within a year and venue, edit `src/data/publicationOrder.ts`. Use the Markdown filename without its extension. New papers appear automatically in their venue, with unranked papers sorted by descending arXiv ID and then title.
- For a static figure, set `image` to its local path (for example `/publications/pub_188.webp`) and provide `imageAlt`. The grid automatically builds a lightweight WebP thumbnail and opens the full figure on click.
- For a video, animation or custom preview, put the media in `public/research/`. Add its exact paper URL to `src/data/researchMedia.json` with `type` (video, animation, or figure), `src`, `width`, and `height`. Include a static `poster` for motion and descriptive `alt` text for figures or animations. Both pages reuse those files.
- To use a video in place of an existing figure, add it to `src/data/gridVideos.json` with the same fields and a `source` for attribution. The video takes precedence on both pages. Visitors can enlarge previews directly.

Authors can submit new publications by pull request.

- Create a personal fork of the repo
- Update the remote to track the original repo as upstream (`git remote add upstream git@github.com:Embodied-Minds-Lab/embodied-minds-lab.github.io`)
- Create a new branch `git checkout -b new_pub`
- Create the publication record and add optional preview media.
- Run `npm run check` and `npm run build`, then review the homepage and Publications.
- Publish the PR and notify an administrator

## 🚀 Deployment

The site is automatically deployed to GitHub Pages via GitHub Actions when changes are pushed to the `main` branch.

### Manual Deployment

1. Build the site: `npm run build`
2. Deploy the `dist/` directory to your hosting platform

## 📦 Tech Stack

- **Framework**: [Astro](https://astro.build/)
- **Styling**: [UnoCSS](https://unocss.dev/)
- **Markdown**: Content collections with frontmatter
- **Deployment**: GitHub Pages via GitHub Actions

## 📄 License

Built with the [ThoughtLite](https://github.com/tuyuritio/astro-theme-thought-lite) Astro theme.
