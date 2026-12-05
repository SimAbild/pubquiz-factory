import {Pressable, StyleSheet, Text, View} from 'react-native';
import {logOut} from '@/features/account/logic/authService';
import {calculateLogbookStats} from '@/features/logbook/logic/logStatistics';
import {formatAverageRating} from '@/features/quizzes/logic/ratingFormatting';
import {COLORS} from '@/shared/logic/themeConstants';
import Card from '@/shared/ui/Card';
import ScreenTitle from '@/shared/ui/ScreenTitle';

export default function LogbookHeader({logs}) {
    const stats = calculateLogbookStats(logs);
    return (
        <View style={styles.header}>
            <ScreenTitle
                title="Logbook"
                subtitle="Your quiz nights"
                rightSide={
                    <Pressable onPress={logOut}>
                        <Text style={styles.logOut}>Log out</Text>
                    </Pressable>
                }
            />
            <View style={styles.stats}>
                <StatTile value={stats.quizCount} label="Quizzes" />
                <StatTile value={stats.winCount} label="Wins" />
                <StatTile value={formatAverageRating(stats.averageRating)} label="Avg rating" />
            </View>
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
    header: {gap: 14, marginBottom: 4},
    logOut: {fontSize: 14, fontWeight: '600', color: COLORS.primary},
    stats: {flexDirection: 'row', gap: 10},
    tile: {flex: 1, paddingVertical: 12, paddingHorizontal: 14},
    value: {fontSize: 22, fontWeight: '700', color: COLORS.text},
    label: {fontSize: 12, fontWeight: '500', color: COLORS.mutedText},
});
