const hobbiesDialog = document.getElementById('hobbies-dialog');

if (hobbiesDialog && typeof hobbiesDialog.showModal === 'function') {
    hobbiesDialog.addEventListener('close', () => {
        if (!hobbiesDialog.open) {
            document.body.classList.remove('modal-open');
        }
    });

    hobbiesDialog.close();
    hobbiesDialog.showModal();
    document.body.classList.add('modal-open');
}
