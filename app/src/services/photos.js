import {deleteObject, getDownloadURL, listAll, ref, uploadBytes} from 'firebase/storage';
import {launchImageLibraryAsync} from 'expo-image-picker';
import {storage} from './firebase';

const PHOTO_QUALITY = 0.7;

export async function pickPhotosFromLibrary() {
    const result = await launchImageLibraryAsync({
        mediaTypes: ['images'],
        quality: PHOTO_QUALITY,
        allowsMultipleSelection: true,
    });
    return result.canceled ? [] : result.assets.map((asset) => asset.uri);
}

export function uploadEntryPhotos(userId, entryId, imageUris) {
    return Promise.all(imageUris.map((imageUri, index) => uploadEntryPhoto(userId, entryId, imageUri, index)));
}

export async function listEntryPhotoUrls(userId, entryId) {
    const {items} = await listAll(getEntryPhotosRef(userId, entryId));
    return Promise.all(items.map(getDownloadURL));
}

export async function deleteEntryPhotos(userId, entryId) {
    const {items} = await listAll(getEntryPhotosRef(userId, entryId));
    await Promise.all(items.map(deleteObject));
}

async function uploadEntryPhoto(userId, entryId, imageUri, index) {
    const response = await fetch(imageUri);
    const image = await response.blob();
    const photoRef = ref(getEntryPhotosRef(userId, entryId), `${Date.now()}-${index}.jpg`);
    await uploadBytes(photoRef, image, {contentType: 'image/jpeg'});
    return getDownloadURL(photoRef);
}

function getEntryPhotosRef(userId, entryId) {
    return ref(storage, `users/${userId}/entries/${entryId}/photos`);
}
