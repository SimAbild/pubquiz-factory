import {StyleSheet} from 'react-native';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import {Stack} from 'expo-router';
import {STACK_SCREEN_OPTIONS} from '@/shared/logic/navigationConstants';

export default function RootLayout() {
    return (
        <GestureHandlerRootView style={styles.root}>
            <Stack screenOptions={STACK_SCREEN_OPTIONS}>
                <Stack.Screen name="(tabs)" options={{headerShown: false}} />
                <Stack.Screen name="quiz/[id]/index" />
                <Stack.Screen name="quiz/[id]/reviews" />
                <Stack.Screen name="log-quiz" />
            </Stack>
        </GestureHandlerRootView>
    );
}

const styles = StyleSheet.create({
    root: {flex: 1},
});
