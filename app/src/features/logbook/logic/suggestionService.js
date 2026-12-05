import {findBestMatch} from '@/features/logbook/logic/suggestionRules';

export async function fetchSuggestion({entries, quizzes, skippedQuizIds}) {
    return findBestMatch({entries, quizzes, skippedQuizIds});
}
