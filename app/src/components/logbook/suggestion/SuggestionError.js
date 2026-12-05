import SuggestionMessage from '@/components/logbook/suggestion/SuggestionMessage';
import Button from '@/components/shared/Button';

export default function SuggestionError({onRetry}) {
    return (
        <>
            <SuggestionMessage text="Couldn't get a suggestion." />
            <Button title="Try again" onPress={onRetry} />
        </>
    );
}
