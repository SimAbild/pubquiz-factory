import {StyleSheet, Text} from 'react-native';
import {COLORS} from '../../../constants/colors';

export default function SuggestionHeading({text}) {
    return <Text style={styles.heading}>✨  {text}</Text>;
}

const styles = StyleSheet.create({
    heading: {fontSize: 18, fontWeight: '700', color: COLORS.text},
});
