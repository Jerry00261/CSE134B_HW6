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

## Extra Credit: Project Explorer SPA
Deployed URL: DEPLOYED_SITE_URL/project-explorer.html

The Project Explorer (`src/project-explorer.njk` and `src/js/project-explorer.js`)
lets a visitor filter my projects by technology. It has two views, a filter
form and a results list, and switches between them without reloading the page.
It is linked from the Projects page, and without JavaScript it shows a link
back to the regular Projects page.

**Form submit handler:** `explorerForm.addEventListener('submit', ...)` in
`src/js/project-explorer.js`.

**Request:** the handler calls `fetch()` on
`https://api.oq-134b.site/validate-inputs` with `method: 'POST'`, the header
`'Content-Type': 'application/json'`, and a body created with
`JSON.stringify({ inputs: { technology: selected } })`. It checks
`response.ok`, reads the result with `response.json()`, and shows an error
message if the request fails so the visitor can submit again.

**Updating the results view:** `showResults(selected)` shows or hides each
project card using its `data-tech` attribute, displays the number of matching
projects (or a message if none match), hides the filter view, and shows the
results view.

**URL and history:** after a successful request, `history.pushState()` adds
`?technology=...` to the URL using `URLSearchParams`. The Back to filters
button pushes the URL without the parameter. `showViewFromURL()` runs on page
load and on `popstate`, so shared links, refreshes, and the browser Back and
Forward buttons all show the correct view and keep the selected technology.

**Without `preventDefault()`:** the browser would submit the form normally,
loading `project-explorer.html?technology=...` as a full page reload. The
fetch request would be cancelled by the navigation, so the API would never
validate the input and the page would not update in place like an SPA.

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
