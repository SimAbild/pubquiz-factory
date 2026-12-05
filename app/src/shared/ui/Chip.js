import {Pressable, StyleSheet, Text} from 'react-native';
import {COLORS} from '@/shared/logic/themeConstants';

export default function Chip({label, isSelected, onPress}) {
    return (
        <Pressable style={[styles.chip, isSelected && styles.selectedChip]} onPress={onPress}>
            <Text style={[styles.label, isSelected && styles.selectedLabel]}>{label}</Text>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    chip: {
        borderRadius: 999,
        borderWidth: 1,
        borderColor: COLORS.border,
        backgroundColor: COLORS.surface,
        paddingVertical: 7,
        paddingHorizontal: 14,
    },
    selectedChip: {backgroundColor: COLORS.selected, borderColor: COLORS.selected},
    label: {fontSize: 13, fontWeight: '500', color: COLORS.text},
    selectedLabel: {color: COLORS.onSelected},
});
