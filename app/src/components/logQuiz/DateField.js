import {StyleSheet, Text, View} from 'react-native';
import {COLORS} from '../../constants/colors';
import {isSameDay} from '../../utils/days';
import {formatPluralDayList, formatWeekdayAndDate} from '../../utils/format';
import Chip from '../shared/Chip';
import ChipRow from '../shared/ChipRow';
import FieldLabel from '../shared/FieldLabel';
import DatePicker from './DatePicker';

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
