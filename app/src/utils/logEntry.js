import {MAX_PLACEMENT, SAVE_ERROR_MESSAGES} from '../constants/logbook';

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
        return `Placement must be a number from 1 to ${MAX_PLACEMENT}`;
    }
    return null;
}

export function getSaveErrorMessage(error) {
    return SAVE_ERROR_MESSAGES[error.code] ?? `Could not save the quiz (${error.code ?? error.message}). Try again.`;
}

function isValidPlacement(placement) {
    return Number.isInteger(placement) && placement >= 1 && placement <= MAX_PLACEMENT;
}
