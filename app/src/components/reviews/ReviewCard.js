import {StyleSheet, Text, View} from 'react-native';
import Card from '@/shared/components/Card';
import {COLORS} from '@/shared/themeConstants';
import {formatDate, formatRatingOutOfMax} from '@/utils/format';

export default function ReviewCard({review}) {
    return (
        <Card style={styles.card}>
            <View style={styles.topRow}>
                <Text style={styles.team}>{review.teamName}</Text>
                <Text style={styles.date}>{formatDate(review.date)}</Text>
            </View>
            <Text style={styles.rating}>{formatRatingOutOfMax(review.rating)}</Text>
            <Text style={styles.text}>{review.review}</Text>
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
