import {Pressable, StyleSheet, Text, View} from 'react-native';
import {formatShortDayName} from '@/shared/logic/dateFormatting';
import {COLORS} from '@/shared/logic/themeConstants';
import {isBeforeToday, isSameDay, WEEK_DAY_NAMES} from '@/shared/logic/weekDates';

const WEEKDAY_LABEL_LENGTH = 2;

export default function MonthGrid({weeks, selectedDate, hasQuizOnDate, onSelectDate}) {
    return (
        <View style={styles.grid}>
            <View style={styles.week}>
                {WEEK_DAY_NAMES.map((dayName) => (
                    <Text key={dayName} style={styles.weekdayLabel}>
                        {formatShortDayName(dayName).slice(0, WEEKDAY_LABEL_LENGTH)}
                    </Text>
                ))}
            </View>
            {weeks.map((week) => (
                <View key={week[0].date.toISOString()} style={styles.week}>
                    {week.map(({date, isInMonth}) => (
                        <DayCell
                            key={date.toISOString()}
                            date={date}
                            isInMonth={isInMonth}
                            isSelected={isSameDay(date, selectedDate)}
                            isToday={isSameDay(date, new Date())}
                            hasQuiz={hasQuizOnDate(date)}
                            onPress={() => onSelectDate(date)}
                        />
                    ))}
                </View>
            ))}
        </View>
    );
}

function DayCell({date, isInMonth, isSelected, isToday, hasQuiz, onPress}) {
    const isPast = isBeforeToday(date);
    return (
        <Pressable style={styles.cell} onPress={onPress}>
            <View
                style={[styles.dayCircle, isToday && styles.todayCircle, isSelected && styles.selectedCircle]}
            >
                <Text
                    style={[
                        styles.dayNumber,
                        (!isInMonth || isPast) && styles.dimmed,
                        isToday && styles.todayText,
                        isSelected && styles.selectedText,
                    ]}
                >
                    {date.getDate()}
                </Text>
            </View>
            <View style={[styles.dot, hasQuiz && !isPast && styles.dotVisible]} />
        </Pressable>
    );
}

const styles = StyleSheet.create({
    grid: {gap: 4},
    week: {flexDirection: 'row'},
    weekdayLabel: {flex: 1, textAlign: 'center', fontSize: 12, fontWeight: '500', color: COLORS.mutedText},
    cell: {flex: 1, alignItems: 'center', paddingVertical: 4, gap: 2},
    dayCircle: {width: 34, height: 34, borderRadius: 17, alignItems: 'center', justifyContent: 'center'},
    todayCircle: {borderWidth: 1, borderColor: COLORS.primary},
    selectedCircle: {backgroundColor: COLORS.primary, borderColor: COLORS.primary},
    dayNumber: {fontSize: 15, fontWeight: '500', color: COLORS.text},
    dimmed: {color: COLORS.border},
    todayText: {color: COLORS.primary, fontWeight: '700'},
    selectedText: {color: COLORS.onPrimary},
    dot: {width: 5, height: 5, borderRadius: 3, backgroundColor: 'transparent'},
    dotVisible: {backgroundColor: COLORS.primary},
});
