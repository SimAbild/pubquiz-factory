import {deleteObject, getDownloadURL, listAll, ref, uploadBytes} from 'firebase/storage';
import {
    launchCameraAsync,
    launchImageLibraryAsync,
    requestCameraPermissionsAsync,
} from 'expo-image-picker';
import {CAMERA_PERMISSION_DENIED, PHOTO_SOURCES} from '@/features/logbook/logic/logbookConstants';
import {LOGS_COLLECTION, storage, USERS_COLLECTION} from '@/shared/logic/firebaseService';

const PHOTO_QUALITY = 0.7;

const PHOTO_PICKERS = {
    [PHOTO_SOURCES.camera]: takePhotoWithCamera,
    [PHOTO_SOURCES.library]: choosePhotosFromLibrary,
};

export async function pickPhotos(source) {
    const result = await PHOTO_PICKERS[source]();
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

async function takePhotoWithCamera() {
    const permission = await requestCameraPermissionsAsync();
    if (!permission.granted) {
        throw Object.assign(new Error('Camera access was denied'), {code: CAMERA_PERMISSION_DENIED});
    }
    return launchCameraAsync({mediaTypes: ['images'], quality: PHOTO_QUALITY});
}

function choosePhotosFromLibrary() {
    return launchImageLibraryAsync({mediaTypes: ['images'], quality: PHOTO_QUALITY, allowsMultipleSelection: true});
}

async function uploadEntryPhoto(userId, entryId, imageUri, index) {
    const response = await fetch(imageUri);
    const image = await response.blob();
    const photoRef = ref(getEntryPhotosRef(userId, entryId), `${Date.now()}-${index}.jpg`);
    await uploadBytes(photoRef, image, {contentType: 'image/jpeg'});
    return getDownloadURL(photoRef);
}

function getEntryPhotosRef(userId, entryId) {
    return ref(storage, `${USERS_COLLECTION}/${userId}/${LOGS_COLLECTION}/${entryId}/photos`);
}
