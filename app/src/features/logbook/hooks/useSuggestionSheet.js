import {useState} from 'react';
import {SUGGESTION_STATUS} from '@/features/logbook/logic/logbookConstants';
import {hasEnoughLogsForSuggestion} from '@/features/logbook/logic/suggestionMatching';
import {fetchSuggestion} from '@/features/logbook/api/suggestionService';
import {getAllQuizzes} from '@/features/quizzes/logic/quizCatalog';
import {summarizeRatingsByQuiz} from '@/features/quizzes/logic/ratingStatistics';
import useRatings from '@/features/quizzes/hooks/useRatings';

export default function useSuggestionSheet(logs) {
    const ratingSummaries = summarizeRatingsByQuiz(useRatings());
    const [status, setStatus] = useState(SUGGESTION_STATUS.closed);
    const [foundSuggestion, setFoundSuggestion] = useState(null);
    const [skippedQuizIds, setSkippedQuizIds] = useState([]);

    async function fetchAndShowSuggestion(quizIdsToSkip) {
        if (!hasEnoughLogsForSuggestion(logs)) {
            setStatus(SUGGESTION_STATUS.notEnoughLogsForSuggestion);
            return;
        }
        setStatus(SUGGESTION_STATUS.loading);
        try {
            const bestMatch = await fetchSuggestion({
                logs,
                quizzes: getAllQuizzes(),
                skippedQuizIds: quizIdsToSkip,
                ratingSummaries,
            });
            setFoundSuggestion(bestMatch);
            setStatus(bestMatch ? SUGGESTION_STATUS.found : SUGGESTION_STATUS.noSuggestionsLeft);
        } catch (suggestionError) {
            console.warn('Could not get a suggestion', suggestionError);
            setStatus(SUGGESTION_STATUS.error);
        }
    }

    function openSuggestion() {
        setSkippedQuizIds([]);
        fetchAndShowSuggestion([]);
    }

    function showAnotherSuggestion() {
        const quizIdsToSkip = [...skippedQuizIds, foundSuggestion.quiz.id];
        setSkippedQuizIds(quizIdsToSkip);
        fetchAndShowSuggestion(quizIdsToSkip);
    }

    function retrySuggestion() {
        fetchAndShowSuggestion(skippedQuizIds);
    }

    function closeSuggestion() {
        setStatus(SUGGESTION_STATUS.closed);
    }

    return {status, foundSuggestion, openSuggestion, showAnotherSuggestion, retrySuggestion, closeSuggestion};
}
