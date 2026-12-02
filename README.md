# CSE 134B Homework 6

## Web Component
My portfolio contains a custom Web Component that displays
personal facts and retrieves random trivia from a live API.
It supports light and dark themes and remembers the user's
compact view preference using localStorage.

## Design Note
A visitor may want to learn an interesting random fact.
When they click the Get Random Trivia button, an API request
is sent using fetch(). While waiting, a loading message is
displayed and the button is disabled.

If the request succeeds, the returned data is validated
and the DOM is updated using textContent. If the request
fails, an error message is displayed. In either case,
the button is re-enabled so the visitor can try again.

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
    ├── js/               scripts, including the <about-me-facts> Web Component
    └── sources/          images and resume PDF (copied as-is)
```

Pages: Home, Experience, Projects, Hackathons, Resume,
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
