import {StyleSheet, Text, View} from 'react-native';
import {formatPlacement} from '@/features/logbook/logic/logFormatting';
import {getPlacementColors} from '@/features/logbook/logic/logTags';
import {formatRatingOutOfMax} from '@/features/quizzes/logic/ratingFormatting';
import {formatDate} from '@/shared/logic/dateFormatting';
import {COLORS} from '@/shared/logic/themeConstants';
import Card from '@/shared/ui/Card';
import Tag from '@/shared/ui/Tag';

export default function LogCard({log, onPress}) {
    return (
        <Card style={styles.card} onPress={onPress}>
            <View style={styles.row}>
                <Text style={styles.quizName}>{log.quizName}</Text>
                <Text style={styles.date}>{formatDate(log.date)}</Text>
            </View>
            <View style={styles.row}>
                <View style={styles.teamRow}>
                    {log.placement !== null && (
                        <Tag
                            name={`${formatPlacement(log.placement)} place`}
                            colors={getPlacementColors(log.placement)}
                        />
                    )}
                    <Text style={styles.team}>{log.teamName}</Text>
                </View>
                <Text style={styles.rating}>{formatRatingOutOfMax(log.rating)}</Text>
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
