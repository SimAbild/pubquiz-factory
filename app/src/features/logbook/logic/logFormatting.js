import {
    CAMERA_PERMISSION_DENIED_CODE,
    NAME_YOUR_OWN_LABEL,
    WINNING_PLACEMENT,
} from '@/features/logbook/logic/logbookConstants';
import {formatQuizNameAndDays} from '@/features/quizzes/logic/quizFormatting';
import {TAG_COLORS} from '@/shared/logic/tagColors';
import {NO_VALUE} from '@/shared/logic/themeConstants';

const ORDINAL_SUFFIXES = {1: 'st', 2: 'nd', 3: 'rd'};
const TEENS_WITH_TH = [11, 12, 13];

const SAVE_ERROR_MESSAGES = {
    'permission-denied': 'The logbook refused the log (permission-denied). Try logging out and in again.',
    'unavailable': 'No connection to the logbook. Check your internet and try again.',
};

const PHOTO_ERROR_MESSAGES = {
    [CAMERA_PERMISSION_DENIED_CODE]: 'Allow camera access in Settings to take photos.',
};

export function formatPlacement(placement) {
    return placement === null ? NO_VALUE : formatOrdinal(placement);
}

export function getPlacementColors(placement) {
    return placement === WINNING_PLACEMENT ? TAG_COLORS.yellow : TAG_COLORS.neutral;
}

export function formatQuizDropdownText(selectedQuiz, isNamingOwnQuiz) {
    if (isNamingOwnQuiz) {
        return NAME_YOUR_OWN_LABEL;
    }
    if (selectedQuiz) {
        return formatQuizNameAndDays(selectedQuiz);
    }
    return 'Choose a quiz';
}

export function getSaveErrorMessage(error) {
    return SAVE_ERROR_MESSAGES[error.code] ?? `Could not save the quiz (${error.code ?? error.message}). Try again.`;
}

export function getPhotoErrorMessage(error) {
    return PHOTO_ERROR_MESSAGES[error.code] ?? 'Could not add the photos. Try again.';
}

function formatOrdinal(number) {
    const suffix = TEENS_WITH_TH.includes(number % 100) ? 'th' : ORDINAL_SUFFIXES[number % 10] ?? 'th';
    return `${number}${suffix}`;
}
