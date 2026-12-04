import {useState} from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {router} from 'expo-router';
import {COLORS} from '../../constants/colors';
import {SCREEN_PADDING} from '../../constants/layout';
import {
    MAX_PLACEMENT_LENGTH,
    MAX_QUIZ_NAME_LENGTH,
    MAX_REVIEW_LENGTH,
    MAX_TEAM_NAME_LENGTH,
} from '../../constants/logbook';
import {saveLogEntry} from '../../services/logbook';
import {getAllQuizzes} from '../../services/quizzes';
import {createLogEntry, getSaveErrorMessage, validateLogEntry} from '../../utils/logEntry';
import {getQuizById, sortQuizzesByName} from '../../utils/quizzes';
import Button from '../shared/Button';
import FieldLabel from '../shared/FieldLabel';
import ScreenTitle from '../shared/ScreenTitle';
import TextField from '../shared/TextField';
import DatePicker from './DatePicker';
import QuizField from './QuizField';
import StarRating from './StarRating';

export default function LogQuizForm({userId, initialQuizId}) {
    const quizzes = sortQuizzesByName(getAllQuizzes());
    const [selectedQuizId, setSelectedQuizId] = useState(initialQuizId);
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
            await saveLogEntry(userId, entry);
            router.back();
        } catch (saveError) {
            console.warn('Could not save log entry', saveError);
            setError(getSaveErrorMessage(saveError));
            setIsSaving(false);
        }
    }

    return (
        <ScrollView
            style={styles.screen}
            contentContainerStyle={styles.form}
            keyboardShouldPersistTaps="handled"
            automaticallyAdjustKeyboardInsets
        >
            <ScreenTitle title="Log a quiz" />
            <QuizField
                quizzes={quizzes}
                selectedQuiz={selectedQuiz}
                isNamingOwnQuiz={isNamingOwnQuiz}
                onSelectQuiz={handleSelectQuiz}
                onSelectOwnQuiz={handleSelectOwnQuiz}
            />
            {isNamingOwnQuiz && (
                <TextField
                    label="Quiz name"
                    placeholder="Which quiz was it?"
                    value={ownQuizName}
                    onChangeText={setOwnQuizName}
                    maxLength={MAX_QUIZ_NAME_LENGTH}
                />
            )}
            <View style={styles.row}>
                <View style={[styles.field, styles.halfWidth]}>
                    <FieldLabel text="Date" />
                    <DatePicker date={date} onChangeDate={setDate} />
                </View>
                <TextField
                    label="Placement"
                    placeholder="Optional"
                    value={placement}
                    onChangeText={setPlacement}
                    keyboardType="number-pad"
                    maxLength={MAX_PLACEMENT_LENGTH}
                    style={styles.halfWidth}
                />
            </View>
            <TextField
                label="Team name"
                placeholder="Your team"
                value={teamName}
                onChangeText={setTeamName}
                maxLength={MAX_TEAM_NAME_LENGTH}
            />
            <View style={styles.field}>
                <FieldLabel text="Rating" />
                <StarRating rating={rating} onChangeRating={setRating} />
                {!isNamingOwnQuiz && <Text style={styles.hint}>Your rating counts towards the quiz’s average.</Text>}
            </View>
            <TextField
                label="Review (optional)"
                placeholder="How was the quiz? Others can read this under Reviews."
                value={review}
                onChangeText={setReview}
                maxLength={MAX_REVIEW_LENGTH}
                multiline
                inputStyle={styles.reviewInput}
            />
            {error && <Text style={styles.error}>{error}</Text>}
            <Button title={isSaving ? 'Saving…' : 'Save to logbook'} onPress={handleSave} isDisabled={isSaving} />
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    screen: {flex: 1, backgroundColor: COLORS.background},
    form: {padding: SCREEN_PADDING, gap: 16},
    row: {flexDirection: 'row', gap: 12},
    field: {gap: 6},
    halfWidth: {flex: 1},
    hint: {fontSize: 12, color: COLORS.mutedText},
    reviewInput: {minHeight: 80, textAlignVertical: 'top'},
    error: {color: COLORS.error},
});
