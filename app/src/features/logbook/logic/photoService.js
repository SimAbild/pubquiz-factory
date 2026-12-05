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

export function uploadLogPhotos(userId, logId, imageUris) {
    return Promise.all(imageUris.map((imageUri, index) => uploadLogPhoto(userId, logId, imageUri, index)));
}

export async function listLogPhotoUrls(userId, logId) {
    const {items} = await listAll(getLogPhotosRef(userId, logId));
    return Promise.all(items.map(getDownloadURL));
}

export async function deleteLogPhotos(userId, logId) {
    const {items} = await listAll(getLogPhotosRef(userId, logId));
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

async function uploadLogPhoto(userId, logId, imageUri, index) {
    const response = await fetch(imageUri);
    const image = await response.blob();
    const photoRef = ref(getLogPhotosRef(userId, logId), `${Date.now()}-${index}.jpg`);
    await uploadBytes(photoRef, image, {contentType: 'image/jpeg'});
    return getDownloadURL(photoRef);
}

function getLogPhotosRef(userId, logId) {
    return ref(storage, `${USERS_COLLECTION}/${userId}/${LOGS_COLLECTION}/${logId}/photos`);
}
