import {StyleSheet, Text, View} from 'react-native';
import {getQuizTitle} from '@/features/quizzes/logic/quizCatalog';
import {formatPrice, formatStartTime} from '@/features/quizzes/logic/quizFormatting';
import AverageRatingText from '@/features/quizzes/ui/AverageRatingText';
import {COLORS} from '@/shared/logic/themeConstants';
import Card from '@/shared/ui/Card';
import TagList from '@/shared/ui/TagList';

export default function QuizCard({quiz, ratingSummary, onPress, onPressTag}) {
    return (
        <Card style={styles.card} onPress={onPress}>
            <View style={styles.row}>
                <View style={styles.titleRow}>
                    <Text style={styles.title}>{getQuizTitle(quiz)}</Text>
                    {ratingSummary && <AverageRatingText summary={ratingSummary} isCountShown />}
                </View>
                <Text style={styles.time}>{formatStartTime(quiz.startTime)}</Text>
            </View>
            <View style={styles.row}>
                <View style={styles.tags}>
                    <TagList tags={quiz.tags} onPressTag={onPressTag} />
                </View>
                <Text style={styles.price}>{formatPrice(quiz.priceDkk)}</Text>
            </View>
        </Card>
    );
}

const styles = StyleSheet.create({
    card: {gap: 10},
    row: {flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 12},
    titleRow: {flexDirection: 'row', alignItems: 'center', gap: 8, flexShrink: 1},
    title: {fontSize: 17, fontWeight: '600', color: COLORS.text, flexShrink: 1},
    time: {fontSize: 15, fontWeight: '600', color: COLORS.primary},
    tags: {flex: 1},
    price: {fontSize: 14, color: COLORS.mutedText},
});
