# CSE 134B Homework 6

## Web Component
My portfolio contains a `<github-project-info>` Web Component that displays
repository information from the GitHub API on project detail pages.
It supports light and dark themes and remembers the user's
compact view preference using localStorage.

## Design Note
A visitor can view a project's primary language, last code push,
default branch, and repository creation date. On page load or
when they click Load repository information, an API request
is sent using fetch(). While waiting, a loading message is
displayed and the button is disabled.

If the request succeeds, the returned data is validated
and the DOM is updated using textContent. If the request
fails, an error message is displayed. In either case,
the button is re-enabled so the visitor can try again.

A compact toggle outside the component changes its observed `compact`
attribute and saves the preference using localStorage. Both themes are
supported. Without JavaScript, the GitHub repository link still works
and the interactive controls remain hidden.

## Static Site Generator
The whole portfolio is built with [Eleventy](https://www.11ty.dev/).
The Eleventy configuration and `package.json` live at the
repository root, and one build produces the complete site in `_site/`.

```
.
├── eleventy.config.js    Eleventy configuration (input: src, output: _site)
├── package.json          npm scripts and dependencies
├── package-lock.json     locked dependency versions
└── src/
    ├── _includes/
    │   └── footer.njk    shared footer + contact form used on every page
    ├── *.njk             one Nunjucks template per page
    ├── css/              stylesheet (copied as-is)
    ├── js/               scripts, including the <github-project-info> Web Component
    └── sources/          images and resume PDF (copied as-is)
```

Pages: Home, Experience, Projects, Resume,
Hobbies, Top 3 Artists, and Top 3 Fast Food.

## Build and preview from a fresh checkout
Requires Node.js 18 or newer.

```sh
git clone https://github.com/Jerry00261/CSE134B_HW6.git
cd CSE134B_HW6
npm ci            # install the exact versions from package-lock.json
npm run build     # generate the site into _site/
npm start         # build, watch, and preview at http://localhost:8080/
```

`_site/` and `node_modules/` are build outputs and are not committed.
