import {Pressable, StyleSheet, Text, View} from 'react-native';
import {Ionicons} from '@expo/vector-icons';
import {formatQuizCount} from '@/features/quizzes/logic/quizFormatting';
import {getNeighbourDayName} from '@/shared/logic/weekDates';
import {COLORS} from '@/shared/logic/themeConstants';
import Card from '@/shared/ui/Card';

const PREVIOUS_DAY_STEP = -1;
const NEXT_DAY_STEP = 1;
const ARROW_SIZE = 20;

export default function MapDayHeader({dayName, quizCount, onChangeDay}) {
    return (
        <Card style={styles.header}>
            <Pressable
                onPress={() => onChangeDay(getNeighbourDayName(dayName, PREVIOUS_DAY_STEP))}
                accessibilityLabel="Previous day"
            >
                <Ionicons name="chevron-back" size={ARROW_SIZE} color={COLORS.primary} />
            </Pressable>
            <View style={styles.texts}>
                <Text style={styles.day}>{dayName}</Text>
                <Text style={styles.count}>{formatQuizCount(quizCount)} on the map</Text>
            </View>
            <Pressable
                onPress={() => onChangeDay(getNeighbourDayName(dayName, NEXT_DAY_STEP))}
                accessibilityLabel="Next day"
            >
                <Ionicons name="chevron-forward" size={ARROW_SIZE} color={COLORS.primary} />
            </Pressable>
        </Card>
    );
}

const styles = StyleSheet.create({
    header: {flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 12},
    texts: {flex: 1, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'},
    day: {fontSize: 15, fontWeight: '600', color: COLORS.text},
    count: {fontSize: 13, color: COLORS.mutedText},
});
