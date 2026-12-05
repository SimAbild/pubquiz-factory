import {useRef, useState} from 'react';
import {
    createLogEntry,
    formatQuizDropdownText,
    getPhotoErrorMessage,
    getSaveErrorMessage,
    validateLogEntry,
} from '@/features/logbook/logic/logRules';
import {createLogEntryId, saveLogEntry} from '@/features/logbook/logic/logService';
import {pickPhotos, uploadEntryPhotos} from '@/features/logbook/logic/photoService';
import {
    getLatestQuizDate,
    getQuizById,
    getRecentQuizDates,
    sortQuizzesByName,
} from '@/features/quizzes/logic/quizRules';
import {getAllQuizzes} from '@/features/quizzes/logic/quizService';

const RECENT_QUIZ_DATES_SHOWN = 8;
const EMPTY_FIELDS = {ownQuizName: '', placement: '', teamName: '', rating: null, review: ''};

export default function useLogQuizForm({userId, initialQuizId, onSaved}) {
    const quizzes = sortQuizzesByName(getAllQuizzes());
    const [selectedQuizId, setSelectedQuizId] = useState(initialQuizId);
    const [isNamingOwnQuiz, setIsNamingOwnQuiz] = useState(false);
    const [fields, setFields] = useState(() => ({
        ...EMPTY_FIELDS,
        date: getLatestQuizDate(getQuizById(quizzes, initialQuizId)),
    }));
    const [photoUris, setPhotoUris] = useState([]);
    const [error, setError] = useState(null);
    const [isSaving, setIsSaving] = useState(false);
    const entryIdRef = useRef(null);

    const selectedQuiz = getQuizById(quizzes, selectedQuizId);
    const quizDates = getRecentQuizDates(selectedQuiz, RECENT_QUIZ_DATES_SHOWN);
    const selectedQuizDays = selectedQuiz?.days ?? [];
    const quizDropdownText = formatQuizDropdownText(selectedQuiz, isNamingOwnQuiz);

    function changeField(fieldName, value) {
        setFields((currentFields) => ({...currentFields, [fieldName]: value}));
    }

    function selectQuiz(quizId) {
        setSelectedQuizId(quizId);
        setIsNamingOwnQuiz(false);
        changeField('date', getLatestQuizDate(getQuizById(quizzes, quizId)));
    }

    function selectOwnQuiz() {
        setSelectedQuizId(null);
        setIsNamingOwnQuiz(true);
    }

    async function addPhotos(source) {
        try {
            const imageUris = await pickPhotos(source);
            setPhotoUris((currentUris) => [...currentUris, ...imageUris]);
        } catch (photoError) {
            console.warn('Could not add photos', photoError);
            setError(getPhotoErrorMessage(photoError));
        }
    }

    function removePhoto(photoUri) {
        setPhotoUris((currentUris) => currentUris.filter((uri) => uri !== photoUri));
    }

    async function saveEntryWithPhotos(entry) {
        entryIdRef.current ??= createLogEntryId(userId);
        await uploadEntryPhotos(userId, entryIdRef.current, photoUris);
        await saveLogEntry(userId, entryIdRef.current, entry);
    }

    async function save() {
        const entry = createLogEntry({quiz: selectedQuiz, ...fields});
        const validationError = validateLogEntry(entry);
        if (validationError) {
            setError(validationError);
            return;
        }

        setError(null);
        setIsSaving(true);
        try {
            await saveEntryWithPhotos(entry);
            onSaved();
        } catch (saveError) {
            console.warn('Could not save log entry', saveError);
            setError(getSaveErrorMessage(saveError));
            setIsSaving(false);
        }
    }

    return {
        quizzes,
        selectedQuiz,
        selectedQuizDays,
        quizDropdownText,
        quizDates,
        isNamingOwnQuiz,
        fields,
        changeField,
        selectQuiz,
        selectOwnQuiz,
        photoUris,
        addPhotos,
        removePhoto,
        save,
        error,
        isSaving,
    };
}
