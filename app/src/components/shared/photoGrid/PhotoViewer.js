import {Modal, StyleSheet, useWindowDimensions, View} from 'react-native';
import {Image} from 'expo-image';
import {StatusBar} from 'expo-status-bar';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import RoundCloseButton from '@/components/shared/RoundCloseButton';
import {COLORS} from '@/constants/colors';
import {SCREEN_PADDING} from '@/constants/layout';

const CLOSE_BUTTON_SIZE = 36;

export default function PhotoViewer({photoUrl, onClose}) {
    const {width, height} = useWindowDimensions();
    const insets = useSafeAreaInsets();
    const isVisible = photoUrl !== null;

    return (
        <Modal visible={isVisible} animationType="fade" onRequestClose={onClose} statusBarTranslucent>
            <View style={styles.screen}>
                {isVisible && <StatusBar style="light" />}
                {isVisible && <Image source={{uri: photoUrl}} style={{width, height}} contentFit="contain" />}
                <RoundCloseButton
                    size={CLOSE_BUTTON_SIZE}
                    onPress={onClose}
                    accessibilityLabel="Close photo"
                    style={[styles.closeButton, {top: insets.top + SCREEN_PADDING / 2}]}
                />
            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    screen: {flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: COLORS.photoViewer},
    closeButton: {position: 'absolute', right: SCREEN_PADDING},
});
