const DELETE_ERROR_MESSAGES = {
    'permission-denied': 'You are not allowed to delete this. Try logging out and in again.',
    unavailable: 'No connection. Check your internet and try again.',
    'storage/unauthorized': 'You are not allowed to delete the photos. Try logging out and in again.',
};

export function getDeleteErrorMessage(error) {
    return (
        DELETE_ERROR_MESSAGES[error.code] ?? `Could not delete (${error.code ?? error.message}). Try again.`
    );
}
