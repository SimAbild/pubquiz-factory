import {StyleSheet, Text, View} from 'react-native';
import {COLORS} from '../../constants/colors';
import {LOGGABLE_FIELDS} from '../../constants/logbook';
import TagList from '../shared/TagList';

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
