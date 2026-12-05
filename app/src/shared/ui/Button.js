import {Pressable, StyleSheet, Text} from 'react-native';
import {Ionicons} from '@expo/vector-icons';
import {COLORS} from '@/shared/logic/themeConstants';

const ICON_SIZE = 16;

export default function Button({title, onPress, variant = 'primary', iconName, isDisabled = false, style}) {
    const variantStyles = VARIANT_STYLES[variant];
    return (
        <Pressable
            style={[styles.button, variantStyles.button, isDisabled && styles.disabled, style]}
            onPress={onPress}
            disabled={isDisabled}
        >
            {iconName && <Ionicons name={iconName} size={ICON_SIZE} color={variantStyles.text.color} />}
            <Text style={[styles.title, variantStyles.text]}>{title}</Text>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    button: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 8,
        borderRadius: 14,
        borderWidth: 1,
        paddingVertical: 14,
        paddingHorizontal: 16,
    },
    title: {fontSize: 15, fontWeight: '600'},
    disabled: {opacity: 0.6},
});

const VARIANT_STYLES = {
    primary: StyleSheet.create({
        button: {backgroundColor: COLORS.primary, borderColor: COLORS.primary},
        text: {color: COLORS.onPrimary},
    }),
    secondary: StyleSheet.create({
        button: {backgroundColor: COLORS.surface, borderColor: COLORS.border},
        text: {color: COLORS.text},
    }),
    accent: StyleSheet.create({
        button: {backgroundColor: COLORS.surface, borderColor: COLORS.primary},
        text: {color: COLORS.primary},
    }),
};
