import {findBestSuggestion} from '@/features/logbook/logic/suggestionRules';

export async function fetchSuggestion({logs, quizzes, skippedQuizIds}) {
    return findBestSuggestion({logs, quizzes, skippedQuizIds});
}
