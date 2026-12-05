import {Linking, Platform} from 'react-native';
import {getDirectionsDestination} from '@/features/quizzes/logic/quizCatalog';

export function openWebsite(url) {
    return Linking.openURL(url);
}

export function openDirectionsInMapsApp(quiz) {
    const destination = encodeURIComponent(getDirectionsDestination(quiz));
    const directionsUrl = Platform.OS === 'ios'
        ? `http://maps.apple.com/?daddr=${destination}`
        : `https://www.google.com/maps/dir/?api=1&destination=${destination}`;
    return Linking.openURL(directionsUrl);
}
