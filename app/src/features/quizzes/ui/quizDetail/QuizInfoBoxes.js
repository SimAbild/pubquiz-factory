import {StyleSheet, View} from 'react-native';
import {formatPriceWithNote, formatSignUpDescription} from '@/features/quizzes/logic/quizFormatting';
import {getQuizInfoBoxColors} from '@/features/quizzes/logic/quizTags';
import InfoBox from '@/shared/ui/InfoBox';

export default function QuizInfoBoxes({quiz}) {
    const colors = getQuizInfoBoxColors(quiz);

    return (
        <View style={styles.boxes}>
            <View style={styles.row}>
                <InfoBox
                    label="Price"
                    value={formatPriceWithNote(quiz)}
                    colors={colors.price}
                    isLarge
                    style={styles.halfWidth}
                />
                {quiz.deal && (
                    <InfoBox
                        label="Deal for everyone"
                        value={quiz.deal}
                        colors={colors.deal}
                        style={styles.halfWidth}
                    />
                )}
            </View>
            {quiz.prize && <InfoBox label="Prizes" value={quiz.prize} colors={colors.prize} />}
            <InfoBox label="Sign-up" value={formatSignUpDescription(quiz)} colors={colors.signUp} />
        </View>
    );
}

const styles = StyleSheet.create({
    boxes: {gap: 12},
    row: {flexDirection: 'row', gap: 12},
    halfWidth: {flex: 1},
});
