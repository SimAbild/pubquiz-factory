import {ScrollView, StyleSheet} from 'react-native';
import {SCREEN_PADDING} from '@/shared/logic/themeConstants';

export default function ChipRow({children}) {
    return (
        <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.scroller}
            contentContainerStyle={styles.chips}
        >
            {children}
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    scroller: {marginHorizontal: -SCREEN_PADDING},
    chips: {gap: 8, paddingHorizontal: SCREEN_PADDING},
});
