import SuggestionHeading from '@/components/logbook/suggestion/SuggestionHeading';
import SuggestionMessage from '@/components/logbook/suggestion/SuggestionMessage';
import Button from '@/shared/components/Button';

export default function NoneLeft({onClose}) {
    return (
        <>
            <SuggestionHeading text="Suggest" />
            <SuggestionMessage text="You have seen every quiz we can suggest right now." />
            <Button title="Close" variant="secondary" onPress={onClose} />
        </>
    );
}
