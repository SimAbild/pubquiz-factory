export function getRatingsForQuizNewestFirst(ratings, quizId) {
    return ratings
        .filter((rating) => rating.quizId === quizId)
        .sort((first, second) => second.date - first.date);
}

export function getRatingsWithReview(ratings) {
    return ratings.filter((rating) => rating.review !== null);
}

export function isWrittenBy(rating, userId) {
    return rating.userId === userId;
}
