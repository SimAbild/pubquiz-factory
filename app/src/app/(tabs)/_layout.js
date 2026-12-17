import {Tabs} from 'expo-router';
import {Ionicons} from '@expo/vector-icons';
import {COLORS} from '@/shared/logic/themeConstants';

const TAB_ICONS = {
    index: 'list',
    calendar: 'calendar-outline',
    map: 'location-outline',
    logbook: 'book-outline',
};

export default function TabsLayout() {
    return (
        <Tabs
            screenOptions={({route}) => ({
                headerShown: false,
                tabBarActiveTintColor: COLORS.primary,
                tabBarInactiveTintColor: COLORS.mutedText,
                tabBarStyle: {backgroundColor: COLORS.surface},
                tabBarIcon: ({color, size}) => (
                    <Ionicons name={TAB_ICONS[route.name]} size={size} color={color} />
                ),
            })}
        >
            <Tabs.Screen name="index" options={{title: 'Quizzes'}} />
            <Tabs.Screen name="calendar" options={{title: 'Calendar'}} />
            <Tabs.Screen name="map" options={{title: 'Map'}} />
            <Tabs.Screen name="logbook" options={{title: 'Logbook'}} />
        </Tabs>
    );
}
