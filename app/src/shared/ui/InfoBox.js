import {StyleSheet, Text} from 'react-native';
import {COLORS} from '@/shared/logic/themeConstants';
import Card from '@/shared/ui/Card';

export default function InfoBox({label, value, colors, isLarge = false, style}) {
    const highlight = colors && {backgroundColor: colors.background, borderColor: colors.background};
    return (
        <Card style={[styles.box, highlight, style]}>
            <Text style={[styles.label, colors && {color: colors.text}]}>{label}</Text>
            <Text style={[isLarge ? styles.largeValue : styles.value, colors && {color: colors.text}]}>
                {value}
            </Text>
        </Card>
    );
}

const styles = StyleSheet.create({
    box: {gap: 4},
    label: {fontSize: 12, fontWeight: '500', color: COLORS.mutedText},
    value: {fontSize: 15, fontWeight: '500', color: COLORS.text},
    largeValue: {fontSize: 22, fontWeight: '700', color: COLORS.text},
});
