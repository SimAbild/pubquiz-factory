import {Stack} from 'expo-router';
import {STACK_SCREEN_OPTIONS} from '../constants/navigation';

export default function RootLayout() {
    return (
        <Stack screenOptions={STACK_SCREEN_OPTIONS}>
            <Stack.Screen name="(tabs)" options={{headerShown: false}} />
            <Stack.Screen name="quiz/[id]/index" />
            <Stack.Screen name="quiz/[id]/reviews" />
            <Stack.Screen name="log-quiz" />
        </Stack>
    );
}
