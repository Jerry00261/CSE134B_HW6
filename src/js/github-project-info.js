class GithubProjectInfo extends HTMLElement {

    static get observedAttributes() {
        return ['compact'];
    }

    attributeChangedCallback() {
        for(const row of this.querySelectorAll('[data-extra]')) {
            row.hidden = this.hasAttribute('compact');
        }
    }

    connectedCallback() {
        const loadButton = this.querySelector('.gpi-load');
        const status = this.querySelector('.gpi-status');
        const details = this.querySelector('.gpi-details');
        const language = this.querySelector('[data-field="language"]');
        const pushed = this.querySelector('[data-field="pushed"]');
        const branch = this.querySelector('[data-field="branch"]');
        const created = this.querySelector('[data-field="created"]');
        const repo = this.getAttribute('repo');

        this.querySelector('.gpi-controls').hidden = false;
        status.hidden = false;

        async function loadRepository() {
            status.textContent = 'Loading repository information...';
            loadButton.disabled = true;

            try {
                const response = await fetch(`https://api.github.com/repos/${repo}`);
                if(!response.ok) {
                    throw new Error('Unable to retrieve repository information.');
                }

                const data = await response.json();
                if(!data || (typeof data.language !== 'string' && data.language !== null)
                    || typeof data.default_branch !== 'string' || data.default_branch.trim() === ''
                    || typeof data.pushed_at !== 'string' || typeof data.created_at !== 'string') {
                    throw new Error('Invalid repository data.');
                }

                const pushDate = new Date(data.pushed_at);
                const createdDate = new Date(data.created_at);
                if(isNaN(pushDate.getTime()) || isNaN(createdDate.getTime())) {
                    throw new Error('Invalid repository dates.');
                }

                language.textContent = data.language || 'Not specified';
                pushed.textContent = pushDate
                    .toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
                branch.textContent = data.default_branch;
                created.textContent = createdDate
                    .toLocaleDateString('en-US', { year: 'numeric', month: 'long' });

                details.hidden = false;
                status.textContent = 'Repository information loaded.';
                loadButton.textContent = 'Load repository information';
            }
            catch (error) {
                status.textContent = 'Unable to load repository information. Please try again.';
                loadButton.textContent = 'Try again';
            }
            finally {
                loadButton.disabled = false;
            }
        }

        loadButton.addEventListener('click', loadRepository);
        loadRepository();
    }
}

customElements.define('github-project-info', GithubProjectInfo);

const compactButton = document.querySelector('.gpi-compact');
const component = document.querySelector('github-project-info');

try {
    const savedPreference = localStorage.getItem('github-project-info-compact');

    if(savedPreference === 'true') {
        component.setAttribute('compact', '');
    }
    else if(savedPreference === 'false') {
        component.removeAttribute('compact');
    }
}
catch (error) {
    console.warn('Unable to retrieve saved preferences.');
}

compactButton.hidden = false;
compactButton.setAttribute('aria-pressed', component.hasAttribute('compact'));

compactButton.addEventListener('click', () => {
    component.toggleAttribute('compact');
    compactButton.setAttribute('aria-pressed', component.hasAttribute('compact'));
    try {
        localStorage.setItem('github-project-info-compact', component.hasAttribute('compact'));
    }
    catch (error) {
        console.warn('Unable to save preference.');
    }
});
