// SIRF YEH FILE EDIT KAREIN (README dekhein)
export const firebaseConfig = {
  apiKey: "YAHAN_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT",
  appId: "YAHAN_APP_ID"
};
export const SCRIPT_URL = "YAHAN_APPS_SCRIPT_WEB_APP_URL";
export const SHOP_NAME = "Vexora Marketplace";
export const SHOP_WHATSAPP = "923001234567"; // 92 ke sath, bina +
export const CURRENCY = "Rs";

// Jab tak upar ki values na bharein, site saaf message dikhati hai
export const READY = !/YAHAN|YOUR_/.test(JSON.stringify(firebaseConfig) + SCRIPT_URL);
