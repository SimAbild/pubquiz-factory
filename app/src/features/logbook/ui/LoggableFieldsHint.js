import {StyleSheet, Text, View} from 'react-native';
import {COLORS} from '@/shared/logic/themeConstants';
import TagList from '@/shared/ui/TagList';

const LOGGABLE_FIELDS = ['Quiz name or "Name your own"', 'Date', 'Placement', 'Team name', 'Rating 1–5'];

export default function LoggableFieldsHint() {
    return (
        <View style={styles.hint}>
            <Text style={styles.title}>After login you can log</Text>
            <TagList tags={LOGGABLE_FIELDS} />
        </View>
    );
}

const styles = StyleSheet.create({
    hint: {gap: 8},
    title: {fontSize: 13, fontWeight: '600', color: COLORS.secondaryText},
});
