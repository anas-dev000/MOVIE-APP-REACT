import axios from "axios";
import Store from "../redux/store/store";
import { LoaderAction } from "../redux/actions/LoaderAction";


export const axiosInstance = axios.create({
  baseURL: "https://api.themoviedb.org/3/",
});

const getCurrentLanguage = () => {
  const savedLang = localStorage.getItem('language') || 'EN';
  return savedLang === "AR" ? "ar" : "en";
};

axiosInstance.interceptors.request.use(
  (config) => {
    Store.dispatch(LoaderAction(true));
    
    config.params = {
      ...config.params,
      api_key: "3fb8345ed39c96353f20a4407cc4d32d",
      language: getCurrentLanguage(),
    };
    
    return config;
  },
  (error) => {
    Store.dispatch(LoaderAction(false));
    return Promise.reject(error);
  }
);

axiosInstance.interceptors.response.use(
  (response) => {
    Store.dispatch(LoaderAction(false));
    return response;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export const updateLanguage = (language) => {
  localStorage.setItem('language', language);
};