import {findBestSuggestion} from '@/features/logbook/logic/suggestionMatching';

export async function fetchSuggestion({logs, quizzes, skippedQuizIds}) {
    return findBestSuggestion({logs, quizzes, skippedQuizIds});
}
