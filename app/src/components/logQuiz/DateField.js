import {StyleSheet, Text, View} from 'react-native';
import DatePicker from '@/components/logQuiz/DatePicker';
import Chip from '@/shared/components/Chip';
import ChipRow from '@/shared/components/ChipRow';
import FieldLabel from '@/shared/components/FieldLabel';
import {isSameDay} from '@/shared/dateRules';
import {COLORS} from '@/shared/themeConstants';
import {formatPluralDayList, formatWeekdayAndDate} from '@/utils/format';

export default function DateField({date, quizDates, quizDays, onChangeDate}) {
    const hasQuizDates = quizDates.length > 0;
    return (
        <View style={styles.field}>
            <FieldLabel text="Date" />
            {hasQuizDates ? (
                <ChipRow>
                    {quizDates.map((quizDate) => (
                        <Chip
                            key={quizDate.toDateString()}
                            label={formatWeekdayAndDate(quizDate)}
                            isSelected={isSameDay(quizDate, date)}
                            onPress={() => onChangeDate(quizDate)}
                        />
                    ))}
                </ChipRow>
            ) : (
                <DatePicker date={date} onChangeDate={onChangeDate} />
            )}
            {hasQuizDates && <Text style={styles.hint}>The quiz runs on {formatPluralDayList(quizDays)}.</Text>}
        </View>
    );
}

const styles = StyleSheet.create({
    field: {gap: 6},
    hint: {fontSize: 12, color: COLORS.mutedText},
});
