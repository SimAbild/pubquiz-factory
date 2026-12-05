import {StyleSheet, Text, View} from 'react-native';
import DatePicker from '@/components/logQuiz/DatePicker';
import {isSameDay} from '@/shared/logic/dateRules';
import {COLORS} from '@/shared/logic/themeConstants';
import Chip from '@/shared/ui/Chip';
import ChipRow from '@/shared/ui/ChipRow';
import FieldLabel from '@/shared/ui/FieldLabel';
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
