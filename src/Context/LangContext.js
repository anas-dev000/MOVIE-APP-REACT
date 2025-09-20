import React, { useState } from "react";
export const LangContext = React.createContext();

export const LangProvider = ({ children }) => {
  const [contextLang, setContextLang] = useState("EN");

  const getApiLanguage = () => {
    return contextLang === "AR" ? "ar" : "en";
  };

  const toggleLanguage = () => {
    setContextLang(contextLang === "EN" ? "AR" : "EN");
  };

  return (
    <LangContext.Provider
      value={{
        contextLang,
        setContextLang,
        getApiLanguage,
        toggleLanguage,
      }}
    >
      {children}
    </LangContext.Provider>
  );
};
