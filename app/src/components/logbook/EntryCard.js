import {StyleSheet, Text, View} from 'react-native';
import {COLORS} from '../../constants/colors';
import {formatDate, formatPlacement, formatRatingOutOfMax} from '../../utils/format';
import {getPlacementColors} from '../../utils/logEntry';
import Card from '../shared/Card';

export default function EntryCard({entry, onPress}) {
    return (
        <Card style={styles.card} onPress={onPress}>
            <View style={styles.row}>
                <Text style={styles.quizName}>{entry.quizName}</Text>
                <Text style={styles.date}>{formatDate(entry.date)}</Text>
            </View>
            <View style={styles.row}>
                <View style={styles.teamRow}>
                    {entry.placement !== null && <PlacementBadge placement={entry.placement} />}
                    <Text style={styles.team}>{entry.teamName}</Text>
                </View>
                <Text style={styles.rating}>{formatRatingOutOfMax(entry.rating)}</Text>
            </View>
        </Card>
    );
}

function PlacementBadge({placement}) {
    const colors = getPlacementColors(placement);
    return (
        <Text style={[styles.placement, {color: colors.text, backgroundColor: colors.background}]}>
            {formatPlacement(placement)} place
        </Text>
    );
}

const styles = StyleSheet.create({
    card: {gap: 8},
    row: {flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 12},
    quizName: {flexShrink: 1, fontSize: 17, fontWeight: '600', color: COLORS.text},
    date: {fontSize: 13, color: COLORS.mutedText},
    teamRow: {flexDirection: 'row', alignItems: 'center', gap: 8, flexShrink: 1},
    placement: {
        fontSize: 12,
        fontWeight: '600',
        borderRadius: 999,
        overflow: 'hidden',
        paddingHorizontal: 10,
        paddingVertical: 3,
    },
    team: {flexShrink: 1, fontSize: 14, color: COLORS.secondaryText},
    rating: {fontSize: 14, fontWeight: '600', color: COLORS.primary},
});
