import {StyleSheet, Text, View} from 'react-native';
import {getQuizTitle} from '@/features/quizzes/logic/quizCatalog';
import {formatStartTime} from '@/features/quizzes/logic/quizFormatting';
import {COLORS, SCREEN_PADDING} from '@/shared/logic/themeConstants';
import Button from '@/shared/ui/Button';
import TagList from '@/shared/ui/TagList';

export default function QuizMapCard({quiz, onPressDetails, onPressDirections}) {
    return (
        <View style={styles.card}>
            <View style={styles.titleRow}>
                <Text style={styles.title}>{getQuizTitle(quiz)}</Text>
                <Text style={styles.time}>{formatStartTime(quiz.startTime)}</Text>
            </View>
            <TagList tags={quiz.tags} />
            <View style={styles.buttons}>
                <Button title="Details" variant="secondary" onPress={onPressDetails} style={styles.button} />
                <Button title="Directions" onPress={onPressDirections} style={styles.button} />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 0,
        gap: 12,
        padding: SCREEN_PADDING,
        backgroundColor: COLORS.surface,
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
    },
    titleRow: {flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 12},
    title: {flexShrink: 1, fontSize: 18, fontWeight: '700', color: COLORS.text},
    time: {fontSize: 15, fontWeight: '600', color: COLORS.primary},
    buttons: {flexDirection: 'row', gap: 10},
    button: {flex: 1},
});
