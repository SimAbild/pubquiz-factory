import {ActivityIndicator, StyleSheet, View} from 'react-native';
import {COLORS} from '../../../constants/colors';
import SuggestionMessage from './SuggestionMessage';

export default function LoadingSuggestion() {
    return (
        <View style={styles.centered}>
            <ActivityIndicator color={COLORS.primary} />
            <SuggestionMessage text="Finding a quiz…" />
        </View>
    );
}

const styles = StyleSheet.create({
    centered: {alignItems: 'center', gap: 10, paddingVertical: 24},
});
