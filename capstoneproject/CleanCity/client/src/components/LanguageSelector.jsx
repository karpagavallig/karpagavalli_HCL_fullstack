
import React from "react";
import { useLanguage } from "../context/LanguageContext";
import "./LanguageSelector.css";

const languages = [
    {
        code: "en",
        name: "English",
        native: "English",
        flag: "🇬🇧"
    },
    {
        code: "ta",
        name: "Tamil",
        native: "தமிழ்",
        flag: "🇮🇳"
    },
    {
        code: "hi",
        name: "Hindi",
        native: "हिन्दी",
        flag: "🇮🇳"
    },
    {
        code: "te",
        name: "Telugu",
        native: "తెలుగు",
        flag: "🇮🇳"
    },
    {
        code: "ml",
        name: "Malayalam",
        native: "മലയാളം",
        flag: "🇮🇳"
    },
    {
        code: "kn",
        name: "Kannada",
        native: "ಕನ್ನಡ",
        flag: "🇮🇳"
    }
];

const LanguageSelector = () => {
    const { language, changeLanguage, t } = useLanguage();

    const handleLanguageChange = (event) => {
        changeLanguage(event.target.value);
    };

    return (
        <div className="language-selector">
            <span className="language-icon">🌐</span>

            <label htmlFor="language-select">
                {t("selectLanguage")}
            </label>

            <select
                id="language-select"
                value={language}
                onChange={handleLanguageChange}
            >
                {languages.map((lang) => (
                    <option key={lang.code} value={lang.code}>
                        {lang.flag} {lang.native}
                    </option>
                ))}
            </select>
        </div>
    );
};

export default LanguageSelector;
