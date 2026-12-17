import {deleteObject, getDownloadURL, listAll, ref, uploadBytes} from 'firebase/storage';
import {launchCameraAsync, launchImageLibraryAsync, requestCameraPermissionsAsync} from 'expo-image-picker';
import {CAMERA_PERMISSION_DENIED_CODE, PHOTO_SOURCES} from '@/features/logbook/logic/logbookConstants';
import {LOGS_COLLECTION, storage, USERS_COLLECTION} from '@/shared/api/firebaseService';

const PHOTO_QUALITY = 0.7;

const PHOTO_PICKERS = {
    [PHOTO_SOURCES.camera]: askPermissionAndTakePhoto,
    [PHOTO_SOURCES.library]: choosePhotosFromLibrary,
};

export async function pickPhotos(source) {
    const pickerResult = await PHOTO_PICKERS[source]();
    return pickerResult.canceled ? [] : pickerResult.assets.map((asset) => asset.uri);
}

export function uploadLogPhotos(userId, logId, imageUris) {
    const photosRef = getLogPhotosRef(userId, logId);
    return Promise.all(imageUris.map((imageUri, index) => uploadLogPhoto(photosRef, imageUri, index)));
}

export async function listLogPhotoUrls(userId, logId) {
    const {items} = await listAll(getLogPhotosRef(userId, logId));
    return Promise.all(items.map(getDownloadURL));
}

export async function deleteLogPhotos(userId, logId) {
    const {items} = await listAll(getLogPhotosRef(userId, logId));
    await Promise.all(items.map(deleteObject));
}

async function askPermissionAndTakePhoto() {
    const permission = await requestCameraPermissionsAsync();
    if (!permission.granted) {
        throw Object.assign(new Error('Camera access was denied'), {code: CAMERA_PERMISSION_DENIED_CODE});
    }
    return launchCameraAsync({mediaTypes: ['images'], quality: PHOTO_QUALITY});
}

function choosePhotosFromLibrary() {
    return launchImageLibraryAsync({
        mediaTypes: ['images'],
        quality: PHOTO_QUALITY,
        allowsMultipleSelection: true,
    });
}

async function uploadLogPhoto(photosRef, imageUri, index) {
    const response = await fetch(imageUri);
    const image = await response.blob();
    const photoRef = ref(photosRef, `${Date.now()}-${index}.jpg`);
    await uploadBytes(photoRef, image, {contentType: 'image/jpeg'});
    return getDownloadURL(photoRef);
}

function getLogPhotosRef(userId, logId) {
    return ref(storage, `${USERS_COLLECTION}/${userId}/${LOGS_COLLECTION}/${logId}/photos`);
}
