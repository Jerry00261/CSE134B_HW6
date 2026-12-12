const explorerForm = document.querySelector('main form');
const technology = explorerForm.querySelector('select');
const filterView = document.querySelector('main > section:first-of-type');
const resultsView = document.querySelector('main > section:last-of-type');
const resultsMessage = resultsView.querySelector('p');
const backButton = resultsView.querySelector('button');
const status = document.querySelector('main > p[role="status"]');

function showResults(selected) {
    const cards = resultsView.querySelectorAll('article');
    let count = 0;

    for(const card of cards) {
        const techList = card.dataset.tech.toLowerCase().split(',').map((tech) => tech.trim());

        if(selected === 'all' || techList.includes(selected)) {
            card.hidden = false;
            count++;
        }
        else {
            card.hidden = true;
        }
    }

    if(count === 0) {
        resultsMessage.textContent = 'No projects match your selection.';
    }
    else if(count === 1) {
        resultsMessage.textContent = '1 project found.';
    }
    else {
        resultsMessage.textContent = `${count} projects found.`;
    }

    filterView.hidden = true;
    resultsView.hidden = false;
}

function showFilters() {
    resultsView.hidden = true;
    filterView.hidden = false;
}

function showViewFromURL() {
    const params = new URLSearchParams(location.search);
    const selected = params.get('technology');
    status.textContent = '';

    if(selected) {
        technology.value = selected;
        showResults(selected);
    }
    else {
        if(history.state) {
            technology.value = history.state.technology;
        }
        showFilters();
    }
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
        const params = new URLSearchParams({ technology: data.inputs.technology });
        history.pushState({ technology: data.inputs.technology }, '', `?${params}`);

        status.textContent = '';
        showResults(data.inputs.technology);
    }
    catch (error) {
        status.textContent = 'Unable to load projects. Please try again.';
    }
});

backButton.addEventListener('click', () => {
    history.pushState({ technology: technology.value }, '', location.pathname);
    status.textContent = '';
    showFilters();
});

window.addEventListener('popstate', showViewFromURL);

showViewFromURL();
