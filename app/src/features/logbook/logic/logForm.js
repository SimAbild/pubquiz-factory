const MIN_PLACEMENT = 1;
const MAX_PLACEMENT = 200;

export function buildLogFromFormFields({quiz, ownQuizName, date, placement, teamName, rating, review}) {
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

export function getLogValidationError(log) {
    if (log.quizName === '') {
        return 'Choose a quiz or write its name';
    }
    if (log.teamName === '') {
        return 'Write your team name';
    }
    if (log.rating === null) {
        return 'Give the quiz a rating';
    }
    if (log.placement !== null && !isValidPlacement(log.placement)) {
        return `Placement must be a number from ${MIN_PLACEMENT} to ${MAX_PLACEMENT}`;
    }
    return null;
}

function isValidPlacement(placement) {
    return Number.isInteger(placement) && placement >= MIN_PLACEMENT && placement <= MAX_PLACEMENT;
}
