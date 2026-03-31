import { DEFAULT_BOOKS, DEFAULT_USERS } from "../constants/defaults";

export const getLS = (key, fallback) => {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
};

export const setLS = (key, val) => {
  localStorage.setItem(key, JSON.stringify(val));
};

export const initializeStorage = () => {
  if (!localStorage.getItem("lms_users")) setLS("lms_users", DEFAULT_USERS);
  if (!localStorage.getItem("lms_books")) setLS("lms_books", DEFAULT_BOOKS);
  if (!localStorage.getItem("lms_memberships")) setLS("lms_memberships", []);
  if (!localStorage.getItem("lms_transactions")) setLS("lms_transactions", []);
};
