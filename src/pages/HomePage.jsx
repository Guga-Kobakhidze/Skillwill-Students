import React from "react";
import { useLanguage } from "../context/LanguageProvider";

const translate = {
  en: {
    title: "Home Page",
  },
  ka: {
    title: "მთავარი გვერდი",
  },
};

const HomePage = () => {
  const { language } = useLanguage();

  return (
    <div>
      <h1>{translate[language].title}</h1>
    </div>
  );
};

export default HomePage;
