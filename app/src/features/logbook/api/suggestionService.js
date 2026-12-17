import {buildQuizFeatures} from '@/features/logbook/logic/suggestionFeatures';
import {
    findBestSuggestion,
    getUntriedQuizzes,
    pickBestMatch,
} from '@/features/logbook/logic/suggestionMatching';

export const SUGGESTION_API_BASE_URL = 'https://pubquiz-ml-950421909993.europe-west1.run.app';
const PREDICT_URL = `${SUGGESTION_API_BASE_URL}/predict`;
const REQUEST_TIMEOUT_MS = 8000;
const PERCENT = 100;

export async function fetchSuggestion({logs, quizzes, skippedQuizIds, ratingSummaries}) {
    try {
        return await findBestSuggestionWithModel({logs, quizzes, skippedQuizIds, ratingSummaries});
    } catch (modelError) {
        console.warn('Model unavailable, using the simple rule instead', modelError);
        return findBestSuggestion({logs, quizzes, skippedQuizIds});
    }
}

async function findBestSuggestionWithModel({logs, quizzes, skippedQuizIds, ratingSummaries}) {
    const candidates = getUntriedQuizzes(logs, quizzes, skippedQuizIds);
    if (candidates.length === 0) {
        return null;
    }
    const matches = await Promise.all(
        candidates.map(async (quiz) => {
            const probability = await fetchLikeProbability(
                buildQuizFeatures({quiz, logs, quizzes, ratingSummaries}),
            );
            return {quiz, matchPercent: Math.round(probability * PERCENT)};
        }),
    );
    return pickBestMatch(matches);
}

async function fetchLikeProbability(features) {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
    try {
        const response = await fetch(PREDICT_URL, {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify(features),
            signal: controller.signal,
        });
        if (!response.ok) {
            throw new Error(`Suggestion API answered ${response.status}`);
        }
        return (await response.json()).probability;
    } finally {
        clearTimeout(timeoutId);
    }
}
