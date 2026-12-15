import {WINNING_PLACEMENT} from '@/features/logbook/logic/logbookConstants';

const TOP_FIVE_PLACEMENT = 5;

export function calculateLogbookStats(logs) {
    return {
        quizCount: logs.length,
        winCount: logs.filter((log) => log.placement === WINNING_PLACEMENT).length,
        topFiveCount: getTopFiveLogs(logs).length,
    };
}

export function getTopFiveLogs(logs) {
    return logs
        .filter((log) => log.placement !== null && log.placement <= TOP_FIVE_PLACEMENT)
        .sort((first, second) => first.placement - second.placement || second.date - first.date);
}
