import {useState} from 'react';
import {StyleSheet, View} from 'react-native';
import MapView, {Marker} from 'react-native-maps';
import {SafeAreaView} from 'react-native-safe-area-context';
import {router} from 'expo-router';
import {COLORS} from '../../constants/colors';
import {SCREEN_PADDING} from '../../constants/layout';
import {COPENHAGEN_REGION} from '../../constants/map';
import {getAllQuizzes} from '../../services/quizzes';
import {openDirections} from '../../services/externalLinks';
import {getTodayName} from '../../utils/days';
import {getQuizById, getQuizzesForDay, getQuizzesWithLocation} from '../../utils/quizzes';
import {getQuizRoute} from '../../utils/routes';
import MapDayHeader from '../../components/map/MapDayHeader';
import QuizMapCard from '../../components/map/QuizMapCard';

const MARKER_PRESS_ACTION = 'marker-press';

export default function MapScreen() {
    const quizzes = getAllQuizzes();
    const [selectedDay, setSelectedDay] = useState(getTodayName());
    const [selectedQuizId, setSelectedQuizId] = useState(null);

    const quizzesOnMap = getQuizzesWithLocation(getQuizzesForDay(quizzes, selectedDay));
    const selectedQuiz = getQuizById(quizzesOnMap, selectedQuizId);

    function handleChangeDay(day) {
        setSelectedDay(day);
        setSelectedQuizId(null);
    }

    function handlePressMap(event) {
        if (event.nativeEvent.action !== MARKER_PRESS_ACTION) {
            setSelectedQuizId(null);
        }
    }

    return (
        <View style={styles.screen}>
            <MapView style={StyleSheet.absoluteFill} initialRegion={COPENHAGEN_REGION} onPress={handlePressMap}>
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
                <MapDayHeader day={selectedDay} quizCount={quizzesOnMap.length} onChangeDay={handleChangeDay} />
            </SafeAreaView>
            {selectedQuiz && (
                <QuizMapCard
                    quiz={selectedQuiz}
                    onPressDetails={() => router.push(getQuizRoute(selectedQuiz.id))}
                    onPressDirections={() => openDirections(selectedQuiz)}
                />
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    screen: {flex: 1},
    header: {paddingHorizontal: SCREEN_PADDING, paddingTop: 8},
});
