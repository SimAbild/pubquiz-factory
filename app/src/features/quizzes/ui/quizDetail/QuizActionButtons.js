import {StyleSheet, View} from 'react-native';
import {openDirectionsInMapsApp, openWebsite} from '@/features/quizzes/api/externalLinkService';
import Button from '@/shared/ui/Button';

export default function QuizActionButtons({quiz, onPressReviews}) {
    return (
        <View style={styles.actions}>
            {quiz.quizUrl && <Button title="Quiz page" onPress={() => openWebsite(quiz.quizUrl)} />}
            <View style={styles.row}>
                <Button
                    title="Directions"
                    variant="secondary"
                    onPress={() => openDirectionsInMapsApp(quiz)}
                    style={styles.rowButton}
                />
                <Button
                    title="Reviews"
                    variant="secondary"
                    onPress={onPressReviews}
                    style={styles.rowButton}
                />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    actions: {gap: 10},
    row: {flexDirection: 'row', gap: 10},
    rowButton: {flex: 1},
});
