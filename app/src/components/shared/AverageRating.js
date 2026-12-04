import {StyleSheet, Text} from 'react-native';
import {COLORS} from '../../constants/colors';
import {formatAverage} from '../../utils/format';

export default function AverageRating({summary, isCountShown = false}) {
    if (!summary) {
        return <Text style={styles.noRating}>—</Text>;
    }
    const count = isCountShown ? ` (${summary.count})` : '';
    return <Text style={styles.rating}>★ {formatAverage(summary.average)}{count}</Text>;
}

const styles = StyleSheet.create({
    rating: {fontSize: 13, fontWeight: '600', color: COLORS.primary},
    noRating: {fontSize: 13, color: COLORS.mutedText},
});
