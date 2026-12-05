import {StyleSheet, Text, View} from 'react-native';
import {formatRatingOutOfMax} from '@/features/quizzes/logic/ratingFormatting';
import {formatDate} from '@/shared/logic/dateFormatting';
import {COLORS} from '@/shared/logic/themeConstants';
import Card from '@/shared/ui/Card';

export default function ReviewCard({rating}) {
    return (
        <Card style={styles.card}>
            <View style={styles.topRow}>
                <Text style={styles.team}>{rating.teamName}</Text>
                <Text style={styles.date}>{formatDate(rating.date)}</Text>
            </View>
            <Text style={styles.rating}>{formatRatingOutOfMax(rating.rating)}</Text>
            <Text style={styles.text}>{rating.review}</Text>
        </Card>
    );
}

const styles = StyleSheet.create({
    card: {gap: 6},
    topRow: {flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 12},
    team: {flexShrink: 1, fontSize: 15, fontWeight: '600', color: COLORS.text},
    date: {fontSize: 13, color: COLORS.mutedText},
    rating: {fontSize: 14, fontWeight: '600', color: COLORS.primary},
    text: {fontSize: 15, lineHeight: 22, color: COLORS.text},
});
