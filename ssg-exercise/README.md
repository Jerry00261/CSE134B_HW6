# Eleventy Exercise
This exercise generates every page of my portfolio
(Home, Experience, Projects, Hackathons, Resume, Hobbies,
Top 3 Artists, and Top 3 Fast Food) using Eleventy and Nunjucks.
Every page uses a shared footer located in
src/_includes/footer.njk, which contains the contact form
with JavaScript validation (form.js).

The CSS, JavaScript, and images are copied from the main
site's css/, js/, and sources/ folders at build time, so
both versions of the site always use the same assets.

## Install dependencies
npm install

## Build
npx @11ty/eleventy

## Preview locally
npx @11ty/eleventy --serve

- Home: http://localhost:8080/
- Experience: http://localhost:8080/experience.html

Updating the shared footer and rebuilding updates
the footer on every page.
