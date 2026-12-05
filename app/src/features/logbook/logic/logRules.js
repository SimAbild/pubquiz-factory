import {CAMERA_PERMISSION_DENIED, NAME_YOUR_OWN_LABEL} from '@/features/logbook/logic/logbookConstants';
import {calculateAverage} from '@/features/quizzes/logic/ratingRules';
import {TAG_COLORS} from '@/shared/logic/tagColorRules';
import {formatQuizLabel} from '@/utils/format';

const WINNING_PLACEMENT = 1;
const MIN_PLACEMENT = 1;
const MAX_PLACEMENT = 200;

const SAVE_ERROR_MESSAGES = {
    'permission-denied': 'The logbook refused the entry (permission-denied). Try logging out and in again.',
    'unavailable': 'No connection to the logbook. Check your internet and try again.',
};

const PHOTO_ERROR_MESSAGES = {
    [CAMERA_PERMISSION_DENIED]: 'Allow camera access in Settings to take photos.',
};

export function createLogEntry({quiz, ownQuizName, date, placement, teamName, rating, review}) {
    return {
        quizId: quiz ? quiz.id : null,
        quizName: quiz ? quiz.name : ownQuizName.trim(),
        date: date,
        placement: placement === '' ? null : Number(placement),
        teamName: teamName.trim(),
        rating: rating,
        review: review.trim() === '' ? null : review.trim(),
    };
}

export function validateLogEntry(entry) {
    if (entry.quizName === '') {
        return 'Choose a quiz or write its name';
    }
    if (entry.teamName === '') {
        return 'Write your team name';
    }
    if (entry.rating === null) {
        return 'Give the quiz a rating';
    }
    if (entry.placement !== null && !isValidPlacement(entry.placement)) {
        return `Placement must be a number from ${MIN_PLACEMENT} to ${MAX_PLACEMENT}`;
    }
    return null;
}

export function getSaveErrorMessage(error) {
    return SAVE_ERROR_MESSAGES[error.code] ?? `Could not save the quiz (${error.code ?? error.message}). Try again.`;
}

export function getPhotoErrorMessage(error) {
    return PHOTO_ERROR_MESSAGES[error.code] ?? 'Could not add the photos. Try again.';
}

export function getPlacementColors(placement) {
    return placement === WINNING_PLACEMENT ? TAG_COLORS.yellow : TAG_COLORS.neutral;
}

export function calculateLogbookStats(entries) {
    return {
        quizCount: entries.length,
        winCount: entries.filter((entry) => entry.placement === WINNING_PLACEMENT).length,
        averageRating: calculateAverage(entries.map((entry) => entry.rating)),
    };
}

export function formatQuizDropdownText(selectedQuiz, isNamingOwnQuiz) {
    if (isNamingOwnQuiz) {
        return NAME_YOUR_OWN_LABEL;
    }
    if (selectedQuiz) {
        return formatQuizLabel(selectedQuiz);
    }
    return 'Choose a quiz';
}

function isValidPlacement(placement) {
    return Number.isInteger(placement) && placement >= MIN_PLACEMENT && placement <= MAX_PLACEMENT;
}
