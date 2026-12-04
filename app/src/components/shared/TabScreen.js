import {StyleSheet} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {COLORS} from '../../constants/colors';

export default function TabScreen({children}) {
    return (
        <SafeAreaView style={styles.screen} edges={['top']}>
            {children}
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    screen: {flex: 1, backgroundColor: COLORS.background},
});
