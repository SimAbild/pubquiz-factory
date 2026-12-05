import {ScrollView, StyleSheet, Text, View} from 'react-native';
import DateField from '@/components/logQuiz/DateField';
import QuizField from '@/components/logQuiz/QuizField';
import StarRating from '@/components/logQuiz/StarRating';
import Button from '@/components/shared/Button';
import FieldLabel from '@/components/shared/FieldLabel';
import PhotoGrid from '@/components/shared/PhotoGrid';
import ScreenTitle from '@/components/shared/ScreenTitle';
import TextField from '@/components/shared/TextField';
import {COLORS} from '@/constants/colors';
import {SCREEN_PADDING} from '@/constants/layout';
import {
    MAX_PLACEMENT_LENGTH,
    MAX_QUIZ_NAME_LENGTH,
    MAX_REVIEW_LENGTH,
    MAX_TEAM_NAME_LENGTH,
} from '@/constants/logbook';
import useLogQuizForm from '@/hooks/useLogQuizForm';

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
                quizDays={form.selectedQuiz?.days ?? []}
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
                <StarRating rating={fields.rating} onChangeRating={(rating) => changeField('rating', rating)} />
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
