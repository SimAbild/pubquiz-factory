import {Stack} from 'expo-router';
import {STACK_SCREEN_OPTIONS} from '../../../constants/navigation';

export default function LogbookLayout() {
    return (
        <Stack screenOptions={STACK_SCREEN_OPTIONS}>
            <Stack.Screen name="index" options={{headerShown: false}} />
            <Stack.Screen name="[entryId]" />
        </Stack>
    );
}
