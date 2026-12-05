import {useState} from 'react';
import {SUGGESTION_STATUS} from '@/features/logbook/logic/logbookConstants';
import {hasEnoughEntriesForSuggestion} from '@/features/logbook/logic/suggestionRules';
import {fetchSuggestion} from '@/features/logbook/logic/suggestionService';
import {getAllQuizzes} from '@/features/quizzes/logic/quizService';

export default function useSuggestion(entries) {
    const [status, setStatus] = useState(SUGGESTION_STATUS.closed);
    const [suggestion, setSuggestion] = useState(null);
    const [skippedQuizIds, setSkippedQuizIds] = useState([]);

    async function showSuggestion(quizIdsToSkip) {
        if (!hasEnoughEntriesForSuggestion(entries)) {
            setStatus(SUGGESTION_STATUS.notEnoughEntries);
            return;
        }
        setStatus(SUGGESTION_STATUS.loading);
        try {
            const bestMatch = await fetchSuggestion({entries, quizzes: getAllQuizzes(), skippedQuizIds: quizIdsToSkip});
            setSuggestion(bestMatch);
            setStatus(bestMatch ? SUGGESTION_STATUS.found : SUGGESTION_STATUS.noneLeft);
        } catch (suggestionError) {
            console.warn('Could not get a suggestion', suggestionError);
            setStatus(SUGGESTION_STATUS.error);
        }
    }

    function openSuggestion() {
        setSkippedQuizIds([]);
        showSuggestion([]);
    }

    function showAnotherSuggestion() {
        const quizIdsToSkip = [...skippedQuizIds, suggestion.quiz.id];
        setSkippedQuizIds(quizIdsToSkip);
        showSuggestion(quizIdsToSkip);
    }

    function retrySuggestion() {
        showSuggestion(skippedQuizIds);
    }

    function closeSuggestion() {
        setStatus(SUGGESTION_STATUS.closed);
    }

    return {status, suggestion, openSuggestion, showAnotherSuggestion, retrySuggestion, closeSuggestion};
}
