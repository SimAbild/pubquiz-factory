import {Pressable, StyleSheet, View} from 'react-native';
import {COLORS} from '@/shared/logic/themeConstants';

export default function Card({children, onPress, style}) {
    if (onPress) {
        return (
            <Pressable style={[styles.card, style]} onPress={onPress}>
                {children}
            </Pressable>
        );
    }
    return <View style={[styles.card, style]}>{children}</View>;
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: COLORS.surface,
        borderWidth: 1,
        borderColor: COLORS.border,
        borderRadius: 16,
        padding: 16,
    },
});
