import {ScrollView, StyleSheet, Text} from 'react-native';
import {getTopFiveLogs} from '@/features/logbook/logic/logStatistics';
import LogCard from '@/features/logbook/ui/logbook/LogCard';
import {COLORS} from '@/shared/logic/themeConstants';
import BottomSheet from '@/shared/ui/BottomSheet';

export default function TopFiveSheet({isVisible, logs, onClose, onPressLog}) {
    const topFiveLogs = getTopFiveLogs(logs);
    return (
        <BottomSheet isVisible={isVisible} onClose={onClose}>
            <Text style={styles.title}>Your top 5s</Text>
            <ScrollView style={styles.list} contentContainerStyle={styles.listContent}>
                {topFiveLogs.length === 0 && (
                    <Text style={styles.empty}>
                        No top 5 finishes yet. Log a quiz where you placed 1st to 5th.
                    </Text>
                )}
                {topFiveLogs.map((log) => (
                    <LogCard key={log.id} log={log} onPress={() => onPressLog(log.id)} />
                ))}
            </ScrollView>
        </BottomSheet>
    );
}

const styles = StyleSheet.create({
    title: {fontSize: 20, fontWeight: '700', color: COLORS.text},
    list: {maxHeight: 420},
    listContent: {gap: 10},
    empty: {fontSize: 14, color: COLORS.mutedText},
});
