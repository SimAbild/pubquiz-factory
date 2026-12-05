import {MIN_ENTRIES_FOR_SUGGESTION} from '@/features/logbook/logic/logbookConstants';
import {MAX_RATING, MIN_RATING} from '@/features/quizzes/logic/quizConstants';
import {getQuizById} from '@/features/quizzes/logic/quizRules';
import {calculateAverage} from '@/features/quizzes/logic/ratingRules';

const NEUTRAL_PREFERENCE = 0.5;
const PERCENT = 100;

export function hasEnoughEntriesForSuggestion(entries) {
    return entries.length >= MIN_ENTRIES_FOR_SUGGESTION;
}

export function findBestMatch({entries, quizzes, skippedQuizIds}) {
    const candidates = getUntriedQuizzes(entries, quizzes, skippedQuizIds);
    if (candidates.length === 0) {
        return null;
    }
    const tagPreferences = calculateTagPreferences(entries, quizzes);
    return candidates
        .map((quiz) => ({quiz, matchPercent: Math.round(calculateMatch(quiz, tagPreferences) * PERCENT)}))
        .reduce((best, current) => (current.matchPercent > best.matchPercent ? current : best));
}

function getUntriedQuizzes(entries, quizzes, skippedQuizIds) {
    const loggedQuizIds = entries.map((entry) => entry.quizId);
    return quizzes.filter((quiz) => !loggedQuizIds.includes(quiz.id) && !skippedQuizIds.includes(quiz.id));
}

function calculateTagPreferences(entries, quizzes) {
    const ratingsByTag = {};
    for (const entry of entries) {
        const quiz = getQuizById(quizzes, entry.quizId);
        const tags = quiz ? quiz.tags : [];
        for (const tag of tags) {
            ratingsByTag[tag] = [...(ratingsByTag[tag] ?? []), entry.rating];
        }
    }
    return Object.fromEntries(
        Object.entries(ratingsByTag).map(([tag, ratings]) => [tag, toPreference(calculateAverage(ratings))]),
    );
}

function toPreference(averageRating) {
    return (averageRating - MIN_RATING) / (MAX_RATING - MIN_RATING);
}

function calculateMatch(quiz, tagPreferences) {
    if (quiz.tags.length === 0) {
        return NEUTRAL_PREFERENCE;
    }
    return calculateAverage(quiz.tags.map((tag) => tagPreferences[tag] ?? NEUTRAL_PREFERENCE));
}
