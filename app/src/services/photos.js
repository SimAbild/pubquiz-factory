import {getDownloadURL, listAll, ref, uploadBytes} from 'firebase/storage';
import {launchImageLibraryAsync} from 'expo-image-picker';
import {storage} from './firebase';

const PHOTO_QUALITY = 0.7;

export async function pickPhotoFromLibrary() {
    const result = await launchImageLibraryAsync({mediaTypes: ['images'], quality: PHOTO_QUALITY});
    return result.canceled ? null : result.assets[0].uri;
}

export async function uploadEntryPhoto(userId, entryId, imageUri) {
    const response = await fetch(imageUri);
    const image = await response.blob();
    const photoRef = ref(getEntryPhotosRef(userId, entryId), `${Date.now()}.jpg`);
    await uploadBytes(photoRef, image, {contentType: 'image/jpeg'});
    return getDownloadURL(photoRef);
}

export async function listEntryPhotoUrls(userId, entryId) {
    const {items} = await listAll(getEntryPhotosRef(userId, entryId));
    return Promise.all(items.map(getDownloadURL));
}

function getEntryPhotosRef(userId, entryId) {
    return ref(storage, `users/${userId}/entries/${entryId}/photos`);
}
