import {WINNING_PLACEMENT} from '@/constants/logbook';
import {calculateAverage} from '@/features/quizzes/logic/ratingRules';

export function calculateLogbookStats(entries) {
    return {
        quizCount: entries.length,
        winCount: entries.filter((entry) => entry.placement === WINNING_PLACEMENT).length,
        averageRating: calculateAverage(entries.map((entry) => entry.rating)),
    };
}
