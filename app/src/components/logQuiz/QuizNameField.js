import {Text, TextInput, View} from 'react-native';
import {COLORS} from '../../constants/colors';
import {MAX_QUIZ_NAME_LENGTH} from '../../constants/logbook';
import {fieldStyles} from './fieldStyles';

export default function QuizNameField({quizName, onChangeQuizName}) {
    return (
        <View style={fieldStyles.field}>
            <Text style={fieldStyles.label}>Quiz name</Text>
            <TextInput
                style={fieldStyles.input}
                placeholder="Which quiz was it?"
                placeholderTextColor={COLORS.mutedText}
                value={quizName}
                onChangeText={onChangeQuizName}
                maxLength={MAX_QUIZ_NAME_LENGTH}
            />
        </View>
    );
}
