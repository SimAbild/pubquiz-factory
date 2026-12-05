import {MAX_RATING} from '@/features/quizzes/logic/quizConstants';
import {formatCount} from '@/features/quizzes/logic/quizFormatting';
import {NO_VALUE} from '@/shared/logic/themeConstants';

export function calculateAverage(numbers) {
    if (numbers.length === 0) {
        return null;
    }
    return numbers.reduce((sum, number) => sum + number, 0) / numbers.length;
}

export function isWrittenBy(rating, userId) {
    return rating.userId === userId;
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

export function getRatingsForQuizNewestFirst(ratings, quizId) {
    return ratings
        .filter((rating) => rating.quizId === quizId)
        .sort((first, second) => second.date - first.date);
}

export function getRatingsWithReview(ratings) {
    return ratings.filter((rating) => rating.review !== null);
}

export function formatAverageRating(average) {
    return average === null ? NO_VALUE : average.toFixed(1);
}

export function formatRatingOutOfMax(rating) {
    return `${rating} / ${MAX_RATING} ★`;
}

export function formatRatingCount(count) {
    return formatCount(count, 'rating', 'ratings');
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
