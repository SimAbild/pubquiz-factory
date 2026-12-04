import {Text, TextInput, View} from 'react-native';
import {COLORS} from '../../constants/colors';
import {MAX_PLACEMENT_LENGTH} from '../../constants/logbook';
import {fieldStyles} from './fieldStyles';

export default function PlacementField({placement, onChangePlacement}) {
    return (
        <View style={[fieldStyles.field, fieldStyles.halfWidth]}>
            <Text style={fieldStyles.label}>Placement</Text>
            <TextInput
                style={fieldStyles.input}
                placeholder="Optional"
                placeholderTextColor={COLORS.mutedText}
                value={placement}
                onChangeText={onChangePlacement}
                keyboardType="number-pad"
                maxLength={MAX_PLACEMENT_LENGTH}
            />
        </View>
    );
}
