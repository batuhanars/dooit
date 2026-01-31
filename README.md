# Dooit

Dooit, günlük görevlerinizi organize etmenize yardımcı olan, modern ve kullanıcı dostu bir Yapılacaklar Listesi (Todo) uygulamasıdır. React Native ve Expo kullanılarak geliştirilmiş olup, arka planda Supabase gücünden faydalanır.

## 🚀 Özellikler

- **Görev Yönetimi:**
  - Hızlıca yeni görevler ekleyin.
  - Görevleri tamamlandı olarak işaretleyin veya silin.
  - Görevleri düzenleyin ve güncelleyin.
- **Kategorizasyon:** Görevlerinizi "İş", "Kişisel", "Finans" ve "Diğer" gibi kategorilere ayırın.
- **Alt Maddeler:** Karmaşık görevleri daha küçük alt maddelere bölün.
- **Sabitleme:** Önemli görevleri listenin en üstüne sabitleyin.
- **Kişiselleştirme:** Her görev için farklı arka plan renkleri seçerek görsel ayrım sağlayın.
- **Güvenli Veritabanı:** Tüm verileriniz Supabase üzerinde güvenli bir şekilde saklanır.

## 🛠 Kullanılan Teknolojiler

Bu proje aşağıdaki teknolojiler kullanılarak geliştirilmiştir:

- **Framework:** [React Native](https://reactnative.dev/) & [Expo](https://expo.dev/)
- **Dil:** [TypeScript](https://www.typescriptlang.org/)
- **Veritabanı & Backend:** [Supabase](https://supabase.com/)
- **Durum Yönetimi (State Management):** [Zustand](https://zustand-demo.pmnd.rs/)
- **Form Yönetimi:** [React Hook Form](https://react-hook-form.com/) & [Zod](https://zod.dev/)
- **Yönlendirme (Routing):** [Expo Router](https://docs.expo.dev/router/introduction/)
- **İkonlar:** [@expo/vector-icons](https://icons.expo.fyi/)

## ⚙️ Kurulum

Projeyi yerel ortamınızda çalıştırmak için aşağıdaki adımları izleyin.

### Gereksinimler

- [Node.js](https://nodejs.org/) (LTS sürümü önerilir)
- [npm](https://www.npmjs.com/) veya [yarn](https://yarnpkg.com/)

### Adımlar

1. **Repoyu klonlayın:**

   ```bash
   git clone <repo-url>
   cd dooit
   ```

2. **Bağımlılıkları yükleyin:**

   ```bash
   npm install
   ```

3. **Supabase Kurulumu:**
   Projenin çalışabilmesi için Supabase bağlantısının yapılması gerekmektedir. Detaylı kurulum adımları için [SUPABASE_SETUP.md](./SUPABASE_SETUP.md) dosyasını inceleyin.

   Kısaca:
   - Supabase üzerinde yeni bir proje oluşturun.
   - Veritabanı tablolarını oluşturun (SQL kodları `SUPABASE_SETUP.md` içinde mevcuttur).
   - `.env` dosyasını oluşturun ve API anahtarlarınızı girin.

4. **Uygulamayı çalıştırın:**

   ```bash
   npm start
   ```

5. **Cihazda test edin:**
   - **Android:** `a` tuşuna basın veya `npm run android` komutunu kullanın. (Android Emulator veya fiziksel cihaz gerektirir)
   - **iOS:** `i` tuşuna basın veya `npm run ios` komutunu kullanın. (macOS ve iOS Simulator gerektirir)

## 📂 Proje Yapısı

- `app/`: Uygulama sayfaları ve yönlendirme (Expo Router).
- `components/`: Tekrar kullanılabilir UI bileşenleri.
- `store/`: Zustand ile yönetilen global durum (store).
- `hooks/`: Özel React hook'ları.
- `libs/`: Yardımcı fonksiyonlar ve API istekleri.
- `styles/`: Global stil dosyaları ve tema ayarları.

## 🤝 Katkıda Bulunma

Katkılarınızı bekliyoruz! Bir hata bulursanız veya yeni bir özellik eklemek isterseniz, lütfen bir "issue" açın veya "pull request" gönderin.

1. Bu repoyu "fork"layın.
2. Yeni bir "branch" oluşturun (`git checkout -b ozellik/yeni-ozellik`).
3. Değişikliklerinizi yapın ve kaydedin (`git commit -m 'Yeni özellik eklendi'`).
4. Branch'inizi gönderin (`git push origin ozellik/yeni-ozellik`).
5. Bir "Pull Request" oluşturun.
