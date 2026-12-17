import {useState} from 'react';
import {StyleSheet, View} from 'react-native';
import MapView, {Marker} from 'react-native-maps';
import {SafeAreaView} from 'react-native-safe-area-context';
import {router} from 'expo-router';
import {openDirectionsInMapsApp} from '@/features/quizzes/api/externalLinkService';
import {getAllQuizzes, getQuizById, getQuizzesWithLocation} from '@/features/quizzes/logic/quizCatalog';
import {getQuizzesOnDaySortedByTime} from '@/features/quizzes/logic/quizSchedule';
import MapDayHeader from '@/features/quizzes/ui/map/MapDayHeader';
import QuizMapCard from '@/features/quizzes/ui/map/QuizMapCard';
import {getTodayName} from '@/shared/logic/weekDates';
import {getQuizRoute} from '@/shared/logic/routes';
import {COLORS, SCREEN_PADDING} from '@/shared/logic/themeConstants';

const MARKER_PRESS_ACTION = 'marker-press';

const COPENHAGEN_REGION = {
    latitude: 55.6761,
    longitude: 12.5683,
    latitudeDelta: 0.06,
    longitudeDelta: 0.06,
};

export default function MapScreen() {
    const quizzes = getAllQuizzes();
    const [selectedDayName, setSelectedDayName] = useState(getTodayName());
    const [selectedQuizId, setSelectedQuizId] = useState(null);

    const quizzesOnMap = getQuizzesWithLocation(getQuizzesOnDaySortedByTime(quizzes, selectedDayName));
    const selectedQuiz = getQuizById(quizzesOnMap, selectedQuizId);

    function handleChangeDay(dayName) {
        setSelectedDayName(dayName);
        setSelectedQuizId(null);
    }

    function handlePressMap(event) {
        if (event.nativeEvent.action !== MARKER_PRESS_ACTION) {
            setSelectedQuizId(null);
        }
    }

    return (
        <View style={styles.screen}>
            <MapView
                style={StyleSheet.absoluteFill}
                initialRegion={COPENHAGEN_REGION}
                onPress={handlePressMap}
            >
                {quizzesOnMap.map((quiz) => {
                    const isSelected = quiz.id === selectedQuizId;
                    return (
                        <Marker
                            key={`${quiz.id}-${isSelected}`}
                            coordinate={{latitude: quiz.latitude, longitude: quiz.longitude}}
                            pinColor={isSelected ? COLORS.primary : COLORS.mapPin}
                            onPress={() => setSelectedQuizId(quiz.id)}
                        />
                    );
                })}
            </MapView>
            <SafeAreaView edges={['top']} style={styles.header}>
                <MapDayHeader
                    dayName={selectedDayName}
                    quizCount={quizzesOnMap.length}
                    onChangeDay={handleChangeDay}
                />
            </SafeAreaView>
            {selectedQuiz && (
                <QuizMapCard
                    quiz={selectedQuiz}
                    onPressDetails={() => router.push(getQuizRoute(selectedQuiz.id))}
                    onPressDirections={() => openDirectionsInMapsApp(selectedQuiz)}
                />
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    screen: {flex: 1},
    header: {paddingHorizontal: SCREEN_PADDING, paddingTop: 8},
});
