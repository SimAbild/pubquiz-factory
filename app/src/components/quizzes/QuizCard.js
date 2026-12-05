import {StyleSheet, Text, View} from 'react-native';
import AverageRating from '@/components/shared/AverageRating';
import Card from '@/shared/components/Card';
import TagList from '@/shared/components/TagList';
import {COLORS} from '@/shared/themeConstants';
import {formatPrice, formatTime} from '@/utils/format';
import {getQuizTitle} from '@/utils/quizzes';

export default function QuizCard({quiz, ratingSummary, onPress, onPressTag}) {
    return (
        <Card style={styles.card} onPress={onPress}>
            <View style={styles.row}>
                <View style={styles.titleRow}>
                    <Text style={styles.title}>{getQuizTitle(quiz)}</Text>
                    {ratingSummary && <AverageRating summary={ratingSummary} isCountShown />}
                </View>
                <Text style={styles.time}>{formatTime(quiz.startTime)}</Text>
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
