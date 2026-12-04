import {Stack} from 'expo-router';

export default function LogbookLayout() {
    return (
        <Stack screenOptions={{ headerTransparent: false }}>
            <Stack.Screen name="index" options={{ title: 'Logbook' }} />
            <Stack.Screen name="[entryId]" options={{ title: 'Entry' }} />
            <Stack.Screen name="log-quiz" options={{ title: 'Log a quiz' }} />
        </Stack>
    );
}
