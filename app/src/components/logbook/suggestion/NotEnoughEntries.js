import {StyleSheet, Text} from 'react-native';
import SuggestionHeading from '@/components/logbook/suggestion/SuggestionHeading';
import SuggestionMessage from '@/components/logbook/suggestion/SuggestionMessage';
import Button from '@/components/shared/Button';
import {COLORS} from '@/constants/colors';
import {MIN_ENTRIES_FOR_SUGGESTION} from '@/constants/logbook';

export default function NotEnoughEntries({entryCount, onLogQuiz, onClose}) {
    return (
        <>
            <SuggestionHeading text="Suggest" />
            <SuggestionMessage text={`Log ${MIN_ENTRIES_FOR_SUGGESTION} quizzes to get a suggestion`} />
            <Text style={styles.progress}>{entryCount} of {MIN_ENTRIES_FOR_SUGGESTION} logged</Text>
            <Button title="+ Log a quiz" onPress={onLogQuiz} />
            <Button title="Close" variant="secondary" onPress={onClose} />
        </>
    );
}

const styles = StyleSheet.create({
    progress: {fontSize: 14, color: COLORS.mutedText},
});
