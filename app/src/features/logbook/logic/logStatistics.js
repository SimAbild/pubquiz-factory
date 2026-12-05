import {WINNING_PLACEMENT} from '@/features/logbook/logic/logbookConstants';
import {calculateAverage} from '@/features/quizzes/logic/ratingStatistics';

export function calculateLogbookStats(logs) {
    return {
        quizCount: logs.length,
        winCount: logs.filter((log) => log.placement === WINNING_PLACEMENT).length,
        averageRating: calculateAverage(logs.map((log) => log.rating)),
    };
}
