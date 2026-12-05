import {StyleSheet, Text, View} from 'react-native';
import SuggestionHeading from '@/components/logbook/suggestion/SuggestionHeading';
import Button from '@/shared/components/Button';
import TagList from '@/shared/components/TagList';
import {TAG_COLORS} from '@/shared/tagColorRules';
import {COLORS} from '@/shared/themeConstants';
import {formatShortDayList, formatTime} from '@/utils/format';
import {getQuizTitle, getStreetAddress} from '@/utils/quizzes';

export default function FoundSuggestion({suggestion, onSeeQuiz, onAnotherOne}) {
    const {quiz, matchPercent} = suggestion;
    const streetAddress = getStreetAddress(quiz);
    return (
        <>
            <SuggestionHeading text="We think you'll like" />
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

const styles = StyleSheet.create({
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
