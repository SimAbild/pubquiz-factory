import {Pressable, StyleSheet} from 'react-native';
import {Ionicons} from '@expo/vector-icons';
import {COLORS} from '@/shared/logic/themeConstants';

const ICON_SIZE_RATIO = 0.6;
const HIT_SLOP = 10;

export default function RoundCloseButton({size, onPress, accessibilityLabel, style}) {
    return (
        <Pressable
            onPress={onPress}
            hitSlop={HIT_SLOP}
            accessibilityRole="button"
            accessibilityLabel={accessibilityLabel}
            style={[styles.button, {width: size, height: size, borderRadius: size / 2}, style]}
        >
            <Ionicons name="close" size={size * ICON_SIZE_RATIO} color={COLORS.onPrimary} />
        </Pressable>
    );
}

const styles = StyleSheet.create({
    button: {
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: COLORS.closeButton,
        borderWidth: 1.5,
        borderColor: COLORS.onPrimary,
    },
});
