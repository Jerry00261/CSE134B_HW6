const form = document.querySelector('footer form');

if (form) {
    const firstName = form.querySelector('#firstName');
    const lastName = form.querySelector('#lastName');
    const email = form.querySelector('#email');
    const message = form.querySelector('#message');
    const errorTitle = form.querySelector('h3');
    const firstNameError = form.querySelector('#firstName-error');
    const lastNameError = form.querySelector('#lastName-error');
    const emailError = form.querySelector('#email-error');
    const messageError = form.querySelector('#message-error');
    const infoArea = form.querySelector('#message-info');
    const formErrorsField = form.querySelector('input[name="form-errors"]');
    const form_errors = [];
    const warningThreshold = 50;

    function getMessage(field, label) {

        if (field.validity.valueMissing) {
            return label + ' is required. Please fill it in.';
        }

        if (field.validity.typeMismatch) {
            return label + ' must be a valid email address.';
        }

        if (field.validity.tooShort) {
            return label + ' must be at least ' + field.minLength + ' characters. You have ' + field.value.length + '.';
        }

        return '';
    }

    function checkField(field, label) {

        field.setCustomValidity('');

        const message = getMessage(field, label);

        field.setCustomValidity(message);

        return message;
    }

    function showError(field, errorBox, text) {
        errorBox.textContent = text;

        if (text === '') {
            errorBox.hidden = true;
            field.removeAttribute('aria-invalid');
        }

        else {
            errorBox.hidden = false;
            field.setAttribute('aria-invalid', 'true');
        }

        if (firstNameError.textContent === '' && lastNameError.textContent === '' &&
            emailError.textContent === '' && messageError.textContent === '') {
            errorTitle.hidden = true;
        }

        else {
            errorTitle.hidden = false;
        }
    }

    function updateCount() {
        const remaining = message.maxLength - message.value.length;

        if (remaining === 0) {
            infoArea.textContent = 'You have reached the ' + message.maxLength + ' characters limit.';
            infoArea.dataset.limit = 'at';
        }

        else if (remaining <= warningThreshold) {
            infoArea.textContent = 'Warning: only ' + remaining + ' characters remaining.';
            infoArea.dataset.limit = 'near';
        }

        else {
            infoArea.textContent = remaining + ' characters remaining for your message.';
            infoArea.dataset.limit = '';
        }
    }

    checkField(firstName, 'First name');
    checkField(lastName, 'Last name');
    checkField(email, 'Email');
    checkField(message, 'Purpose for contact');

    firstName.addEventListener('input', function () {
        const text = checkField(firstName, 'First name');
        if (firstNameError.textContent !== '') {
            showError(firstName, firstNameError, text);
        }
    });

    firstName.addEventListener('change', function () {
        const text = checkField(firstName, 'First name');
        showError(firstName, firstNameError, text);
    });

    firstName.addEventListener('invalid', function () {
        showError(firstName, firstNameError, firstName.validationMessage);
        form_errors.push({field: 'firstName', error: firstName.validationMessage});
    });

    lastName.addEventListener('input', function () {
        const text = checkField(lastName, 'Last name');
        if (lastNameError.textContent !== '') {
            showError(lastName, lastNameError, text);
        }
    });

    lastName.addEventListener('change', function () {
        const text = checkField(lastName, 'Last name');
        showError(lastName, lastNameError, text);
    });

    lastName.addEventListener('invalid', function () {
        showError(lastName, lastNameError, lastName.validationMessage);
        form_errors.push({field: 'lastName', error: lastName.validationMessage});
    });

    email.addEventListener('input', function () {
        const text = checkField(email, 'Email');
        if (emailError.textContent !== '') {
            showError(email, emailError, text);
        }
    });

    email.addEventListener('change', function () {
        const text = checkField(email, 'Email');
        showError(email, emailError, text);
    });

    email.addEventListener('invalid', function () {
        showError(email, emailError, email.validationMessage);
        form_errors.push({field: 'email', error: email.validationMessage});
    });

    message.addEventListener('input', function () {
        const text = checkField(message, 'Purpose for contact');
        if (messageError.textContent !== '') {
            showError(message, messageError, text);
        }
        updateCount();
    });

    message.addEventListener('change', function () {
        const text = checkField(message, 'Purpose for contact');
        showError(message, messageError, text);
    });

    message.addEventListener('invalid', function () {
        showError(message, messageError, message.validationMessage);
        form_errors.push({field: 'message', error: message.validationMessage});
    });

    infoArea.hidden = false;
    updateCount();

    form.addEventListener('submit', function () {
        formErrorsField.value = JSON.stringify(form_errors);
    });
}
