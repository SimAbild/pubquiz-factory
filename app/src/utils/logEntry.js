import {
    MAX_PLACEMENT,
    MIN_PLACEMENT,
    PHOTO_ERROR_MESSAGES,
    SAVE_ERROR_MESSAGES,
    WINNING_PLACEMENT,
} from '@/constants/logbook';
import {TAG_COLORS} from '@/shared/logic/tagColorRules';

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

function isValidPlacement(placement) {
    return Number.isInteger(placement) && placement >= MIN_PLACEMENT && placement <= MAX_PLACEMENT;
}
