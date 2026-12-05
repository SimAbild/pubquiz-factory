import {StyleSheet} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {COLORS} from '@/shared/logic/themeConstants';

export default function TabScreenSafeArea({children}) {
    return (
        <SafeAreaView style={styles.screen} edges={['top']}>
            {children}
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    screen: {flex: 1, backgroundColor: COLORS.background},
});
