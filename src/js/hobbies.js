const hobbiesDialog = document.querySelector('dialog');

if (hobbiesDialog && typeof hobbiesDialog.showModal === 'function') {
    hobbiesDialog.close();
    hobbiesDialog.showModal();
}
