import {StyleSheet, Text, View} from 'react-native';
import Button from '@/components/shared/Button';
import TagList from '@/components/shared/TagList';
import {COLORS} from '@/constants/colors';
import {SCREEN_PADDING} from '@/constants/layout';
import {formatTime} from '@/utils/format';
import {getQuizTitle} from '@/utils/quizzes';

export default function QuizMapCard({quiz, onPressDetails, onPressDirections}) {
    return (
        <View style={styles.card}>
            <View style={styles.titleRow}>
                <Text style={styles.title}>{getQuizTitle(quiz)}</Text>
                <Text style={styles.time}>{formatTime(quiz.startTime)}</Text>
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
