import {Text, View} from 'react-native';
import StarRating from '../StarRating';
import {fieldStyles} from './fieldStyles';

export default function RatingField({rating, onChangeRating, isCountedInAverage}) {
    return (
        <View style={fieldStyles.field}>
            <Text style={fieldStyles.label}>Rating</Text>
            <StarRating rating={rating} onChangeRating={onChangeRating} />
            {isCountedInAverage && (
                <Text style={fieldStyles.hint}>Your rating counts towards the quiz’s average.</Text>
            )}
        </View>
    );
}
