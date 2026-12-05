import {StyleSheet, Text, View} from 'react-native';
import {LOGGABLE_FIELDS} from '@/constants/logbook';
import {COLORS} from '@/shared/logic/themeConstants';
import TagList from '@/shared/ui/TagList';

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
