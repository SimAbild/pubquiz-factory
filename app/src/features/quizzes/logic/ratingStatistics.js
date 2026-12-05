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
    const ratingsByQuiz = groupRatingsByQuiz(ratings);
    return Object.fromEntries(
        Object.entries(ratingsByQuiz).map(([quizId, quizRatings]) => [quizId, summarizeRatings(quizRatings)]),
    );
}

function groupRatingsByQuiz(ratings) {
    const ratingsByQuiz = {};
    for (const rating of ratings) {
        if (!ratingsByQuiz[rating.quizId]) {
            ratingsByQuiz[rating.quizId] = [];
        }
        ratingsByQuiz[rating.quizId].push(rating);
    }
    return ratingsByQuiz;
}
