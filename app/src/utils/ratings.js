export function calculateAverage(numbers) {
    if (numbers.length === 0) {
        return null;
    }
    return numbers.reduce((sum, number) => sum + number, 0) / numbers.length;
}

export function summarizeRatings(ratings) {
    return {average: calculateAverage(ratings.map((rating) => rating.rating)), count: ratings.length};
}

export function summarizeRatingsByQuiz(ratings) {
    const quizIds = [...new Set(ratings.map((rating) => rating.quizId))];
    return Object.fromEntries(
        quizIds.map((quizId) => [quizId, summarizeRatings(getRatingsForQuiz(ratings, quizId))]),
    );
}

export function getRatingsForQuiz(ratings, quizId) {
    return ratings
        .filter((rating) => rating.quizId === quizId)
        .sort((first, second) => second.date - first.date);
}

export function getReviews(ratings) {
    return ratings.filter((rating) => rating.review !== null);
}
