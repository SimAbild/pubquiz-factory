import {findBestMatch} from '@/features/logbook/logic/suggestionRules';

export async function fetchSuggestion({logs, quizzes, skippedQuizIds}) {
    return findBestMatch({logs, quizzes, skippedQuizIds});
}
