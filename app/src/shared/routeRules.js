export const LOG_QUIZ_ROUTE = '/log-quiz';

export function getQuizRoute(quizId) {
    return `/quiz/${quizId}`;
}

export function getQuizReviewsRoute(quizId) {
    return `/quiz/${quizId}/reviews`;
}

export function getLogQuizRouteForQuiz(quizId) {
    return `${LOG_QUIZ_ROUTE}?quizId=${quizId}`;
}

export function getLogbookEntryRoute(entryId) {
    return `/logbook/${entryId}`;
}
