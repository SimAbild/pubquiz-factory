import {StyleSheet} from 'react-native';
import {COLORS} from '../../constants/colors';

export const fieldStyles = StyleSheet.create({
    field: {gap: 6},
    halfWidth: {flex: 1},
    label: {fontSize: 13, fontWeight: '500', color: COLORS.mutedText},
    input: {
        borderWidth: 1,
        borderColor: COLORS.border,
        borderRadius: 10,
        padding: 12,
        backgroundColor: COLORS.surface,
        fontSize: 16,
    },
    hint: {fontSize: 12, color: COLORS.mutedText},
});
