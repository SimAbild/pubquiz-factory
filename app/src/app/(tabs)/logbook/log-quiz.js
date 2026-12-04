import {useState} from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {router} from 'expo-router';
import {auth} from '../../../services/firebase';
import {getAllQuizzes} from '../../../services/quizzes';
import {saveLogEntry} from '../../../services/logbook';
import {getQuizById, sortQuizzesByName} from '../../../utils/quizzes';
import {createLogEntry, getSaveErrorMessage, validateLogEntry} from '../../../utils/logEntry';
import {COLORS} from '../../../constants/colors';
import QuizField from '../../../components/logQuiz/QuizField';
import QuizNameField from '../../../components/logQuiz/QuizNameField';
import DateField from '../../../components/logQuiz/DateField';
import PlacementField from '../../../components/logQuiz/PlacementField';
import TeamNameField from '../../../components/logQuiz/TeamNameField';
import RatingField from '../../../components/logQuiz/RatingField';
import ReviewField from '../../../components/logQuiz/ReviewField';
import SaveButton from '../../../components/logQuiz/SaveButton';

export default function LogQuizScreen() {
    const quizzes = sortQuizzesByName(getAllQuizzes());
    const [selectedQuizId, setSelectedQuizId] = useState(null);
    const [isNamingOwnQuiz, setIsNamingOwnQuiz] = useState(false);
    const [ownQuizName, setOwnQuizName] = useState('');
    const [date, setDate] = useState(new Date());
    const [placement, setPlacement] = useState('');
    const [teamName, setTeamName] = useState('');
    const [rating, setRating] = useState(null);
    const [review, setReview] = useState('');
    const [error, setError] = useState(null);
    const [isSaving, setIsSaving] = useState(false);

    const selectedQuiz = getQuizById(quizzes, selectedQuizId);

    function handleSelectQuiz(quizId) {
        setSelectedQuizId(quizId);
        setIsNamingOwnQuiz(false);
    }

    function handleSelectOwnQuiz() {
        setSelectedQuizId(null);
        setIsNamingOwnQuiz(true);
    }

    async function handleSave() {
        const entry = createLogEntry({quiz: selectedQuiz, ownQuizName, date, placement, teamName, rating, review});
        const validationError = validateLogEntry(entry);
        if (validationError) {
            setError(validationError);
            return;
        }

        setError(null);
        setIsSaving(true);
        try {
            await saveLogEntry(auth.currentUser.uid, entry);
            router.back();
        } catch (saveError) {
            console.warn('Could not save log entry', saveError);
            setError(getSaveErrorMessage(saveError));
            setIsSaving(false);
        }
    }

    return (
        <ScrollView
            contentContainerStyle={styles.form}
            keyboardShouldPersistTaps="handled"
            automaticallyAdjustKeyboardInsets
        >
            <QuizField
                quizzes={quizzes}
                selectedQuiz={selectedQuiz}
                isNamingOwnQuiz={isNamingOwnQuiz}
                onSelectQuiz={handleSelectQuiz}
                onSelectOwnQuiz={handleSelectOwnQuiz}
            />
            {isNamingOwnQuiz && <QuizNameField quizName={ownQuizName} onChangeQuizName={setOwnQuizName} />}
            <View style={styles.row}>
                <DateField date={date} onChangeDate={setDate} />
                <PlacementField placement={placement} onChangePlacement={setPlacement} />
            </View>
            <TeamNameField teamName={teamName} onChangeTeamName={setTeamName} />
            <RatingField rating={rating} onChangeRating={setRating} isCountedInAverage={!isNamingOwnQuiz} />
            <ReviewField review={review} onChangeReview={setReview} />
            {error && <Text style={styles.error}>{error}</Text>}
            <SaveButton isSaving={isSaving} onPress={handleSave} />
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    form: {padding: 16, gap: 16},
    row: {flexDirection: 'row', gap: 12},
    error: {color: COLORS.error},
});
