import {StyleSheet, TextInput, View} from 'react-native';
import FieldLabel from '@/shared/components/FieldLabel';
import {COLORS} from '@/shared/themeConstants';

export default function TextField({label, style, inputStyle, ...textInputProps}) {
    return (
        <View style={[styles.field, style]}>
            <FieldLabel text={label} />
            <TextInput style={[styles.input, inputStyle]} placeholderTextColor={COLORS.mutedText} {...textInputProps} />
        </View>
    );
}

const styles = StyleSheet.create({
    field: {gap: 6},
    input: {
        borderWidth: 1,
        borderColor: COLORS.border,
        borderRadius: 12,
        padding: 12,
        backgroundColor: COLORS.surface,
        fontSize: 16,
        color: COLORS.text,
    },
});
