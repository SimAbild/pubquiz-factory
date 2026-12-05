import {Modal, StyleSheet, useWindowDimensions, View} from 'react-native';
import {Image} from 'expo-image';
import {StatusBar} from 'expo-status-bar';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import RoundCloseButton from '@/features/logbook/ui/RoundCloseButton';
import {COLORS, SCREEN_PADDING} from '@/shared/logic/themeConstants';

const CLOSE_BUTTON_SIZE = 36;

export default function PhotoViewer({photoUri, onClose}) {
    const {width, height} = useWindowDimensions();
    const insets = useSafeAreaInsets();
    const isVisible = photoUri !== null;

    return (
        <Modal visible={isVisible} animationType="fade" onRequestClose={onClose} statusBarTranslucent>
            <View style={styles.screen}>
                {isVisible && <StatusBar style="light" />}
                {isVisible && <Image source={{uri: photoUri}} style={{width, height}} contentFit="contain" />}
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
