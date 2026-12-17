import {Platform, Pressable, StyleSheet, Text, View} from 'react-native';
import DateTimePicker, {DateTimePickerAndroid} from '@react-native-community/datetimepicker';
import {formatDate, formatPluralDayList, formatWeekdayAndDate} from '@/shared/logic/dateFormatting';
import {isSameDay} from '@/shared/logic/weekDates';
import {COLORS} from '@/shared/logic/themeConstants';
import Chip from '@/shared/ui/Chip';
import ChipRow from '@/shared/ui/ChipRow';
import FieldLabel from '@/shared/ui/FieldLabel';

export default function DateField({date, recentQuizDates, quizDays, onChangeDate}) {
    const hasRecentQuizDates = recentQuizDates.length > 0;
    return (
        <View style={styles.field}>
            <FieldLabel text="Date" />
            {hasRecentQuizDates ? (
                <ChipRow>
                    {recentQuizDates.map((quizDate) => (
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
            {hasRecentQuizDates && (
                <Text style={styles.hint}>The quiz runs on {formatPluralDayList(quizDays)}.</Text>
            )}
        </View>
    );
}

function DatePicker({date, onChangeDate}) {
    function handleChangeDate(event, selectedDate) {
        if (selectedDate) {
            onChangeDate(selectedDate);
        }
    }

    function handleOpenAndroidPicker() {
        DateTimePickerAndroid.open({
            value: date,
            mode: 'date',
            maximumDate: new Date(),
            onChange: handleChangeDate,
        });
    }

    if (Platform.OS === 'android') {
        return (
            <Pressable style={styles.androidField} onPress={handleOpenAndroidPicker}>
                <Text style={styles.androidValue}>{formatDate(date)}</Text>
            </Pressable>
        );
    }

    return (
        <DateTimePicker
            style={styles.iosPicker}
            value={date}
            mode="date"
            display="compact"
            maximumDate={new Date()}
            onChange={handleChangeDate}
        />
    );
}

const styles = StyleSheet.create({
    field: {gap: 6},
    hint: {fontSize: 12, color: COLORS.mutedText},
    androidField: {
        borderWidth: 1,
        borderColor: COLORS.border,
        borderRadius: 10,
        padding: 12,
        backgroundColor: COLORS.surface,
    },
    androidValue: {fontSize: 16},
    iosPicker: {alignSelf: 'flex-start'},
});
