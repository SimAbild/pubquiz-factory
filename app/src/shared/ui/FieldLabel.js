import {StyleSheet, Text} from 'react-native';
import {COLORS} from '@/shared/logic/themeConstants';

export default function FieldLabel({text}) {
    return <Text style={styles.label}>{text}</Text>;
}

const styles = StyleSheet.create({
    label: {fontSize: 13, fontWeight: '500', color: COLORS.secondaryText},
});
