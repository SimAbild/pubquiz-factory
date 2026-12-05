import {Platform, Pressable, StyleSheet, Text} from 'react-native';
import DateTimePicker, {DateTimePickerAndroid} from '@react-native-community/datetimepicker';
import {COLORS} from '@/shared/logic/themeConstants';
import {formatDate} from '@/utils/format';

export default function DatePicker({date, onChangeDate}) {
    function handleChange(event, selectedDate) {
        if (selectedDate) {
            onChangeDate(selectedDate);
        }
    }

    function handleOpenAndroidPicker() {
        DateTimePickerAndroid.open({value: date, mode: 'date', maximumDate: new Date(), onChange: handleChange});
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
            onChange={handleChange}
        />
    );
}

const styles = StyleSheet.create({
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
