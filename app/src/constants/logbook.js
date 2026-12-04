export const RATING_VALUES = [1, 2, 3, 4, 5];
export const MIN_RATING = 1;
export const MAX_RATING = 5;
export const WINNING_PLACEMENT = 1;
export const MIN_PLACEMENT = 1;
export const MAX_PLACEMENT = 200;
export const MAX_PLACEMENT_LENGTH = 3;
export const MAX_QUIZ_NAME_LENGTH = 100;
export const MAX_TEAM_NAME_LENGTH = 60;
export const MAX_REVIEW_LENGTH = 1000;
export const MIN_ENTRIES_FOR_SUGGESTION = 3;
export const RECENT_QUIZ_DATES_SHOWN = 8;

export const SAVE_ERROR_MESSAGES = {
    'permission-denied': 'The logbook refused the entry (permission-denied). Try logging out and in again.',
    'unavailable': 'No connection to the logbook. Check your internet and try again.',
};

export const PHOTO_SOURCES = {camera: 'camera', library: 'library'};

export const CAMERA_PERMISSION_DENIED = 'camera-permission-denied';

export const PHOTO_ERROR_MESSAGES = {
    [CAMERA_PERMISSION_DENIED]: 'Allow camera access in Settings to take photos.',
};

export const AUTH_ERROR_MESSAGES = {
    logIn: 'Wrong email or password',
    createAccount: 'Could not create account. Check the email and make sure the password has at least 6 characters',
};

export const DELETE_LOG_CONFIRMATION = {
    title: 'Delete this log?',
    message: 'The log, its rating, review and photos are deleted. This cannot be undone.',
};

export const DELETE_REVIEW_CONFIRMATION = {
    title: 'Delete your review?',
    message: 'Your review belongs to a log in your logbook. The whole log, its rating and photos are deleted. This cannot be undone.',
};

export const DELETE_ERROR_MESSAGE = 'Could not delete. Try again.';

export const LOGGABLE_FIELDS = ['Quiz name or "Name your own"', 'Date', 'Placement', 'Team name', 'Rating 1–5'];

export const SUGGESTION_STATUS = {
    closed: 'closed',
    notEnoughEntries: 'notEnoughEntries',
    loading: 'loading',
    found: 'found',
    noneLeft: 'noneLeft',
    error: 'error',
};
