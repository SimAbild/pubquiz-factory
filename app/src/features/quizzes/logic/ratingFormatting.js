import {formatCount} from '@/features/quizzes/logic/quizFormatting';
import {MAX_RATING} from '@/features/quizzes/logic/ratingConstants';
import {NO_VALUE} from '@/shared/logic/themeConstants';

export function formatAverageRating(average) {
    return average === null ? NO_VALUE : average.toFixed(1);
}

export function formatRatingOutOfMax(rating) {
    return `${rating} / ${MAX_RATING} ★`;
}

export function formatRatingCount(count) {
    return formatCount(count, 'rating', 'ratings');
}
