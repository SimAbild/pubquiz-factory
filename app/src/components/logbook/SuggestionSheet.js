import {ActivityIndicator, StyleSheet, Text, View} from 'react-native';
import {COLORS} from '../../constants/colors';
import {MIN_ENTRIES_FOR_SUGGESTION, SUGGESTION_STATUS} from '../../constants/logbook';
import {TAG_COLORS} from '../../constants/tags';
import {formatShortDayList, formatTime} from '../../utils/format';
import {getQuizTitle, getStreetAddress} from '../../utils/quizzes';
import BottomSheet from '../shared/BottomSheet';
import Button from '../shared/Button';
import TagList from '../shared/TagList';

export default function SuggestionSheet({status, suggestion, entryCount, actions}) {
    return (
        <BottomSheet isVisible={status !== SUGGESTION_STATUS.closed} onClose={actions.close}>
            {status === SUGGESTION_STATUS.notEnoughEntries && (
                <NotEnoughEntries entryCount={entryCount} onLogQuiz={actions.logQuiz} onClose={actions.close} />
            )}
            {status === SUGGESTION_STATUS.loading && <Loading />}
            {status === SUGGESTION_STATUS.found && (
                <FoundSuggestion suggestion={suggestion} onSeeQuiz={actions.seeQuiz} onAnotherOne={actions.showAnother} />
            )}
            {status === SUGGESTION_STATUS.noneLeft && <NoneLeft onClose={actions.close} />}
            {status === SUGGESTION_STATUS.error && <SuggestionError onRetry={actions.retry} />}
        </BottomSheet>
    );
}

function SheetHeading({text}) {
    return <Text style={styles.heading}>✨  {text}</Text>;
}

function FoundSuggestion({suggestion, onSeeQuiz, onAnotherOne}) {
    const {quiz, matchPercent} = suggestion;
    const streetAddress = getStreetAddress(quiz);
    return (
        <>
            <SheetHeading text="We think you'll like" />
            <View style={styles.quiz}>
                <Text style={styles.quizTitle}>{getQuizTitle(quiz)}</Text>
                <Text style={styles.quizDetails}>
                    {formatShortDayList(quiz.days)} {formatTime(quiz.startTime)}
                    {streetAddress && ` · ${streetAddress}`}
                </Text>
            </View>
            <TagList tags={quiz.tags} />
            <Text style={styles.match}>{matchPercent}% match</Text>
            <Button title="See quiz" onPress={() => onSeeQuiz(quiz.id)} />
            <Button title="Another one" variant="accent" onPress={onAnotherOne} />
        </>
    );
}

function NotEnoughEntries({entryCount, onLogQuiz, onClose}) {
    return (
        <>
            <SheetHeading text="Suggest" />
            <Text style={styles.message}>Log {MIN_ENTRIES_FOR_SUGGESTION} quizzes to get a suggestion</Text>
            <Text style={styles.progress}>{entryCount} of {MIN_ENTRIES_FOR_SUGGESTION} logged</Text>
            <Button title="+ Log a quiz" onPress={onLogQuiz} />
            <Button title="Close" variant="secondary" onPress={onClose} />
        </>
    );
}

function Loading() {
    return (
        <View style={styles.centered}>
            <ActivityIndicator color={COLORS.primary} />
            <Text style={styles.message}>Finding a quiz…</Text>
        </View>
    );
}

function NoneLeft({onClose}) {
    return (
        <>
            <SheetHeading text="Suggest" />
            <Text style={styles.message}>You have seen every quiz we can suggest right now.</Text>
            <Button title="Close" variant="secondary" onPress={onClose} />
        </>
    );
}

function SuggestionError({onRetry}) {
    return (
        <>
            <Text style={styles.message}>Couldn&apos;t get a suggestion.</Text>
            <Button title="Try again" onPress={onRetry} />
        </>
    );
}

const styles = StyleSheet.create({
    heading: {fontSize: 18, fontWeight: '700', color: COLORS.text},
    quiz: {gap: 4},
    quizTitle: {fontSize: 24, fontWeight: '700', color: COLORS.text},
    quizDetails: {fontSize: 15, color: COLORS.mutedText},
    match: {
        alignSelf: 'flex-start',
        fontSize: 15,
        fontWeight: '700',
        color: TAG_COLORS.peach.text,
        backgroundColor: TAG_COLORS.peach.background,
        borderRadius: 12,
        overflow: 'hidden',
        paddingHorizontal: 14,
        paddingVertical: 8,
    },
    message: {fontSize: 16, color: COLORS.text},
    progress: {fontSize: 14, color: COLORS.mutedText},
    centered: {alignItems: 'center', gap: 10, paddingVertical: 24},
});
