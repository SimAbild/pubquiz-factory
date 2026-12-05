import FoundSuggestion from '@/components/logbook/suggestion/FoundSuggestion';
import LoadingSuggestion from '@/components/logbook/suggestion/LoadingSuggestion';
import NoneLeft from '@/components/logbook/suggestion/NoneLeft';
import NotEnoughEntries from '@/components/logbook/suggestion/NotEnoughEntries';
import SuggestionError from '@/components/logbook/suggestion/SuggestionError';
import BottomSheet from '@/components/shared/BottomSheet';
import {SUGGESTION_STATUS} from '@/constants/logbook';

export default function SuggestionSheet({status, suggestion, entryCount, actions}) {
    return (
        <BottomSheet isVisible={status !== SUGGESTION_STATUS.closed} onClose={actions.close}>
            {status === SUGGESTION_STATUS.notEnoughEntries && (
                <NotEnoughEntries entryCount={entryCount} onLogQuiz={actions.logQuiz} onClose={actions.close} />
            )}
            {status === SUGGESTION_STATUS.loading && <LoadingSuggestion />}
            {status === SUGGESTION_STATUS.found && (
                <FoundSuggestion suggestion={suggestion} onSeeQuiz={actions.seeQuiz} onAnotherOne={actions.showAnother} />
            )}
            {status === SUGGESTION_STATUS.noneLeft && <NoneLeft onClose={actions.close} />}
            {status === SUGGESTION_STATUS.error && <SuggestionError onRetry={actions.retry} />}
        </BottomSheet>
    );
}
