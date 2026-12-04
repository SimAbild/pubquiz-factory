import {useState} from 'react';
import {FlatList, StyleSheet, Text, View} from 'react-native';
import {router} from 'expo-router';
import {COLORS} from '../../constants/colors';
import {SCREEN_PADDING} from '../../constants/layout';
import useRatings from '../../hooks/useRatings';
import {getAllQuizzes, getAllTags} from '../../services/quizzes';
import {getCurrentWeek, getTodayName} from '../../utils/days';
import {formatCount, formatDayAndMonth} from '../../utils/format';
import {filterQuizzesByTag, getQuizzesForDay} from '../../utils/quizzes';
import {summarizeRatingsByQuiz} from '../../utils/ratings';
import {getTagDescription, getTagNamesInUse} from '../../utils/tags';
import ScreenTitle from '../../components/shared/ScreenTitle';
import TabScreen from '../../components/shared/TabScreen';
import DayPicker from '../../components/quizzes/DayPicker';
import QuizCard from '../../components/quizzes/QuizCard';
import TagExplanationSheet from '../../components/quizzes/TagExplanationSheet';
import TagFilter from '../../components/quizzes/TagFilter';

export default function AllQuizzesScreen() {
    const quizzes = getAllQuizzes();
    const tags = getAllTags();
    const week = getCurrentWeek();
    const ratings = useRatings();
    const [selectedDay, setSelectedDay] = useState(getTodayName());
    const [selectedTag, setSelectedTag] = useState(null);
    const [explainedTag, setExplainedTag] = useState(null);

    const ratingSummaries = summarizeRatingsByQuiz(ratings);
    const quizzesShown = filterQuizzesByTag(getQuizzesForDay(quizzes, selectedDay), selectedTag);
    const selectedDate = week.find((weekDay) => weekDay.dayName === selectedDay).date;
    const subtitle = `${selectedDay} ${formatDayAndMonth(selectedDate)} · ${formatCount(quizzesShown.length, 'quiz', 'quizzes')}`;

    return (
        <TabScreen>
            <FlatList
                data={quizzesShown}
                keyExtractor={(quiz) => quiz.id}
                contentContainerStyle={styles.list}
                ListHeaderComponent={
                    <View style={styles.header}>
                        <ScreenTitle title="Quizzes" subtitle={subtitle} />
                        <DayPicker week={week} selectedDay={selectedDay} onSelectDay={setSelectedDay} quizzes={quizzes} />
                        <TagFilter tagNames={getTagNamesInUse(tags, quizzes)} selectedTag={selectedTag} onSelectTag={setSelectedTag} />
                    </View>
                }
                renderItem={({item}) => (
                    <QuizCard
                        quiz={item}
                        ratingSummary={ratingSummaries[item.id]}
                        onPress={() => router.push(`/quiz/${item.id}`)}
                        onPressTag={setExplainedTag}
                    />
                )}
                ListEmptyComponent={<Text style={styles.empty}>No quizzes added yet</Text>}
            />
            <TagExplanationSheet
                tagName={explainedTag}
                description={getTagDescription(tags, explainedTag)}
                onClose={() => setExplainedTag(null)}
            />
        </TabScreen>
    );
}

const styles = StyleSheet.create({
    list: {padding: SCREEN_PADDING, gap: 12},
    header: {gap: 16, marginBottom: 4},
    empty: {fontSize: 14, color: COLORS.mutedText},
});
