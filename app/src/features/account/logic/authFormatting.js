const LOG_IN_ERROR_MESSAGES = {
    'auth/invalid-credential': 'Wrong email or password',
    'auth/invalid-email': 'That does not look like an email address',
    'auth/user-disabled': 'This account has been disabled',
    'auth/too-many-requests': 'Too many attempts. Wait a moment and try again',
    'auth/network-request-failed': 'No connection. Check your internet and try again',
};

const CREATE_ACCOUNT_ERROR_MESSAGES = {
    'auth/email-already-in-use': 'There is already an account with this email. Log in instead',
    'auth/invalid-email': 'That does not look like an email address',
    'auth/weak-password': 'The password needs at least 6 characters',
    'auth/network-request-failed': 'No connection. Check your internet and try again',
};

export function getLogInErrorMessage(error) {
    return (
        LOG_IN_ERROR_MESSAGES[error.code] ?? `Could not log in (${error.code ?? error.message}). Try again`
    );
}

export function getCreateAccountErrorMessage(error) {
    return (
        CREATE_ACCOUNT_ERROR_MESSAGES[error.code] ??
        `Could not create the account (${error.code ?? error.message}). Try again`
    );
}
