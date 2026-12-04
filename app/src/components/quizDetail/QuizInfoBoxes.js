import {StyleSheet, View} from 'react-native';
import {TAG_COLORS} from '../../constants/tags';
import {formatPriceWithNote} from '../../utils/format';
import {describeSignUp} from '../../utils/quizzes';
import InfoBox from '../shared/InfoBox';

export default function QuizInfoBoxes({quiz}) {
    return (
        <View style={styles.boxes}>
            <View style={styles.row}>
                <InfoBox label="Price" value={formatPriceWithNote(quiz)} isLarge style={styles.halfWidth} />
                {quiz.deal && (
                    <InfoBox label="Deal for everyone" value={quiz.deal} colors={TAG_COLORS.peach} style={styles.halfWidth} />
                )}
            </View>
            {quiz.prize && <InfoBox label="Prizes" value={quiz.prize} />}
            <InfoBox label="Sign-up" value={describeSignUp(quiz)} />
        </View>
    );
}

const styles = StyleSheet.create({
    boxes: {gap: 12},
    row: {flexDirection: 'row', gap: 12},
    halfWidth: {flex: 1},
});
