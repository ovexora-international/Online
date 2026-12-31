# Vexora Marketplace: setup

## 1. Firebase
1. console.firebase.google.com par project banayein.
2. Firestore Database banayein (production mode).
3. Authentication > Sign-in method > Email/Password chalu karein. Users > Add user se apna admin banayein aur uska UID copy karein.
4. Firestore > Rules mein `firestore.rules` paste karein, `YAHAN_ADMIN_UID` ki jagah apna UID likhein, Publish karein.
5. Project settings > Web app banayein aur config values copy karein.

## 2. Apps Script (orders aur pictures)
1. script.google.com par naya project (usi Google account se jis mein Firebase hai).
2. `Code.gs` paste karein. Project Settings mein "Show appsscript.json" chalu karke `appsscript.json` bhi paste karein.
3. Project Settings > Script Properties: `PROJECT_ID`, `API_KEY`, `ADMIN_UID`, `NOTIFY_EMAIL`.
4. Deploy > New deployment > Web app (Execute as: Me, Access: Anyone). URL copy karein.

## 3. Website
1. `config.js` mein Firebase values, Apps Script URL aur apna WhatsApp number likhein.
2. Sari files GitHub repo mein upload karein aur GitHub Pages chalu karein. `CNAME` file rehne dein.

## 4. Test
1. `admin.html` par login karein, aik product aur employee ID 1 banayein.
2. `index.html?ref=1` se test order karein.
3. Admin mein order dekhein, status Complete karein, phir employee ka portal check karein.

## Zaroori
- Admin password lamba aur alag rakhein.
- Employee ka portal link password jaisa hai, kisi aur ko na dein.
- API key par "HTTP referrer" restriction lagayenge to picture upload band ho jayegi.
