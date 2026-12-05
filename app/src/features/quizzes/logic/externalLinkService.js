import {Linking, Platform} from 'react-native';
import {getDestination} from '@/features/quizzes/logic/quizRules';

export function openWebsite(url) {
    return Linking.openURL(url);
}

export function openDirections(quiz) {
    const destination = encodeURIComponent(getDestination(quiz));
    const directionsUrl = Platform.OS === 'ios'
        ? `http://maps.apple.com/?daddr=${destination}`
        : `https://www.google.com/maps/dir/?api=1&destination=${destination}`;
    return Linking.openURL(directionsUrl);
}
