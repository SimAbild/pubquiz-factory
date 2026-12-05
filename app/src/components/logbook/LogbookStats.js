import {StyleSheet, Text, View} from 'react-native';
import Card from '@/shared/components/Card';
import {COLORS} from '@/shared/themeConstants';
import {formatAverage} from '@/utils/format';
import {calculateLogbookStats} from '@/utils/logbookStats';

export default function LogbookStats({entries}) {
    const stats = calculateLogbookStats(entries);
    return (
        <View style={styles.row}>
            <StatTile value={stats.quizCount} label="Quizzes" />
            <StatTile value={stats.winCount} label="Wins" />
            <StatTile value={formatAverage(stats.averageRating)} label="Avg rating" />
        </View>
    );
}

function StatTile({value, label}) {
    return (
        <Card style={styles.tile}>
            <Text style={styles.value}>{value}</Text>
            <Text style={styles.label}>{label}</Text>
        </Card>
    );
}

const styles = StyleSheet.create({
    row: {flexDirection: 'row', gap: 10},
    tile: {flex: 1, paddingVertical: 12, paddingHorizontal: 14},
    value: {fontSize: 22, fontWeight: '700', color: COLORS.text},
    label: {fontSize: 12, fontWeight: '500', color: COLORS.mutedText},
});
