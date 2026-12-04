import {Tabs} from 'expo-router';
import {Ionicons} from '@expo/vector-icons';
import {COLORS} from '../../constants/colors';
import {TAB_ICONS} from '../../constants/navigation';

export default function TabsLayout() {
    return (
        <Tabs
            screenOptions={({route}) => ({
                headerShown: false,
                tabBarActiveTintColor: COLORS.primary,
                tabBarInactiveTintColor: COLORS.mutedText,
                tabBarStyle: {backgroundColor: COLORS.surface},
                tabBarIcon: ({color, size}) => <Ionicons name={TAB_ICONS[route.name]} size={size} color={color} />,
            })}
        >
            <Tabs.Screen name="index" options={{title: 'All'}} />
            <Tabs.Screen name="calendar" options={{title: 'Calendar'}} />
            <Tabs.Screen name="map" options={{title: 'Map'}} />
            <Tabs.Screen name="logbook" options={{title: 'Logbook'}} />
        </Tabs>
    );
}
