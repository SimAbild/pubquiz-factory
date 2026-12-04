import {Pressable, ScrollView, StyleSheet, Text} from 'react-native';
import {COLORS} from '../../constants/colors';
import {SCREEN_PADDING} from '../../constants/layout';
import {getShortDayName} from '../../utils/days';
import {formatCount} from '../../utils/format';
import {countQuizzesForDay} from '../../utils/quizzes';

export default function DayPicker({week, selectedDay, onSelectDay, quizzes}) {
    return (
        <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.scroller}
            contentContainerStyle={styles.days}
        >
            {week.map(({dayName, date}) => {
                const isSelected = dayName === selectedDay;
                return (
                    <Pressable
                        key={dayName}
                        style={[styles.day, isSelected && styles.selectedDay]}
                        onPress={() => onSelectDay(dayName)}
                    >
                        <Text style={[styles.dayName, isSelected && styles.selectedText]}>
                            {getShortDayName(dayName)} {date.getDate()}
                        </Text>
                        <Text style={[styles.count, isSelected && styles.selectedText]}>
                            {formatCount(countQuizzesForDay(quizzes, dayName), 'quiz', 'quizzes')}
                        </Text>
                    </Pressable>
                );
            })}
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    scroller: {marginHorizontal: -SCREEN_PADDING},
    days: {gap: 8, paddingHorizontal: SCREEN_PADDING},
    day: {
        alignItems: 'center',
        paddingVertical: 10,
        paddingHorizontal: 12,
        borderRadius: 14,
        borderWidth: 1,
        borderColor: COLORS.border,
        backgroundColor: COLORS.surface,
    },
    selectedDay: {backgroundColor: COLORS.primary, borderColor: COLORS.primary},
    dayName: {fontSize: 15, fontWeight: '700', color: COLORS.text},
    count: {fontSize: 12, fontWeight: '500', color: COLORS.text},
    selectedText: {color: COLORS.onPrimary},
});
