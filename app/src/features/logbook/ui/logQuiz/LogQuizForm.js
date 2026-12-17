import {ScrollView, StyleSheet, Text, View} from 'react-native';
import useLogQuizForm from '@/features/logbook/hooks/useLogQuizForm';
import DateField from '@/features/logbook/ui/logQuiz/DateField';
import PhotoGrid from '@/features/logbook/ui/PhotoGrid';
import QuizField from '@/features/logbook/ui/logQuiz/QuizField';
import StarRatingPicker from '@/features/logbook/ui/logQuiz/StarRatingPicker';
import {COLORS, SCREEN_PADDING} from '@/shared/logic/themeConstants';
import Button from '@/shared/ui/Button';
import FieldLabel from '@/shared/ui/FieldLabel';
import ScreenTitle from '@/shared/ui/ScreenTitle';
import TextField from '@/shared/ui/TextField';

const MAX_PLACEMENT_DIGITS = 3;
const MAX_QUIZ_NAME_LENGTH = 100;
const MAX_TEAM_NAME_LENGTH = 60;
const MAX_REVIEW_LENGTH = 1000;

export default function LogQuizForm({userId, initialQuizId, onSaved}) {
    const logQuizForm = useLogQuizForm({userId, initialQuizId, onSaved});
    const {fields, changeField} = logQuizForm;

    return (
        <ScrollView
            style={styles.screen}
            contentContainerStyle={styles.form}
            keyboardShouldPersistTaps="handled"
            automaticallyAdjustKeyboardInsets
        >
            <ScreenTitle title="Log a quiz" />
            <QuizField
                quizzes={logQuizForm.quizzes}
                selectedQuiz={logQuizForm.selectedQuiz}
                isNamingOwnQuiz={logQuizForm.isNamingOwnQuiz}
                dropdownText={logQuizForm.quizDropdownText}
                onSelectQuiz={logQuizForm.selectQuizAndLatestDate}
                onSelectOwnQuiz={logQuizForm.selectNameYourOwn}
            />
            {logQuizForm.isNamingOwnQuiz && (
                <TextField
                    label="Quiz name"
                    placeholder="Which quiz was it?"
                    value={fields.ownQuizName}
                    onChangeText={(ownQuizName) => changeField('ownQuizName', ownQuizName)}
                    maxLength={MAX_QUIZ_NAME_LENGTH}
                />
            )}
            <DateField
                date={fields.date}
                recentQuizDates={logQuizForm.recentQuizDates}
                quizDays={logQuizForm.selectedQuizDays}
                onChangeDate={(date) => changeField('date', date)}
            />
            <View style={styles.row}>
                <TextField
                    label="Placement"
                    placeholder="Optional"
                    value={fields.placement}
                    onChangeText={(placement) => changeField('placement', placement)}
                    keyboardType="number-pad"
                    maxLength={MAX_PLACEMENT_DIGITS}
                    style={styles.halfWidth}
                />
                <TextField
                    label="Team name"
                    placeholder="Your team"
                    value={fields.teamName}
                    onChangeText={(teamName) => changeField('teamName', teamName)}
                    maxLength={MAX_TEAM_NAME_LENGTH}
                    style={styles.halfWidth}
                />
            </View>
            <View style={styles.field}>
                <FieldLabel text="Rating" />
                <StarRatingPicker
                    rating={fields.rating}
                    onChangeRating={(rating) => changeField('rating', rating)}
                />
                {!logQuizForm.isNamingOwnQuiz && (
                    <Text style={styles.hint}>Your rating counts towards the quiz’s average.</Text>
                )}
            </View>
            <TextField
                label="Review (optional)"
                placeholder="How was the quiz? Others can read this under Reviews."
                value={fields.review}
                onChangeText={(review) => changeField('review', review)}
                maxLength={MAX_REVIEW_LENGTH}
                multiline
                inputStyle={styles.reviewInput}
            />
            <PhotoGrid
                photoUris={logQuizForm.photoUris}
                isUploading={logQuizForm.isSaving}
                isPicking={logQuizForm.isPickingPhotos}
                onAddPhotos={logQuizForm.pickAndAddPhotos}
                onRemovePhoto={logQuizForm.removePickedPhoto}
            />
            {logQuizForm.error && <Text style={styles.error}>{logQuizForm.error}</Text>}
            <Button
                title={logQuizForm.isSaving ? 'Saving…' : 'Save to logbook'}
                onPress={logQuizForm.validateAndSaveLog}
                isDisabled={logQuizForm.isSaving || logQuizForm.isPickingPhotos}
            />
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
