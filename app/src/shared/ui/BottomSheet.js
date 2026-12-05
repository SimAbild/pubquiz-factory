import {Modal, Pressable, StyleSheet, View} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {COLORS} from '@/shared/logic/themeConstants';

const SHEET_BOTTOM_SPACING = 16;

export default function BottomSheet({isVisible, onClose, children}) {
    const insets = useSafeAreaInsets();
    return (
        <Modal visible={isVisible} transparent animationType="slide" onRequestClose={onClose}>
            <Pressable style={styles.backdrop} onPress={onClose} />
            <View style={[styles.sheet, {paddingBottom: insets.bottom + SHEET_BOTTOM_SPACING}]}>
                <View style={styles.handle} />
                {children}
            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    backdrop: {flex: 1, backgroundColor: COLORS.backdrop},
    sheet: {
        backgroundColor: COLORS.background,
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        paddingHorizontal: 20,
        paddingTop: 10,
        gap: 14,
    },
    handle: {alignSelf: 'center', width: 36, height: 4, borderRadius: 2, backgroundColor: COLORS.border},
});
