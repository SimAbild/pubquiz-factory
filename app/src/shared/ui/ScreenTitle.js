import {StyleSheet, Text, View} from 'react-native';
import {COLORS} from '@/shared/logic/themeConstants';

export default function ScreenTitle({title, subtitle, rightSide}) {
    return (
        <View style={styles.header}>
            <Text style={styles.title}>{title}</Text>
            <View style={styles.subtitleRow}>
                {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
                {rightSide}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    header: {gap: 4},
    title: {fontSize: 28, fontWeight: '700', color: COLORS.text},
    subtitleRow: {flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 12},
    subtitle: {fontSize: 14, color: COLORS.mutedText, flexShrink: 1},
});
