import {useState} from 'react';
import {Alert, Pressable, StyleSheet, Text, useWindowDimensions, View} from 'react-native';
import {Image} from 'expo-image';
import {Ionicons} from '@expo/vector-icons';
import {PHOTO_SOURCES} from '@/features/logbook/logic/logbookConstants';
import PhotoViewer from '@/features/logbook/ui/PhotoViewer';
import RoundCloseButton from '@/features/logbook/ui/RoundCloseButton';
import {COLORS, SCREEN_PADDING} from '@/shared/logic/themeConstants';
import Button from '@/shared/ui/Button';

const PHOTOS_PER_ROW = 3;
const PHOTO_GAP = 8;
const REMOVE_BUTTON_SIZE = 26;
const REMOVE_BUTTON_INSET = 6;
const BROKEN_PHOTO_ICON_SIZE = 28;

export default function PhotoGrid({
    photoUris,
    isUploading,
    isPicking = false,
    error,
    onAddPhotos,
    onRemovePhoto,
}) {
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
                    isDisabled={isUploading || isPicking}
                    style={styles.addButton}
                />
            </View>
            {error && <Text style={styles.error}>{error}</Text>}
            {photoUris.length === 0 && !error && <Text style={styles.empty}>No photos yet</Text>}
            <View style={styles.grid}>
                {photoUris.map((photoUri) => (
                    <PhotoThumbnail
                        key={photoUri}
                        photoUri={photoUri}
                        size={photoSize}
                        onPress={() => setFullScreenPhotoUri(photoUri)}
                        onRemove={onRemovePhoto ? () => onRemovePhoto(photoUri) : undefined}
                    />
                ))}
            </View>
            <PhotoViewer photoUri={fullScreenPhotoUri} onClose={() => setFullScreenPhotoUri(null)} />
        </View>
    );
}

function PhotoThumbnail({photoUri, size, onPress, onRemove}) {
    const photoSize = {width: size, height: size};
    const [hasFailedToLoad, setHasFailedToLoad] = useState(false);

    function handlePhotoError(event) {
        console.warn('Could not show photo', photoUri, event.error);
        setHasFailedToLoad(true);
    }

    return (
        <Pressable
            onPress={onPress}
            accessibilityRole="imagebutton"
            accessibilityLabel="Show photo"
            style={photoSize}
        >
            {hasFailedToLoad ? (
                <View style={[styles.photo, styles.brokenPhoto, photoSize]}>
                    <Ionicons name="image-outline" size={BROKEN_PHOTO_ICON_SIZE} color={COLORS.mutedText} />
                </View>
            ) : (
                <Image
                    source={{uri: photoUri}}
                    style={[styles.photo, photoSize]}
                    contentFit="cover"
                    onError={handlePhotoError}
                />
            )}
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
    brokenPhoto: {alignItems: 'center', justifyContent: 'center'},
    removeButton: {position: 'absolute', top: REMOVE_BUTTON_INSET, right: REMOVE_BUTTON_INSET},
});
