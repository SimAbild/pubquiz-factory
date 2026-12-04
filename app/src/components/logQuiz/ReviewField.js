import {StyleSheet, Text, TextInput, View} from 'react-native';
import {COLORS} from '../../constants/colors';
import {MAX_REVIEW_LENGTH} from '../../constants/logbook';
import {fieldStyles} from './fieldStyles';

export default function ReviewField({review, onChangeReview}) {
    return (
        <View style={fieldStyles.field}>
            <Text style={fieldStyles.label}>Review (optional)</Text>
            <TextInput
                style={[fieldStyles.input, styles.reviewInput]}
                placeholder="How was the quiz? Others can read this under Reviews."
                placeholderTextColor={COLORS.mutedText}
                value={review}
                onChangeText={onChangeReview}
                maxLength={MAX_REVIEW_LENGTH}
                multiline
            />
        </View>
    );
}

const styles = StyleSheet.create({
    reviewInput: {minHeight: 80, textAlignVertical: 'top'},
});
