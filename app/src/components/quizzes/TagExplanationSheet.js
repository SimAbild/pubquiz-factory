import {Pressable, StyleSheet, Text, View} from 'react-native';
import {Ionicons} from '@expo/vector-icons';
import {COLORS} from '@/shared/logic/themeConstants';
import BottomSheet from '@/shared/ui/BottomSheet';
import Button from '@/shared/ui/Button';
import Tag from '@/shared/ui/Tag';

const CLOSE_ICON_SIZE = 18;

export default function TagExplanationSheet({tagName, description, onClose}) {
    return (
        <BottomSheet isVisible={tagName !== null} onClose={onClose}>
            <View style={styles.header}>
                {tagName && <Tag name={tagName} />}
                <Pressable style={styles.closeButton} onPress={onClose} accessibilityLabel="Close">
                    <Ionicons name="close" size={CLOSE_ICON_SIZE} color={COLORS.text} />
                </Pressable>
            </View>
            <Text style={styles.description}>{description}</Text>
            <Button title="Got it" onPress={onClose} />
        </BottomSheet>
    );
}

const styles = StyleSheet.create({
    header: {flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'},
    closeButton: {
        width: 36,
        height: 36,
        borderRadius: 18,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: COLORS.divider,
    },
    description: {fontSize: 16, lineHeight: 23, color: COLORS.text},
});
