
import { createContext, useContext, useState } from "react";
import translations from "../i18n/translations";

const LanguageContext = createContext(null);

export const LanguageProvider = ({ children }) => {
    const [language, setLanguage] = useState(() => {
        const savedLanguage = localStorage.getItem("cleancity-language");

        return translations[savedLanguage] ? savedLanguage : "en";
    });

    const changeLanguage = (newLanguage) => {
        if (!translations[newLanguage]) {
            return;
        }

        setLanguage(newLanguage);
        localStorage.setItem("cleancity-language", newLanguage);
    };

    const t = (key) => {
        return translations[language]?.[key]
            || translations.en[key]
            || key;
    };

    return (
        <LanguageContext.Provider
            value={{
                language,
                changeLanguage,
                t
            }}
        >
            {children}
        </LanguageContext.Provider>
    );
};

export const useLanguage = () => {
    const context = useContext(LanguageContext);

    if (!context) {
        throw new Error(
            "useLanguage must be used inside LanguageProvider"
        );
    }

    return context;
};
