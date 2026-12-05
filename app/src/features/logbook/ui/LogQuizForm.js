import {ScrollView, StyleSheet, Text, View} from 'react-native';
import useLogQuizForm from '@/features/logbook/logic/useLogQuizForm';
import DateField from '@/features/logbook/ui/DateField';
import PhotoGrid from '@/features/logbook/ui/PhotoGrid';
import QuizField from '@/features/logbook/ui/QuizField';
import StarRatingPicker from '@/features/logbook/ui/StarRatingPicker';
import {COLORS, SCREEN_PADDING} from '@/shared/logic/themeConstants';
import Button from '@/shared/ui/Button';
import FieldLabel from '@/shared/ui/FieldLabel';
import ScreenTitle from '@/shared/ui/ScreenTitle';
import TextField from '@/shared/ui/TextField';

const MAX_PLACEMENT_LENGTH = 3;
const MAX_QUIZ_NAME_LENGTH = 100;
const MAX_TEAM_NAME_LENGTH = 60;
const MAX_REVIEW_LENGTH = 1000;

export default function LogQuizForm({userId, initialQuizId, onSaved}) {
    const form = useLogQuizForm({userId, initialQuizId, onSaved});
    const {fields, changeField} = form;

    return (
        <ScrollView
            style={styles.screen}
            contentContainerStyle={styles.form}
            keyboardShouldPersistTaps="handled"
            automaticallyAdjustKeyboardInsets
        >
            <ScreenTitle title="Log a quiz" />
            <QuizField
                quizzes={form.quizzes}
                selectedQuiz={form.selectedQuiz}
                isNamingOwnQuiz={form.isNamingOwnQuiz}
                dropdownText={form.quizDropdownText}
                onSelectQuiz={form.selectQuiz}
                onSelectOwnQuiz={form.selectOwnQuiz}
            />
            {form.isNamingOwnQuiz && (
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
                quizDates={form.quizDates}
                quizDays={form.selectedQuizDays}
                onChangeDate={(date) => changeField('date', date)}
            />
            <View style={styles.row}>
                <TextField
                    label="Placement"
                    placeholder="Optional"
                    value={fields.placement}
                    onChangeText={(placement) => changeField('placement', placement)}
                    keyboardType="number-pad"
                    maxLength={MAX_PLACEMENT_LENGTH}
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
                <StarRatingPicker rating={fields.rating} onChangeRating={(rating) => changeField('rating', rating)} />
                {!form.isNamingOwnQuiz && <Text style={styles.hint}>Your rating counts towards the quiz’s average.</Text>}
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
                photoUrls={form.photoUris}
                isUploading={form.isSaving}
                onAddPhotos={form.addPhotos}
                onRemovePhoto={form.removePhoto}
            />
            {form.error && <Text style={styles.error}>{form.error}</Text>}
            <Button title={form.isSaving ? 'Saving…' : 'Save to logbook'} onPress={form.save} isDisabled={form.isSaving} />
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
