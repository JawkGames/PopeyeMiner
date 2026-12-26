# Popeye Miner
An original 3D underground excavation adventure by Jawk Games. Dig through soft soil and hard rock, collect crystals and return to the shaft lift. Avoid falling boulders and cave crawlers; oxygen vents and spinach replenish air. Six mine themes, thirty missions, six guardian rounds, stars, unlockable outfits, daily cargo, local save and optional rewarded continues.
Controls: WASD/arrows or mobile direction buttons, Space for spinach. Browser rewards are clearly simulated; Android/iOS distinct AdMob settings are integrated. Real-device performance and real ad serving are not verified. No store publishing.
Development: npm ci; npm test; npm run build; npm run check (CHROME_PATH for Chromium); npx cap sync for Android and iOS.

## Jawk Games — UI / ses ve AAB öncesi kontrol
- Mevcut kapak yükleme ilerledikçe soldan sağa renklenir. Web: sağ üst tam ekran / O; destekleyen tarayıcıda portre kilidi. Native: sistem çubukları gizlenir, iOS ana ekran çizgisi otomatik gizlenir.
- Ses ayarı: müzik + efekt → yalnız efekt → sessiz → ilk durum. Seçim kayıtlıdır. Arka plana geçince, odak kaybolunca veya tam ekran reklamdayken ses üretilmez.
- **AAB almadan önce** tüm oyun içi arayüz, öğretici, mesaj ve açıklamalar şu 16 dile çevrilip test edilecek: en-US, tr-TR, es-ES, fr-FR, de-DE, pt-BR, ru-RU, id, vi, ja-JP, zh-CN, ko-KR, hi-IN, ar, bn-BD, ur. Bu güncellemede çeviri yapılmadı. Dil seçimi açılır liste; mevcut İngilizce/Türkçe korunur. Popeye adı değişmez.
- Sesler mevcut projedeki özgün prosedürel efekt ve müzik kodudur (`src/audio.js`); yeni ses/görsel varlığı eklenmedi. Mağaza yayını veya AAB işlemi yapılmadı.
