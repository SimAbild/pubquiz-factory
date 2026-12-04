import Button from '../../shared/Button';
import SuggestionHeading from './SuggestionHeading';
import SuggestionMessage from './SuggestionMessage';

export default function NoneLeft({onClose}) {
    return (
        <>
            <SuggestionHeading text="Suggest" />
            <SuggestionMessage text="You have seen every quiz we can suggest right now." />
            <Button title="Close" variant="secondary" onPress={onClose} />
        </>
    );
}
