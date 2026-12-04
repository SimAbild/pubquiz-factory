import {Pressable, ScrollView, StyleSheet, Text} from 'react-native';
import {COLORS} from '../../constants/colors';
import {SCREEN_PADDING} from '../../constants/layout';

export default function TagFilter({tagNames, selectedTag, onSelectTag}) {
    return (
        <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.scroller}
            contentContainerStyle={styles.chips}
        >
            <FilterChip label="All" isSelected={selectedTag === null} onPress={() => onSelectTag(null)} />
            {tagNames.map((tagName) => (
                <FilterChip
                    key={tagName}
                    label={tagName}
                    isSelected={selectedTag === tagName}
                    onPress={() => onSelectTag(tagName)}
                />
            ))}
        </ScrollView>
    );
}

function FilterChip({label, isSelected, onPress}) {
    return (
        <Pressable style={[styles.chip, isSelected && styles.selectedChip]} onPress={onPress}>
            <Text style={[styles.label, isSelected && styles.selectedLabel]}>{label}</Text>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    scroller: {marginHorizontal: -SCREEN_PADDING},
    chips: {gap: 8, paddingHorizontal: SCREEN_PADDING},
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
