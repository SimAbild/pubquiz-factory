import {Pressable, StyleSheet, Text} from 'react-native';
import {formatQuizCount} from '@/features/quizzes/logic/quizFormatting';
import {countQuizzesForDay} from '@/features/quizzes/logic/quizSchedule';
import {formatShortDayName} from '@/shared/logic/dateFormatting';
import {COLORS} from '@/shared/logic/themeConstants';
import ChipRow from '@/shared/ui/ChipRow';

export default function DayPicker({week, selectedDayName, onSelectDay, quizzes}) {
    return (
        <ChipRow>
            {week.map(({dayName, date}) => {
                const isSelected = dayName === selectedDayName;
                return (
                    <Pressable
                        key={dayName}
                        style={[styles.day, isSelected && styles.selectedDay]}
                        onPress={() => onSelectDay(dayName)}
                    >
                        <Text style={[styles.dayName, isSelected && styles.selectedText]}>
                            {formatShortDayName(dayName)} {date.getDate()}
                        </Text>
                        <Text style={[styles.count, isSelected && styles.selectedText]}>
                            {formatQuizCount(countQuizzesForDay(quizzes, dayName))}
                        </Text>
                    </Pressable>
                );
            })}
        </ChipRow>
    );
}

const styles = StyleSheet.create({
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
