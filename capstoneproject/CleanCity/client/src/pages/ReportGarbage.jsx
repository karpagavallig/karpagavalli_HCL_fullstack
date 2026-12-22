
import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import apiRequest from "../services/api";
import "./ReportGarbage.css";

const translations = {
    English: {
        title: "Report Garbage",
        subtitle: "Help us keep your neighbourhood clean.",
        details: "Complaint Details",
        area: "Area / Street Name",
        landmark: "Nearby Landmark",
        waste: "Waste Type",
        size: "Waste Collection Size",
        description: "Complaint Description",
        areaPlaceholder: "Enter your area or street name",
        landmarkPlaceholder: "Example: Near bus stand",
        descriptionPlaceholder: "Describe the garbage problem and its location...",
        camera: "Open Camera",
        capture: "Capture Photo",
        closeCamera: "Close Camera",
        microphone: "Speak Complaint",
        stop: "Stop Speaking",
        submit: "Submit Complaint",
        cancel: "Cancel",
        language: "Language",
        note: "Your complaint receives an automatic priority based on its details.",
        photo: "Waste Photo",
        small: "Small",
        medium: "Medium",
        large: "Large",
        upload: "Upload Photos or Documents",
        uploadInfo: "Choose JPG, PNG, PDF or Word documents.",
        chooseFiles: "Choose Files",
        selectedFiles: "Selected Files",
        remove: "Remove",
        cameraPreview: "Camera Preview",
        photoCaptured: "Photo Captured",
        photoReady: "Your waste photo is ready.",
        voiceTitle: "Voice Complaint",
        voiceInfo: "Speak in your selected language.",
        completeDetails: "Complete the details to register your complaint.",
        submitting: "Submitting...",
        fileLimit: "You can upload a maximum of 5 files.",
        fileSize: "Each file must be 5 MB or smaller.",
        invalidFile: "Only JPG, JPEG, PNG, PDF and Word documents are allowed.",
        descriptionError: "Description must contain at least 10 characters."
    },

    Tamil: {
        title: "குப்பையைப் புகாரளிக்கவும்",
        subtitle: "உங்கள் சுற்றுப்புறத்தை சுத்தமாக வைத்திருக்க உதவுங்கள்.",
        details: "புகார் விவரங்கள்",
        area: "பகுதி / தெரு பெயர்",
        landmark: "அருகிலுள்ள அடையாளம்",
        waste: "குப்பை வகை",
        size: "குப்பையின் அளவு",
        description: "புகார் விளக்கம்",
        areaPlaceholder: "உங்கள் பகுதி அல்லது தெரு பெயரை உள்ளிடவும்",
        landmarkPlaceholder: "உதாரணம்: பேருந்து நிலையம் அருகில்",
        descriptionPlaceholder: "குப்பை பிரச்சினையை விவரிக்கவும்...",
        camera: "கேமராவைத் திறக்கவும்",
        capture: "புகைப்படம் எடுக்கவும்",
        closeCamera: "கேமராவை மூடவும்",
        microphone: "குரல் மூலம் புகாரளிக்கவும்",
        stop: "பேசுவதை நிறுத்தவும்",
        submit: "புகாரைச் சமர்ப்பிக்கவும்",
        cancel: "ரத்து செய்",
        language: "மொழி",
        note: "புகார் விவரங்களின் அடிப்படையில் முன்னுரிமை தானாக நிர்ணயிக்கப்படும்.",
        photo: "குப்பையின் புகைப்படம்",
        small: "சிறியது",
        medium: "நடுத்தரம்",
        large: "பெரியது",
        upload: "புகைப்படங்கள் அல்லது ஆவணங்களை பதிவேற்றவும்",
        uploadInfo: "JPG, PNG, PDF அல்லது Word கோப்புகளைத் தேர்ந்தெடுக்கவும்.",
        chooseFiles: "கோப்புகளைத் தேர்ந்தெடுக்கவும்",
        selectedFiles: "தேர்ந்தெடுக்கப்பட்ட கோப்புகள்",
        remove: "நீக்கு",
        cameraPreview: "கேமரா முன்னோட்டம்",
        photoCaptured: "புகைப்படம் எடுக்கப்பட்டது",
        photoReady: "உங்கள் புகைப்படம் தயாராக உள்ளது.",
        voiceTitle: "குரல் புகார்",
        voiceInfo: "தேர்ந்தெடுத்த மொழியில் பேசவும்.",
        completeDetails: "புகாரைப் பதிவு செய்ய விவரங்களை நிரப்பவும்.",
        submitting: "சமர்ப்பிக்கப்படுகிறது...",
        fileLimit: "அதிகபட்சம் 5 கோப்புகளை மட்டுமே பதிவேற்ற முடியும்.",
        fileSize: "ஒவ்வொரு கோப்பும் 5 MB அல்லது அதற்குக் குறைவாக இருக்க வேண்டும்.",
        invalidFile: "JPG, PNG, PDF மற்றும் Word கோப்புகள் மட்டுமே அனுமதிக்கப்படும்.",
        descriptionError: "விளக்கம் குறைந்தது 10 எழுத்துகள் இருக்க வேண்டும்."
    },

    Hindi: {
        title: "कचरे की शिकायत करें",
        subtitle: "अपने आसपास के क्षेत्र को साफ रखने में मदद करें।",
        details: "शिकायत का विवरण",
        area: "क्षेत्र / सड़क का नाम",
        landmark: "नज़दीकी पहचान",
        waste: "कचरे का प्रकार",
        size: "कचरे की मात्रा",
        description: "शिकायत का विवरण",
        areaPlaceholder: "अपने क्षेत्र या सड़क का नाम लिखें",
        landmarkPlaceholder: "उदाहरण: बस स्टैंड के पास",
        descriptionPlaceholder: "कचरे की समस्या और स्थान का विवरण दें...",
        camera: "कैमरा खोलें",
        capture: "फोटो लें",
        closeCamera: "कैमरा बंद करें",
        microphone: "बोलकर शिकायत करें",
        stop: "बोलना बंद करें",
        submit: "शिकायत जमा करें",
        cancel: "रद्द करें",
        language: "भाषा",
        note: "आपकी शिकायत को विवरण के आधार पर प्राथमिकता दी जाएगी।",
        photo: "कचरे की फोटो",
        small: "छोटा",
        medium: "मध्यम",
        large: "बड़ा",
        upload: "फोटो या दस्तावेज़ अपलोड करें",
        uploadInfo: "JPG, PNG, PDF या Word फाइल चुनें।",
        chooseFiles: "फाइलें चुनें",
        selectedFiles: "चुनी गई फाइलें",
        remove: "हटाएं",
        cameraPreview: "कैमरा पूर्वावलोकन",
        photoCaptured: "फोटो ली गई",
        photoReady: "आपकी फोटो तैयार है।",
        voiceTitle: "आवाज़ से शिकायत",
        voiceInfo: "अपनी चुनी हुई भाषा में बोलें।",
        completeDetails: "शिकायत दर्ज करने के लिए विवरण भरें।",
        submitting: "जमा किया जा रहा है...",
        fileLimit: "अधिकतम 5 फाइलें अपलोड कर सकते हैं।",
        fileSize: "प्रत्येक फाइल 5 MB या उससे कम होनी चाहिए।",
        invalidFile: "केवल JPG, PNG, PDF और Word फाइलें स्वीकार की जाती हैं।",
        descriptionError: "विवरण कम से कम 10 अक्षरों का होना चाहिए।"
    },

    Telugu: {
        title: "చెత్త సమస్యను నివేదించండి",
        subtitle: "మీ పరిసరాలను శుభ్రంగా ఉంచడంలో సహాయపడండి.",
        details: "ఫిర్యాదు వివరాలు",
        area: "ప్రాంతం / వీధి పేరు",
        landmark: "సమీప గుర్తింపు స్థలం",
        waste: "వ్యర్థాల రకం",
        size: "వ్యర్థాల పరిమాణం",
        description: "ఫిర్యాదు వివరణ",
        areaPlaceholder: "మీ ప్రాంతం లేదా వీధి పేరు నమోదు చేయండి",
        landmarkPlaceholder: "ఉదాహరణ: బస్ స్టాండ్ దగ్గర",
        descriptionPlaceholder: "చెత్త సమస్య మరియు ప్రదేశాన్ని వివరించండి...",
        camera: "కెమెరా తెరవండి",
        capture: "ఫోటో తీయండి",
        closeCamera: "కెమెరా మూసివేయండి",
        microphone: "మాట్లాడి ఫిర్యాదు చేయండి",
        stop: "మాట్లాడటం ఆపండి",
        submit: "ఫిర్యాదును సమర్పించండి",
        cancel: "రద్దు చేయండి",
        language: "భాష",
        note: "మీ ఫిర్యాదుకు వివరాల ఆధారంగా ప్రాధాన్యత ఇవ్వబడుతుంది.",
        photo: "చెత్త ఫోటో",
        small: "చిన్నది",
        medium: "మధ్యస్థం",
        large: "పెద్దది",
        upload: "ఫోటోలు లేదా పత్రాలను అప్‌లోడ్ చేయండి",
        uploadInfo: "JPG, PNG, PDF లేదా Word ఫైళ్లను ఎంచుకోండి.",
        chooseFiles: "ఫైళ్లను ఎంచుకోండి",
        selectedFiles: "ఎంచుకున్న ఫైళ్లు",
        remove: "తొలగించండి",
        cameraPreview: "కెమెరా ప్రివ్యూ",
        photoCaptured: "ఫోటో తీసుకోబడింది",
        photoReady: "మీ ఫోటో సిద్ధంగా ఉంది.",
        voiceTitle: "వాయిస్ ఫిర్యాదు",
        voiceInfo: "మీరు ఎంచుకున్న భాషలో మాట్లాడండి.",
        completeDetails: "ఫిర్యాదును నమోదు చేయడానికి వివరాలను పూరించండి.",
        submitting: "సమర్పిస్తోంది...",
        fileLimit: "గరిష్టంగా 5 ఫైళ్లను మాత్రమే అప్‌లోడ్ చేయవచ్చు.",
        fileSize: "ప్రతి ఫైల్ 5 MB లేదా అంతకంటే తక్కువ ఉండాలి.",
        invalidFile: "JPG, PNG, PDF మరియు Word ఫైళ్లు మాత్రమే అనుమతించబడతాయి.",
        descriptionError: "వివరణ కనీసం 10 అక్షరాలు ఉండాలి."
    },

    Malayalam: {
        title: "മാലിന്യ പരാതി നൽകുക",
        subtitle: "നിങ്ങളുടെ പരിസരം വൃത്തിയായി സൂക്ഷിക്കാൻ സഹായിക്കുക.",
        details: "പരാതിയുടെ വിവരങ്ങൾ",
        area: "പ്രദേശം / തെരുവിന്റെ പേര്",
        landmark: "സമീപത്തെ അടയാളം",
        waste: "മാലിന്യത്തിന്റെ തരം",
        size: "മാലിന്യത്തിന്റെ അളവ്",
        description: "പരാതിയുടെ വിവരണം",
        areaPlaceholder: "നിങ്ങളുടെ പ്രദേശമോ തെരുവിന്റെ പേരോ നൽകുക",
        landmarkPlaceholder: "ഉദാഹരണം: ബസ് സ്റ്റാൻഡിന് സമീപം",
        descriptionPlaceholder: "മാലിന്യ പ്രശ്നവും സ്ഥലവും വിവരിക്കുക...",
        camera: "ക്യാമറ തുറക്കുക",
        capture: "ഫോട്ടോ എടുക്കുക",
        closeCamera: "ക്യാമറ അടയ്ക്കുക",
        microphone: "സംസാരിച്ച് പരാതി നൽകുക",
        stop: "സംസാരിക്കുന്നത് നിർത്തുക",
        submit: "പരാതി സമർപ്പിക്കുക",
        cancel: "റദ്ദാക്കുക",
        language: "ഭാഷ",
        note: "വിവരങ്ങളുടെ അടിസ്ഥാനത്തിൽ നിങ്ങളുടെ പരാതിക്ക് മുൻഗണന നൽകും.",
        photo: "മാലിന്യത്തിന്റെ ഫോട്ടോ",
        small: "ചെറുത്",
        medium: "ഇടത്തരം",
        large: "വലുത്",
        upload: "ഫോട്ടോകളോ രേഖകളോ അപ്‌ലോഡ് ചെയ്യുക",
        uploadInfo: "JPG, PNG, PDF അല്ലെങ്കിൽ Word ഫയലുകൾ തിരഞ്ഞെടുക്കുക.",
        chooseFiles: "ഫയലുകൾ തിരഞ്ഞെടുക്കുക",
        selectedFiles: "തിരഞ്ഞെടുത്ത ഫയലുകൾ",
        remove: "നീക്കം ചെയ്യുക",
        cameraPreview: "ക്യാമറ പ്രിവ്യൂ",
        photoCaptured: "ഫോട്ടോ എടുത്തു",
        photoReady: "നിങ്ങളുടെ ഫോട്ടോ തയ്യാറാണ്.",
        voiceTitle: "ശബ്ദ പരാതി",
        voiceInfo: "തിരഞ്ഞെടുത്ത ഭാഷയിൽ സംസാരിക്കുക.",
        completeDetails: "പരാതി രജിസ്റ്റർ ചെയ്യാൻ വിവരങ്ങൾ പൂരിപ്പിക്കുക.",
        submitting: "സമർപ്പിക്കുന്നു...",
        fileLimit: "പരമാവധി 5 ഫയലുകൾ മാത്രമേ അപ്‌ലോഡ് ചെയ്യാനാകൂ.",
        fileSize: "ഓരോ ഫയലും 5 MB അല്ലെങ്കിൽ അതിൽ കുറവായിരിക്കണം.",
        invalidFile: "JPG, PNG, PDF, Word ഫയലുകൾ മാത്രമേ അനുവദിക്കൂ.",
        descriptionError: "വിവരണം കുറഞ്ഞത് 10 അക്ഷരങ്ങൾ ഉണ്ടായിരിക്കണം."
    }
};

