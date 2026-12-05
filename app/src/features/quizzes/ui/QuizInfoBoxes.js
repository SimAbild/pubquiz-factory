import {StyleSheet, View} from 'react-native';
import {TAG_NAMES} from '@/features/quizzes/logic/quizConstants';
import {formatSignUpDescription, getPriceColors, getSignUpColors} from '@/features/quizzes/logic/quizRules';
import {getTagColors} from '@/shared/logic/tagColorRules';
import InfoBox from '@/shared/ui/InfoBox';
import {formatPriceWithNote} from '@/utils/format';

export default function QuizInfoBoxes({quiz}) {
    return (
        <View style={styles.boxes}>
            <View style={styles.row}>
                <InfoBox
                    label="Price"
                    value={formatPriceWithNote(quiz)}
                    colors={getPriceColors(quiz)}
                    isLarge
                    style={styles.halfWidth}
                />
                {quiz.deal && (
                    <InfoBox
                        label="Deal for everyone"
                        value={quiz.deal}
                        colors={getTagColors(TAG_NAMES.deal)}
                        style={styles.halfWidth}
                    />
                )}
            </View>
            {quiz.prize && <InfoBox label="Prizes" value={quiz.prize} colors={getTagColors(TAG_NAMES.prize)} />}
            <InfoBox label="Sign-up" value={formatSignUpDescription(quiz)} colors={getSignUpColors(quiz)} />
        </View>
    );
}

const styles = StyleSheet.create({
    boxes: {gap: 12},
    row: {flexDirection: 'row', gap: 12},
    halfWidth: {flex: 1},
});
