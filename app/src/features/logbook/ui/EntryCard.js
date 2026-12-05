import {StyleSheet, Text, View} from 'react-native';
import {getPlacementColors} from '@/features/logbook/logic/logRules';
import {COLORS} from '@/shared/logic/themeConstants';
import Card from '@/shared/ui/Card';
import Tag from '@/shared/ui/Tag';
import {formatDate, formatPlacement, formatRatingOutOfMax} from '@/utils/format';

export default function EntryCard({entry, onPress}) {
    return (
        <Card style={styles.card} onPress={onPress}>
            <View style={styles.row}>
                <Text style={styles.quizName}>{entry.quizName}</Text>
                <Text style={styles.date}>{formatDate(entry.date)}</Text>
            </View>
            <View style={styles.row}>
                <View style={styles.teamRow}>
                    {entry.placement !== null && (
                        <Tag name={`${formatPlacement(entry.placement)} place`} colors={getPlacementColors(entry.placement)} />
                    )}
                    <Text style={styles.team}>{entry.teamName}</Text>
                </View>
                <Text style={styles.rating}>{formatRatingOutOfMax(entry.rating)}</Text>
            </View>
        </Card>
    );
}

const styles = StyleSheet.create({
    card: {gap: 8},
    row: {flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 12},
    quizName: {flexShrink: 1, fontSize: 17, fontWeight: '600', color: COLORS.text},
    date: {fontSize: 13, color: COLORS.mutedText},
    teamRow: {flexDirection: 'row', alignItems: 'center', gap: 8, flexShrink: 1},
    team: {flexShrink: 1, fontSize: 14, color: COLORS.secondaryText},
    rating: {fontSize: 14, fontWeight: '600', color: COLORS.primary},
});
