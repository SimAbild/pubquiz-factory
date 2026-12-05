import {ActivityIndicator, StyleSheet, View} from 'react-native';
import SuggestionMessage from '@/components/logbook/suggestion/SuggestionMessage';
import {COLORS} from '@/shared/logic/themeConstants';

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
