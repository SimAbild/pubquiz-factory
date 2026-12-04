import {findBestMatch} from '../utils/suggestion';

export async function fetchSuggestion({entries, quizzes, skippedQuizIds}) {
    return findBestMatch({entries, quizzes, skippedQuizIds});
}
