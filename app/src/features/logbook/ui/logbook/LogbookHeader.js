import {Pressable, StyleSheet, Text, View} from 'react-native';
import {calculateLogbookStats} from '@/features/logbook/logic/logStatistics';
import {COLORS} from '@/shared/logic/themeConstants';
import Card from '@/shared/ui/Card';
import ScreenTitle from '@/shared/ui/ScreenTitle';

export default function LogbookHeader({logs, onLogOut, onPressTopFive}) {
    const stats = calculateLogbookStats(logs);
    return (
        <View style={styles.header}>
            <ScreenTitle
                title="Logbook"
                subtitle="Your quiz nights"
                rightSide={
                    <Pressable onPress={onLogOut}>
                        <Text style={styles.logOut}>Log out</Text>
                    </Pressable>
                }
            />
            <View style={styles.stats}>
                <StatTile value={stats.quizCount} label="Quizzes" />
                <StatTile value={stats.winCount} label="Wins" />
                <StatTile value={stats.topFiveCount} label="Top 5s" onPress={onPressTopFive} />
            </View>
        </View>
    );
}

function StatTile({value, label, onPress}) {
    return (
        <Card style={styles.tile} onPress={onPress}>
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
