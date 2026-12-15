import {useRef} from 'react';
import {Alert, StyleSheet, View} from 'react-native';
import ReanimatedSwipeable from 'react-native-gesture-handler/ReanimatedSwipeable';
import {Ionicons} from '@expo/vector-icons';
import {getDeleteErrorMessage} from '@/shared/logic/deleteFormatting';
import {COLORS} from '@/shared/logic/themeConstants';

const DELETE_ACTION_WIDTH = 88;
const DELETE_ICON_SIZE = 26;

export default function SwipeToDeleteRow({confirmationTexts, onDelete, children}) {
    const swipeableRef = useRef(null);

    function closeRow() {
        swipeableRef.current?.close();
    }

    async function deleteRowOrShowError() {
        try {
            await onDelete();
        } catch (deleteError) {
            console.warn('Could not delete', deleteError);
            closeRow();
            Alert.alert(getDeleteErrorMessage(deleteError));
        }
    }

    function handleSwipeOpen() {
        Alert.alert(confirmationTexts.title, confirmationTexts.message, [
            {text: 'Cancel', style: 'cancel', onPress: closeRow},
            {text: 'Yes, delete', style: 'destructive', onPress: deleteRowOrShowError},
        ]);
    }

    return (
        <ReanimatedSwipeable
            ref={swipeableRef}
            renderRightActions={renderDeleteAction}
            rightThreshold={DELETE_ACTION_WIDTH / 2}
            overshootRight={false}
            onSwipeableOpen={handleSwipeOpen}
        >
            {children}
        </ReanimatedSwipeable>
    );
}

function renderDeleteAction() {
    return (
        <View style={styles.deleteAction}>
            <Ionicons name="trash-outline" size={DELETE_ICON_SIZE} color={COLORS.onPrimary} />
        </View>
    );
}

const styles = StyleSheet.create({
    deleteAction: {
        width: DELETE_ACTION_WIDTH,
        marginLeft: 10,
        borderRadius: 16,
        backgroundColor: COLORS.error,
        alignItems: 'center',
        justifyContent: 'center',
    },
});
