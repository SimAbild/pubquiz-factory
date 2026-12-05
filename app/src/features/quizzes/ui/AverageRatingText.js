import {StyleSheet, Text} from 'react-native';
import {COLORS} from '@/shared/logic/themeConstants';
import {formatAverageRating} from '@/utils/format';

export default function AverageRatingText({summary, isCountShown = false}) {
    if (!summary) {
        return <Text style={styles.noRating}>—</Text>;
    }
    const count = isCountShown ? ` (${summary.count})` : '';
    return <Text style={styles.rating}>★ {formatAverageRating(summary.average)}{count}</Text>;
}

const styles = StyleSheet.create({
    rating: {fontSize: 13, fontWeight: '600', color: COLORS.primary},
    noRating: {fontSize: 13, color: COLORS.mutedText},
});
