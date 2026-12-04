import {SUGGESTION_STATUS} from '../../constants/logbook';
import BottomSheet from '../shared/BottomSheet';
import FoundSuggestion from './suggestion/FoundSuggestion';
import LoadingSuggestion from './suggestion/LoadingSuggestion';
import NoneLeft from './suggestion/NoneLeft';
import NotEnoughEntries from './suggestion/NotEnoughEntries';
import SuggestionError from './suggestion/SuggestionError';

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
