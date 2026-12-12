const explorerForm = document.querySelector('#explorer-form');
const technology = document.querySelector('#technology');
const filterView = document.querySelector('#filter-view');
const resultsView = document.querySelector('#results-view');
const projectResults = document.querySelector('#project-results');
const backButton = document.querySelector('#back-button');
const status = document.querySelector('#explorer-status');

function showResults(selected) {
    const cards = projectResults.querySelectorAll('article');

    for(const card of cards) {
        const techList = card.dataset.tech.toLowerCase().split(',').map((tech) => tech.trim());

        if(selected === 'all' || techList.includes(selected)) {
            card.hidden = false;
        }
        else {
            card.hidden = true;
        }
    }

    filterView.hidden = true;
    resultsView.hidden = false;
}

explorerForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const selected = technology.value;
    status.textContent = 'Loading projects...';

    try {
        const response = await fetch('https://api.oq-134b.site/validate-inputs', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                inputs: {
                    technology: selected
                }
            })
        });

        if(!response.ok) {
            throw new Error('Unable to validate inputs.');
        }

        const data = await response.json();
        status.textContent = `Searching for ${data.inputs.technology} projects.`;
        showResults(data.inputs.technology);
    }
    catch (error) {
        status.textContent = 'Unable to load projects. Please try again.';
    }
});
