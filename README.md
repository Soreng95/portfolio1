# Portfolio

A single page portfolio website presenting my front-end development projects from my first
year at Noroff.

Live site: https://soreng95.github.io/portfolio1/

## Description

The portfolio presents three projects, each with a thumbnail, a short description, a link to
the source code and a link to the live site. My CV and cover letter can be opened directly
from the page.

- Rainy Days — Cross Course Project
- JavaScript 1
- Semester Project 1

## Built With

- HTML
- CSS
- [TypeScript](https://www.typescriptlang.org/)

No frameworks or libraries are used. TypeScript is only used as a compiler during development
and deployment; the browser runs plain JavaScript.

## Getting Started

### Installing

1. Clone the repo:

   ```bash
   git clone https://github.com/Soreng95/portfolio1.git
   ```

2. Install the TypeScript compiler:

   ```bash
   npm install
   ```

### Running

1. Compile the TypeScript, and recompile on every change:

   ```bash
   npm run dev
   ```

2. Serve the project folder with any static server, for example the Live Server extension
   in VS Code, and open `index.html`.

To compile once without watching, run `npm run build`.

### Deployment

Every push to `main` runs a GitHub Actions workflow that compiles the TypeScript and
publishes the site to GitHub Pages. The compiled `js/` folder is not committed.

## Contact

[My GitHub profile](https://github.com/Soreng95)
