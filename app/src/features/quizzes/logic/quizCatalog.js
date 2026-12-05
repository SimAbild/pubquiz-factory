import quizzesJson from '../../../../data/quizzes.json';

export function getAllQuizzes() {
    return quizzesJson;
}

export function getQuizById(quizzes, id) {
    return quizzes.find((quiz) => quiz.id === id);
}

export function sortQuizzesByName(quizzes) {
    return [...quizzes].sort((first, second) => first.name.localeCompare(second.name));
}

export function filterQuizzesByTag(quizzes, tagName) {
    return tagName === null ? quizzes : quizzes.filter((quiz) => quiz.tags.includes(tagName));
}

export function getQuizzesWithLocation(quizzes) {
    return quizzes.filter(hasLocation);
}

export function getQuizTitle(quiz) {
    return quiz.venue ?? quiz.name;
}

export function getStreetAddress(quiz) {
    return quiz.address ? quiz.address.split(',')[0] : null;
}

export function getDirectionsDestination(quiz) {
    if (hasLocation(quiz)) {
        return `${quiz.latitude},${quiz.longitude}`;
    }
    return quiz.address ?? `${getQuizTitle(quiz)}, København`;
}

function hasLocation(quiz) {
    return quiz.latitude !== null && quiz.longitude !== null;
}
