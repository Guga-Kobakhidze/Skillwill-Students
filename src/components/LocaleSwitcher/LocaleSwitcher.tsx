import { useTranslation } from "react-i18next";
import { LOCALSTORAGE_KEYS } from "../../config";
import { Button } from "@mui/material";

const LocaleSwitcher = () => {
  const { i18n } = useTranslation();

  const handleChangeLanguage = () => {
    const language = localStorage.getItem(LOCALSTORAGE_KEYS.LANGUAGE);
    const newLanguage = language === "en" ? "ka" : "en";

    localStorage.setItem(LOCALSTORAGE_KEYS.LANGUAGE, newLanguage);
    i18n.changeLanguage(newLanguage);
  };

  return (
    <Button onClick={handleChangeLanguage} sx={{ color: "white" }}>
      {i18n.language === "en" ? "Ka" : "En"}
    </Button>
  );
};

export default LocaleSwitcher;