const voiceLanguages = {
    English: "en-IN",
    Tamil: "ta-IN",
    Hindi: "hi-IN",
    Telugu: "te-IN",
    Malayalam: "ml-IN"
};

const wasteOptions = [
    { value: "Household", label: "Household Waste", icon: "🏠" },
    { value: "Plastic", label: "Plastic Waste", icon: "🥤" },
    { value: "Construction", label: "Construction Waste", icon: "🧱" },
    { value: "E-Waste", label: "E-Waste", icon: "💻" },
    { value: "Medicine", label: "Medicine / Medical Waste", icon: "💊" },
    { value: "Other", label: "Other", icon: "♻️" }
];

const allowedExtensions = [
    ".jpg", ".jpeg", ".png", ".pdf", ".doc", ".docx"
];

const MAX_FILE_SIZE = 5 * 1024 * 1024;
const MAX_FILES = 5;

function ReportGarbage() {
    const navigate = useNavigate();

    const videoRef = useRef(null);
    const streamRef = useRef(null);
    const recognitionRef = useRef(null);
    const fileInputRef = useRef(null);

    const [language, setLanguage] = useState("English");

    const [formData, setFormData] = useState({
        area: "",
        landmark: "",
        wasteType: "Household",
        collectionSize: "Medium",
        description: ""
    });

    const [attachments, setAttachments] = useState([]);
    const [cameraOpen, setCameraOpen] = useState(false);
    const [listening, setListening] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const t = translations[language];

    useEffect(() => {
        return () => {
            stopCamera();

            if (recognitionRef.current) {
                recognitionRef.current.stop();
            }
        };
    }, []);

    const handleChange = (e) => {
        setFormData((previous) => ({
            ...previous,
            [e.target.name]: e.target.value
        }));
    };

    const stopCamera = () => {
        if (streamRef.current) {
            streamRef.current.getTracks().forEach((track) => track.stop());
            streamRef.current = null;
        }
    };

    const openCamera = async () => {
        setError("");

        try {
            if (!navigator.mediaDevices?.getUserMedia) {
                throw new Error(
                    "Camera is not supported. Please use HTTPS or localhost."
                );
            }

            const stream = await navigator.mediaDevices.getUserMedia({
                video: { facingMode: "environment" },
                audio: false
            });

            streamRef.current = stream;
            setCameraOpen(true);

            setTimeout(() => {
                if (videoRef.current) {
                    videoRef.current.srcObject = stream;
                    videoRef.current.play().catch(() => {});
                }
            }, 100);
        } catch (err) {
            setError(
                err.message ||
                "Unable to access camera. Please allow camera permission."
            );
        }
    };

    const capturePhoto = () => {
        const video = videoRef.current;

        if (!video || !video.videoWidth) {
            setError("Camera is not ready. Please try again.");
            return;
        }

        const canvas = document.createElement("canvas");
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;

        const context = canvas.getContext("2d");
        context.drawImage(video, 0, 0, canvas.width, canvas.height);

        canvas.toBlob((blob) => {
            if (!blob) {
                setError("Unable to capture photo. Please try again.");
                return;
            }

            const photoFile = new File(
                [blob],
                `cleancity-photo-${Date.now()}.jpg`,
                { type: "image/jpeg" }
            );

            addFiles([photoFile]);

            stopCamera();
            setCameraOpen(false);
        }, "image/jpeg", 0.85);
    };

    const addFiles = (newFiles) => {
        setError("");

        const selectedFiles = Array.from(newFiles);
        const validFiles = [];

        for (const file of selectedFiles) {
            const extension = file.name
                .substring(file.name.lastIndexOf("."))
                .toLowerCase();

            if (!allowedExtensions.includes(extension)) {
                setError(t.invalidFile);
                continue;
            }

            if (file.size > MAX_FILE_SIZE) {
                setError(`${file.name}: ${t.fileSize}`);
                continue;
            }

            validFiles.push(file);
        }

        setAttachments((previous) => {
            const remainingSlots = MAX_FILES - previous.length;

            if (validFiles.length > remainingSlots) {
                setError(t.fileLimit);
            }

            return [
                ...previous,
                ...validFiles.slice(0, Math.max(0, remainingSlots))
            ];
        });
    };

    const handleFileChange = (e) => {
        addFiles(e.target.files);

        // Allow selecting the same file again after removing it.
        e.target.value = "";
    };

    const removeFile = (index) => {
        setAttachments((previous) =>
            previous.filter((_, i) => i !== index)
        );
    };

    const startVoiceInput = () => {
        const SpeechRecognition =
            window.SpeechRecognition || window.webkitSpeechRecognition;

        if (!SpeechRecognition) {
            setError(
                "Voice input is not supported. Try Microsoft Edge or Google Chrome."
            );
            return;
        }

        setError("");

        const recognition = new SpeechRecognition();

        recognitionRef.current = recognition;
        recognition.lang = voiceLanguages[language];
        recognition.continuous = false;
        recognition.interimResults = false;

        recognition.onstart = () => setListening(true);

        recognition.onresult = (event) => {
            const spokenText = event.results[0][0].transcript;

            setFormData((previous) => ({
                ...previous,
                description: previous.description
                    ? `${previous.description} ${spokenText}`
                    : spokenText
            }));
        };

        recognition.onerror = () => {
            setError(
                "Voice recognition failed. Please check microphone permission."
            );
            setListening(false);
        };

        recognition.onend = () => setListening(false);

        try {
            recognition.start();
        } catch {
            setListening(false);
            setError("Unable to start voice recognition. Please try again.");
        }
    };

    const stopVoiceInput = () => {
        if (recognitionRef.current) {
            recognitionRef.current.stop();
        }

        setListening(false);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setSuccess("");

        if (formData.description.trim().length < 10) {
            setError(t.descriptionError);
            return;
        }

        if (attachments.length > MAX_FILES) {
            setError(t.fileLimit);
            return;
        }

        const reportData = new FormData();

        reportData.append("area", formData.area.trim());
        reportData.append("landmark", formData.landmark.trim());
        reportData.append("wasteType", formData.wasteType);
        reportData.append("collectionSize", formData.collectionSize);
        reportData.append("description", formData.description.trim());

        attachments.forEach((file) => {
            reportData.append("attachments", file);
        });

        setLoading(true);

        try {
            const data = await apiRequest("/reports", {
                method: "POST",
                body: reportData
            });

            setSuccess(
                `Report submitted successfully! Tracking ID: ${
                    data.report?.trackingId || "Generated"
                }`
            );

            setFormData({
                area: "",
                landmark: "",
                wasteType: "Household",
                collectionSize: "Medium",
                description: ""
            });

            setAttachments([]);

            setTimeout(() => navigate("/my-reports"), 1800);
        } catch (err) {
            if (err.message.toLowerCase().includes("duplicate")) {
                setError(
                    "A similar complaint already exists in this area. Please check your reports."
                );
            } else {
                setError(err.message || "Unable to submit your complaint.");
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="report-page">
            <header className="report-header">
                <Link to="/dashboard" className="report-brand">
                    <span>♻</span>
                    <strong>CleanCity</strong>
                </Link>

                <div className="report-header-actions">
                    <label htmlFor="language">🌐 {t.language}</label>

                    <select
                        id="language"
                        value={language}
                        onChange={(e) => setLanguage(e.target.value)}
                        className="language-select"
                    >
                        <option value="English">English</option>
                        <option value="Tamil">தமிழ்</option>
                        <option value="Hindi">हिन्दी</option>
                        <option value="Telugu">తెలుగు</option>
                        <option value="Malayalam">മലയാളം</option>
                    </select>

                    <Link to="/dashboard" className="back-dashboard">
                        ← Dashboard
                    </Link>
                </div>
            </header>

            <main className="report-container">
                <section className="report-intro">
                    <span className="report-tag">
                        🌿 CITIZEN COMPLAINT PORTAL
                    </span>

                    <h1>{t.title}</h1>
                    <p>{t.subtitle}</p>
                </section>

                <div className="report-form-card">
                    <div className="form-card-heading">
                        <div className="form-heading-icon">📋</div>

                        <div>
                            <h2>{t.details}</h2>
                            <p>{t.completeDetails}</p>
                        </div>
                    </div>

                    {error && (
                        <div className="form-alert error-alert">
                            {error}
                        </div>
                    )}

                    {success && (
                        <div className="form-alert success-alert">
                            {success}
                        </div>
                    )}

                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label htmlFor="area">{t.area} *</label>

                            <input
                                id="area"
                                name="area"
                                value={formData.area}
                                onChange={handleChange}
                                placeholder={t.areaPlaceholder}
                                maxLength={100}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="landmark">{t.landmark} *</label>

                            <input
                                id="landmark"
                                name="landmark"
                                value={formData.landmark}
                                onChange={handleChange}
                                placeholder={t.landmarkPlaceholder}
                                maxLength={100}
                                required
                            />
                        </div>

                        <div className="form-row">
                            <div className="form-group">
                                <label htmlFor="wasteType">
                                    {t.waste} *
                                </label>

                                <select
                                    id="wasteType"
                                    name="wasteType"
                                    value={formData.wasteType}
                                    onChange={handleChange}
                                    required
                                >
                                    {wasteOptions.map((option) => (
                                        <option
                                            key={option.value}
                                            value={option.value}
                                        >
                                            {option.icon} {option.label}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="form-group">
                                <label htmlFor="collectionSize">
                                    {t.size} *
                                </label>

                                <select
                                    id="collectionSize"
                                    name="collectionSize"
                                    value={formData.collectionSize}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="Small">{t.small}</option>
                                    <option value="Medium">{t.medium}</option>
                                    <option value="Large">{t.large}</option>
                                </select>
                            </div>
                        </div>

                        {/* Camera and voice tools */}
                        <div className="media-tools">
                            <div className="media-tool-card">
                                <div className="media-tool-icon">📷</div>

                                <h3>{t.photo}</h3>
                                <p>Capture the waste location using your camera.</p>

                                <button
                                    type="button"
                                    className="media-button camera-button"
                                    onClick={openCamera}
                                >
                                    {t.camera}
                                </button>
                            </div>

                            <div className="media-tool-card">
                                <div className="media-tool-icon">🎙️</div>

                                <h3>{t.voiceTitle}</h3>
                                <p>{t.voiceInfo}</p>

                                <button
                                    type="button"
                                    className={`media-button voice-button ${
                                        listening ? "recording" : ""
                                    }`}
                                    onClick={
                                        listening
                                            ? stopVoiceInput
                                            : startVoiceInput
                                    }
                                >
                                    {listening
                                        ? `🔴 ${t.stop}`
                                        : `🎤 ${t.microphone}`}
                                </button>
                            </div>
                        </div>

                        {/* Camera preview */}
                        {cameraOpen && (
                            <div className="camera-panel">
                                <h3>📸 {t.cameraPreview}</h3>

                                <video
                                    ref={videoRef}
                                    className="camera-video"
                                    autoPlay
                                    playsInline
                                    muted
                                />

                                <div className="camera-actions">
                                    <button
                                        type="button"
                                        className="media-button camera-button"
                                        onClick={capturePhoto}
                                    >
                                        {t.capture}
                                    </button>

                                    <button
                                        type="button"
                                        className="media-button close-camera-button"
                                        onClick={() => {
                                            stopCamera();
                                            setCameraOpen(false);
                                        }}
                                    >
                                        {t.closeCamera}
                                    </button>
                                </div>
                            </div>
                        )}

                        {/* File upload */}
                        <div className="upload-section">
                            <div className="upload-heading">
                                <span className="media-tool-icon">📁</span>

                                <div>
                                    <h3>{t.upload}</h3>
                                    <p>{t.uploadInfo}</p>
                                    <small>
                                        Maximum 5 files · 5 MB per file
                                    </small>
                                </div>
                            </div>

                            <input
                                ref={fileInputRef}
                                type="file"
                                accept=".jpg,.jpeg,.png,.pdf,.doc,.docx"
                                multiple
                                onChange={handleFileChange}
                                style={{ display: "none" }}
                            />

                            <button
                                type="button"
                                className="media-button upload-button"
                                onClick={() => fileInputRef.current?.click()}
                                disabled={attachments.length >= MAX_FILES}
                            >
                                📎 {t.chooseFiles}
                            </button>

                            {attachments.length > 0 && (
                                <div className="selected-files">
                                    <h4>{t.selectedFiles}</h4>

                                    {attachments.map((file, index) => (
                                        <div
                                            className="selected-file-item"
                                            key={`${file.name}-${index}`}
                                        >
                                            <span>
                                                {file.type.startsWith("image/")
                                                    ? "🖼️"
                                                    : file.type === "application/pdf"
                                                        ? "📕"
                                                        : "📄"}
                                            </span>

                                            <div className="selected-file-info">
                                                <strong>{file.name}</strong>
                                                <small>
                                                    {(file.size / (1024 * 1024)).toFixed(2)} MB
                                                </small>
                                            </div>

                                            <button
                                                type="button"
                                                className="remove-photo"
                                                onClick={() => removeFile(index)}
                                            >
                                                {t.remove}
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        <div className="form-group">
                            <label htmlFor="description">
                                {t.description} *
                            </label>

                            <textarea
                                id="description"
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                placeholder={t.descriptionPlaceholder}
                                rows={5}
                                minLength={10}
                                maxLength={1000}
                                required
                            />

                            <small>
                                {formData.description.length}/1000 characters
                            </small>
                        </div>

                        <div className="report-info-note">
                            <span>💡</span>
                            <p>{t.note}</p>
                        </div>

                        <div className="report-form-actions">
                            <button
                                type="button"
                                className="cancel-report"
                                onClick={() => navigate("/dashboard")}
                            >
                                {t.cancel}
                            </button>

                            <button
                                type="submit"
                                className="submit-report"
                                disabled={loading}
                            >
                                {loading
                                    ? t.submitting
                                    : `${t.submit} →`}
                            </button>
                        </div>
                    </form>
                </div>

                <p className="report-footer">
                    © 2026 CleanCity | Report Smart. Collect Faster.
                </p>
            </main>
        </div>
    );
}

export default ReportGarbage;
