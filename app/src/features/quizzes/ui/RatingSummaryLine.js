import {StyleSheet, Text} from 'react-native';
import {COLORS} from '@/shared/logic/themeConstants';
import {formatAverageRating} from '@/utils/format';

export default function RatingSummaryLine({summary, description}) {
    if (summary.count === 0) {
        return <Text style={styles.description}>No ratings yet</Text>;
    }
    return (
        <Text style={styles.description}>
            <Text style={styles.average}>★ {formatAverageRating(summary.average)}</Text> · {description}
        </Text>
    );
}

const styles = StyleSheet.create({
    description: {fontSize: 15, fontWeight: '500', color: COLORS.mutedText},
    average: {fontWeight: '600', color: COLORS.primary},
});
