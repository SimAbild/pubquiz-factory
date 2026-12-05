import {useState} from 'react';
import {Alert, Pressable, StyleSheet, Text, useWindowDimensions, View} from 'react-native';
import {Image} from 'expo-image';
import {PHOTO_SOURCES} from '@/features/logbook/logic/logbookConstants';
import PhotoViewer from '@/features/logbook/ui/PhotoViewer';
import RoundCloseButton from '@/features/logbook/ui/RoundCloseButton';
import {COLORS, SCREEN_PADDING} from '@/shared/logic/themeConstants';
import Button from '@/shared/ui/Button';

const PHOTOS_PER_ROW = 3;
const PHOTO_GAP = 8;
const REMOVE_BUTTON_SIZE = 26;
const REMOVE_BUTTON_INSET = 6;

export default function PhotoGrid({photoUrls, isUploading, error, onAddPhotos, onRemovePhoto}) {
    const {width: screenWidth} = useWindowDimensions();
    const photoSize = getPhotoSize(screenWidth);
    const [fullScreenPhotoUri, setFullScreenPhotoUri] = useState(null);

    function handleAddPhotos() {
        Alert.alert('Add photos', undefined, [
            {text: 'Take photo', onPress: () => onAddPhotos(PHOTO_SOURCES.camera)},
            {text: 'Choose from library', onPress: () => onAddPhotos(PHOTO_SOURCES.library)},
            {text: 'Cancel', style: 'cancel'},
        ]);
    }

    return (
        <View style={styles.section}>
            <View style={styles.header}>
                <Text style={styles.title}>Photos</Text>
                <Button
                    title={isUploading ? 'Uploading…' : 'Add photos'}
                    iconName="camera-outline"
                    onPress={handleAddPhotos}
                    isDisabled={isUploading}
                    style={styles.addButton}
                />
            </View>
            {error && <Text style={styles.error}>{error}</Text>}
            {photoUrls.length === 0 && !error && <Text style={styles.empty}>No photos yet</Text>}
            <View style={styles.grid}>
                {photoUrls.map((photoUrl) => (
                    <PhotoThumbnail
                        key={photoUrl}
                        photoUrl={photoUrl}
                        size={photoSize}
                        onPress={() => setFullScreenPhotoUri(photoUrl)}
                        onRemove={onRemovePhoto ? () => onRemovePhoto(photoUrl) : undefined}
                    />
                ))}
            </View>
            <PhotoViewer photoUrl={fullScreenPhotoUri} onClose={() => setFullScreenPhotoUri(null)} />
        </View>
    );
}

function PhotoThumbnail({photoUrl, size, onPress, onRemove}) {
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

function getPhotoSize(screenWidth) {
    const gapsInRow = (PHOTOS_PER_ROW - 1) * PHOTO_GAP;
    return (screenWidth - 2 * SCREEN_PADDING - gapsInRow) / PHOTOS_PER_ROW;
}

const styles = StyleSheet.create({
    section: {gap: 12},
    header: {flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'},
    title: {fontSize: 17, fontWeight: '700', color: COLORS.text},
    addButton: {borderRadius: 999, paddingVertical: 9},
    error: {color: COLORS.error},
    empty: {fontSize: 14, color: COLORS.mutedText},
    grid: {flexDirection: 'row', flexWrap: 'wrap', gap: PHOTO_GAP},
    photo: {borderRadius: 14, backgroundColor: COLORS.divider},
    removeButton: {position: 'absolute', top: REMOVE_BUTTON_INSET, right: REMOVE_BUTTON_INSET},
});
