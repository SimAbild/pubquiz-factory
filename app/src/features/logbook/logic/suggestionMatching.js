import {MIN_LOGS_FOR_SUGGESTION} from '@/features/logbook/logic/logbookConstants';
import {MAX_RATING, MIN_RATING} from '@/features/quizzes/logic/ratingConstants';
import {getQuizById} from '@/features/quizzes/logic/quizCatalog';
import {calculateAverage} from '@/features/quizzes/logic/ratingStatistics';

const NEUTRAL_PREFERENCE = 0.5;
const PERCENT = 100;

export function hasEnoughLogsForSuggestion(logs) {
    return logs.length >= MIN_LOGS_FOR_SUGGESTION;
}

export function findBestSuggestion({logs, quizzes, skippedQuizIds}) {
    const candidates = getUntriedQuizzes(logs, quizzes, skippedQuizIds);
    if (candidates.length === 0) {
        return null;
    }
    const tagPreferences = calculateTagPreferences(logs, quizzes);
    return pickBestMatch(
        candidates.map((quiz) => ({
            quiz,
            matchPercent: Math.round(calculateMatchScore(quiz, tagPreferences) * PERCENT),
        })),
    );
}

export function pickBestMatch(matches) {
    return matches.reduce((best, current) => (current.matchPercent > best.matchPercent ? current : best));
}

export function getUntriedQuizzes(logs, quizzes, skippedQuizIds) {
    const loggedQuizIds = logs.map((log) => log.quizId);
    return quizzes.filter((quiz) => !loggedQuizIds.includes(quiz.id) && !skippedQuizIds.includes(quiz.id));
}

function calculateTagPreferences(logs, quizzes) {
    const ratingsByTag = {};
    for (const log of logs) {
        const quiz = getQuizById(quizzes, log.quizId);
        const tags = quiz ? quiz.tags : [];
        for (const tag of tags) {
            ratingsByTag[tag] = [...(ratingsByTag[tag] ?? []), log.rating];
        }
    }
    return Object.fromEntries(
        Object.entries(ratingsByTag).map(([tag, ratings]) => [
            tag,
            convertAverageRatingToPreference(calculateAverage(ratings)),
        ]),
    );
}

function convertAverageRatingToPreference(averageRating) {
    return (averageRating - MIN_RATING) / (MAX_RATING - MIN_RATING);
}

function calculateMatchScore(quiz, tagPreferences) {
    if (quiz.tags.length === 0) {
        return NEUTRAL_PREFERENCE;
    }
    return calculateAverage(quiz.tags.map((tag) => tagPreferences[tag] ?? NEUTRAL_PREFERENCE));
}
