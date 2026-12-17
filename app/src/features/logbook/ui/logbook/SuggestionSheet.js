import {ActivityIndicator, StyleSheet, Text, View} from 'react-native';
import {MIN_LOGS_FOR_SUGGESTION, SUGGESTION_STATUS} from '@/features/logbook/logic/logbookConstants';
import {getQuizTitle, getStreetAddress} from '@/features/quizzes/logic/quizCatalog';
import {formatStartTime} from '@/features/quizzes/logic/quizFormatting';
import {formatShortDayList} from '@/shared/logic/dateFormatting';
import {TAG_COLORS} from '@/shared/logic/tagColors';
import {COLORS} from '@/shared/logic/themeConstants';
import BottomSheet from '@/shared/ui/BottomSheet';
import Button from '@/shared/ui/Button';
import TagList from '@/shared/ui/TagList';

export default function SuggestionSheet({status, foundSuggestion, logCount, actions}) {
    return (
        <BottomSheet isVisible={status !== SUGGESTION_STATUS.closed} onClose={actions.onClose}>
            {status === SUGGESTION_STATUS.notEnoughLogsForSuggestion && (
                <NotEnoughLogsForSuggestion
                    logCount={logCount}
                    onLogQuiz={actions.onLogQuiz}
                    onClose={actions.onClose}
                />
            )}
            {status === SUGGESTION_STATUS.loading && <LoadingSuggestion />}
            {status === SUGGESTION_STATUS.found && (
                <FoundSuggestion
                    suggestion={foundSuggestion}
                    onSeeQuiz={actions.onSeeQuiz}
                    onShowAnotherSuggestion={actions.onShowAnotherSuggestion}
                />
            )}
            {status === SUGGESTION_STATUS.noSuggestionsLeft && (
                <NoSuggestionsLeft onClose={actions.onClose} />
            )}
            {status === SUGGESTION_STATUS.error && <SuggestionError onRetry={actions.onRetrySuggestion} />}
        </BottomSheet>
    );
}

function NotEnoughLogsForSuggestion({logCount, onLogQuiz, onClose}) {
    return (
        <>
            <SuggestionHeading text="Suggest" />
            <SuggestionMessage text={`Log ${MIN_LOGS_FOR_SUGGESTION} quizzes to get a suggestion`} />
            <Text style={styles.progress}>
                {logCount} of {MIN_LOGS_FOR_SUGGESTION} logged
            </Text>
            <Button title="+ Log a quiz" onPress={onLogQuiz} />
            <Button title="Close" variant="secondary" onPress={onClose} />
        </>
    );
}

function LoadingSuggestion() {
    return (
        <View style={styles.centered}>
            <ActivityIndicator color={COLORS.primary} />
            <SuggestionMessage text="Finding a quiz…" />
        </View>
    );
}

function FoundSuggestion({suggestion, onSeeQuiz, onShowAnotherSuggestion}) {
    const {quiz, matchPercent} = suggestion;
    const streetAddress = getStreetAddress(quiz);
    return (
        <>
            <SuggestionHeading text="We think you'll like" />
            <View style={styles.quiz}>
                <Text style={styles.quizTitle}>{getQuizTitle(quiz)}</Text>
                <Text style={styles.quizDetails}>
                    {formatShortDayList(quiz.days)} {formatStartTime(quiz.startTime)}
                    {streetAddress && ` · ${streetAddress}`}
                </Text>
            </View>
            <TagList tags={quiz.tags} />
            <Text style={styles.match}>{matchPercent}% match</Text>
            <Button title="See quiz" onPress={() => onSeeQuiz(quiz.id)} />
            <Button title="Another one" variant="accent" onPress={onShowAnotherSuggestion} />
        </>
    );
}

function NoSuggestionsLeft({onClose}) {
    return (
        <>
            <SuggestionHeading text="Suggest" />
            <SuggestionMessage text="You have seen every quiz we can suggest right now." />
            <Button title="Close" variant="secondary" onPress={onClose} />
        </>
    );
}

function SuggestionError({onRetry}) {
    return (
        <>
            <SuggestionMessage text="Couldn't get a suggestion." />
            <Button title="Try again" onPress={onRetry} />
        </>
    );
}

function SuggestionHeading({text}) {
    return <Text style={styles.heading}>✨ {text}</Text>;
}

function SuggestionMessage({text}) {
    return <Text style={styles.message}>{text}</Text>;
}

const styles = StyleSheet.create({
    heading: {fontSize: 18, fontWeight: '700', color: COLORS.text},
    message: {fontSize: 16, color: COLORS.text},
    progress: {fontSize: 14, color: COLORS.mutedText},
    centered: {alignItems: 'center', gap: 10, paddingVertical: 24},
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
});
