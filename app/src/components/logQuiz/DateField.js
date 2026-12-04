import {Text, View} from 'react-native';
import DatePicker from '../DatePicker';
import {fieldStyles} from './fieldStyles';

export default function DateField({date, onChangeDate}) {
    return (
        <View style={[fieldStyles.field, fieldStyles.halfWidth]}>
            <Text style={fieldStyles.label}>Date</Text>
            <DatePicker date={date} onChangeDate={onChangeDate} />
        </View>
    );
}
