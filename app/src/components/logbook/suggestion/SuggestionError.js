import Button from '../../shared/Button';
import SuggestionMessage from './SuggestionMessage';

export default function SuggestionError({onRetry}) {
    return (
        <>
            <SuggestionMessage text="Couldn't get a suggestion." />
            <Button title="Try again" onPress={onRetry} />
        </>
    );
}
