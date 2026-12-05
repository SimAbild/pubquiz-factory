import {Pressable, StyleSheet} from 'react-native';
import {Image} from 'expo-image';
import RoundCloseButton from '@/components/shared/RoundCloseButton';
import {COLORS} from '@/shared/logic/themeConstants';

const REMOVE_BUTTON_SIZE = 26;
const REMOVE_BUTTON_INSET = 6;

export default function PhotoThumbnail({photoUrl, size, onPress, onRemove}) {
    const photoSize = {width: size, height: size};
    return (
        <Pressable onPress={onPress} accessibilityRole="imagebutton" accessibilityLabel="Show photo" style={photoSize}>
            <Image
                source={{uri: photoUrl}}
                style={[styles.photo, photoSize]}
                contentFit="cover"
                onError={(event) => console.warn('Could not show photo', photoUrl, event.error)}
            />
            {onRemove && (
                <RoundCloseButton
                    size={REMOVE_BUTTON_SIZE}
                    onPress={onRemove}
                    accessibilityLabel="Remove photo"
                    style={styles.removeButton}
                />
            )}
        </Pressable>
    );
}

const styles = StyleSheet.create({
    photo: {borderRadius: 14, backgroundColor: COLORS.divider},
    removeButton: {position: 'absolute', top: REMOVE_BUTTON_INSET, right: REMOVE_BUTTON_INSET},
});
