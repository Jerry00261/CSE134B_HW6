# CSE 134B Homework 6

## Build and Preview Instructions
Tested with Node.js v26.10.0. Eleventy builds the site into `_site/`.

```sh
git clone https://github.com/Jerry00261/CSE134B_HW6.git
cd CSE134B_HW6
npm ci            # install the exact versions from package-lock.json
npm run build     # generate the site into _site/
npm start         # Preview at http://localhost:8080/
```

## Rebuild Checks

### Part 1 — Shared Layout
Changed the Projects label in `src/_includes/nav.njk` and rebuilt. The changed
label appeared in all 11 generated pages.
Deployed pages: [Home](https://134b-hw6.netlify.app/),
[Projects](https://134b-hw6.netlify.app/projects.html), and
[Experience](https://134b-hw6.netlify.app/experience.html).

### Part 2 — Structured Collection
Started with two projects, then added EARFQUAKE to `src/_data/projects.json`
and rebuilt without changing templates. Its title, summary, and link appeared
on `projects.html`, and `earfquake.html` was generated with its description and
a link back to the index.
Deployed: https://134b-hw6.netlify.app/projects.html and
https://134b-hw6.netlify.app/earfquake.html

## Portfolio Walkthrough
Deployed site: https://134b-hw6.netlify.app/ (browser tests below were run on
the deployed site in Chromium).

### 1. Visitor Task and Design Decisions
My site is for recruiters. From `index.html`, a visitor opens `projects.html`,
then `triton-lost-and-found.html` to read about the project and see its GitHub
language and activity. The component is placed below the project description
so recruiters can first understand the project and then evaluate its technical
details and recent development activity. The visitor can open the GitHub source
link or click **Load repository information** to fetch the details. Once the
details are loaded, they can toggle compact view. Shared layout is in
`src/_includes/nav.njk` and `src/_includes/footer.njk`; project data is in
`src/_data/projects.json`; the
detail template is `src/project-detail.njk`; the component is
`src/js/github-project-info.js`. Eleventy generates static detail pages at
build time; the browser fills in the repository details only on request.

### 2. Testing and Failure Recovery
On https://134b-hw6.netlify.app/triton-lost-and-found.html, success showed Java, the push date,
default branch, and creation date. Blocking the GitHub request showed “Unable
to load repository information. Please try again.” and **Try again**;
unblocking it and retrying loaded the data. With JavaScript blockd, the
project text, navigation, and GitHub link remained, while component details
and controls stayed hidden. `src/js/github-project-info.js` handles errors and
retry; `src/project-detail.njk` contains the hidden fallback markup and GitHub
link.

### 3. Technical Explanation — C. Progressive Enhancement
Progressive enhancement starts with useful core content and adds features with
JavaScript; graceful degradation starts with a fully featured experience and
provides a fallback when features fail. My site uses progressive enhancement:
the project description, navigation, and GitHub link are in the generated HTML,
while JavaScript adds live repository details and controls. On the deployed
page, I blocked JavaScript in Chromium and confirmed the project text,
navigation, and GitHub link remained available.

### 4. Changed Requirement — A. The API Is Frequently Unavailable
To keep the page useful during an outage, I would save successful repository
data and its save time in `localStorage` using a key per repository in
`src/js/github-project-info.js`. If a request fails, show valid cached data
with its timestamp; otherwise keep the current error message. This would allow
returning visitors to access repository information even when the API is
unavailable, at the cost of additional caching logic. Data can be
stale, and first-time visitors have no cache. I would test a successful load
followed by a blocked request, then test with no cache and confirm an online
retry shows current data.

### 5. Evaluate an AI Code Review
The AI identified the use of `try/catch/finally` as a strength and recommended
moving the response and date validation into a separate
`parseRepositoryData()` function. In `src/js/github-project-info.js`, these
validation checks are currently performed inside `loadRepository()` after
calling `response.json()`. Separating this logic could improve readability and
make validation easier to test independently.

I would reject this recommendation for now because the validation logic is
only used within this function and is still easy to understand. Creating
another function would introduce additional abstraction without providing a
significant benefit at the current size of the component. Before making this
change, I would test valid responses, missing fields, invalid dates, failed
requests, and successful retries to ensure the displayed information, status
messages, and button behavior remain unchanged.

![AI review, part 1: maintainability and suggested improvement](docs/ai-review-1.png)

![AI review, part 2: benefits, tradeoffs, and test cases](docs/ai-review-2.png)

## Extra Credit: Project Explorer SPA
Deployed URL: https://134b-hw6.netlify.app/project-explorer.html

`src/project-explorer.njk` provides the filter form and results view.
The submit handler is `explorerForm.addEventListener('submit', ...)` in
`src/js/project-explorer.js`. It prevents navigation and sends:

```js
fetch('https://api.oq-134b.site/validate-inputs', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ inputs: { technology: selected } })
});
```

The handler checks `response.ok`, reads the JSON, and calls
`showResults(data.inputs.technology)` using the returned input. This filters
project cards, displays the result count or no-match message, and switches
views. A failed request shows an error and allows another submission.

`history.pushState()` and `URLSearchParams` put the technology in the URL.
`showViewFromURL()` runs on load and `popstate` to restore shared links,
refreshes, and Back/Forward navigation.

Without `preventDefault()`, the browser would submit the form and reload the
page instead of updating the results in place.
