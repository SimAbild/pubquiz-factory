import {StyleSheet, Text} from 'react-native';
import {COLORS} from '../../../constants/colors';

export default function SuggestionMessage({text}) {
    return <Text style={styles.message}>{text}</Text>;
}

const styles = StyleSheet.create({
    message: {fontSize: 16, color: COLORS.text},
});
