// SIRF YEH FILE EDIT KAREIN (README dekhein)
export const firebaseConfig = {
  apiKey: "AIzaSyC5H1TKm-12o10qOCmoi669WE3RlvFJdj0",
  authDomain: "shop-vexorainternational.firebaseapp.com",
  projectId: "shop-vexorainternational",
  appId: "1:726692475929:web:7a2d8c731fd78d0c462688"
};
export const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbyfpSeNaddN-CYQ1_cSU0BJ6tXqTl4TSDonAxyoEM343OteNrL9jIy-hOSTGKlaEFfHCw/exec";
export const SHOP_NAME = "Vexora Marketplace";
export const SHOP_WHATSAPP = "923189309729"; // 92 ke sath, bina +
export const CURRENCY = "Rs";

// Jab tak upar ki values na bharein, site saaf message dikhati hai
export const READY = !/YAHAN|YOUR_/.test(JSON.stringify(firebaseConfig) + SCRIPT_URL);
