import {Pressable, StyleSheet, Text} from 'react-native';
import {COLORS} from '../../constants/colors';

export default function SaveButton({isSaving, onPress}) {
    return (
        <Pressable style={[styles.button, isSaving && styles.saving]} onPress={onPress} disabled={isSaving}>
            <Text style={styles.text}>{isSaving ? 'Saving…' : 'Save to logbook'}</Text>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    button: {backgroundColor: COLORS.primary, borderRadius: 12, padding: 14, alignItems: 'center'},
    saving: {opacity: 0.6},
    text: {color: COLORS.onPrimary, fontWeight: '600'},
});
