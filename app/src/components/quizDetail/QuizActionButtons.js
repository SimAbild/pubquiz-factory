import {StyleSheet, View} from 'react-native';
import {openDirections, openWebsite} from '../../services/externalLinks';
import {hasOnlineSignUp} from '../../utils/quizzes';
import Button from '../shared/Button';

export default function QuizActionButtons({quiz, onPressReviews}) {
    return (
        <View style={styles.actions}>
            {hasOnlineSignUp(quiz) && <Button title="Sign up" onPress={() => openWebsite(quiz.signUpUrl)} />}
            <View style={styles.row}>
                {quiz.quizUrl && (
                    <Button title="Quiz page" variant="secondary" onPress={() => openWebsite(quiz.quizUrl)} style={styles.rowButton} />
                )}
                <Button title="Directions" variant="secondary" onPress={() => openDirections(quiz)} style={styles.rowButton} />
                <Button title="Reviews" variant="secondary" onPress={onPressReviews} style={styles.rowButton} />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    actions: {gap: 10},
    row: {flexDirection: 'row', gap: 10},
    rowButton: {flex: 1, paddingHorizontal: 8},
});
