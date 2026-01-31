# Supabase Kurulum Rehberi

## 1. Supabase Projesi Oluşturma

1. [Supabase](https://supabase.com) sitesine gidin
2. "Start your project" butonuna tıklayın
3. GitHub ile giriş yapın veya email ile kayıt olun
4. "New Project" butonuna tıklayın
5. Proje bilgilerini doldurun:
   - **Name**: dooit (veya istediğiniz isim)
   - **Database Password**: Güçlü bir şifre seçin (kaydedin!)
   - **Region**: Size en yakın bölgeyi seçin
6. "Create new project" butonuna tıklayın
7. Projenin oluşturulmasını bekleyin (2-3 dakika)

## 2. Supabase Credentials Alma

1. Proje oluşturulduktan sonra, sol menüden **Settings** > **API** seçeneğine gidin
2. Şu bilgileri kopyalayın:
   - **Project URL**: `https://xxxxx.supabase.co` formatında
   - **anon/public key**: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...` formatında

## 3. Database Schema Oluşturma

Supabase Dashboard'da **SQL Editor** sekmesine gidin ve aşağıdaki SQL'i çalıştırın:

```sql
-- Todos tablosunu oluştur
CREATE TABLE todos (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  label TEXT NOT NULL CHECK (label IN ('İş', 'Kişisel', 'Finans', 'Diğer')),
  background_color TEXT NOT NULL,
  is_pinned BOOLEAN DEFAULT false,
  items JSONB DEFAULT '[]'::jsonb,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Updated_at otomatik güncelleme trigger'ı
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = timezone('utc'::text, now());
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_todos_updated_at BEFORE UPDATE ON todos
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Row Level Security (RLS) - Herkes okuyabilir ve yazabilir (geliştirme için)
-- Production'da authentication ekleyebilirsiniz
ALTER TABLE todos ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Enable all operations for all users" ON todos
    FOR ALL USING (true) WITH CHECK (true);
```

## 4. Environment Variables Ayarlama

1. Proje kök dizininde `.env` dosyası oluşturun (`.env.example` dosyasını kopyalayın)
2. Supabase'den aldığınız bilgileri girin:

```env
EXPO_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

## 5. Uygulamayı Çalıştırma

1. Terminal'de proje dizinine gidin
2. Bağımlılıkları yükleyin (eğer yapmadıysanız):
   ```bash
   npm install
   ```

3. Expo development server'ı başlatın:
   ```bash
   npm start
   ```

4. Uygulama otomatik olarak Supabase'e bağlanacak ve todos'ları çekecektir.

## 6. Test Etme

1. Uygulamayı açın
2. Yeni bir todo oluşturun
3. Supabase Dashboard'da **Table Editor** > **todos** sekmesine gidin
4. Oluşturduğunuz todo'nun veritabanında göründüğünü kontrol edin

## Sorun Giderme

### "Missing Supabase environment variables" hatası
- `.env` dosyasının proje kök dizininde olduğundan emin olun
- Environment variable isimlerinin doğru olduğundan emin olun (`EXPO_PUBLIC_` prefix'i önemli!)
- Expo server'ı yeniden başlatın

### "relation todos does not exist" hatası
- SQL Editor'de schema'yı oluşturduğunuzdan emin olun
- Tablo adının `todos` olduğundan emin olun

### Bağlantı hatası
- Supabase URL'inin doğru olduğundan emin olun
- Anon key'in doğru olduğundan emin olun
- İnternet bağlantınızı kontrol edin

## İleri Seviye: Authentication Ekleme

Eğer kullanıcı bazlı todo'lar istiyorsanız:

1. Supabase Dashboard'da **Authentication** > **Providers** seçeneğine gidin
2. İstediğiniz provider'ı aktif edin (Email, Google, vs.)
3. RLS policy'lerini güncelleyin:
   ```sql
   -- Sadece kendi todo'larını görebilir
   CREATE POLICY "Users can only see their own todos" ON todos
       FOR SELECT USING (auth.uid() = user_id);
   ```

4. `todos` tablosuna `user_id` kolonu ekleyin:
   ```sql
   ALTER TABLE todos ADD COLUMN user_id UUID REFERENCES auth.users(id);
   ```

## Kaynaklar

- [Supabase Docs](https://supabase.com/docs)
- [Supabase React Native Guide](https://supabase.com/docs/guides/getting-started/tutorials/with-expo-react-native)
- [Row Level Security](https://supabase.com/docs/guides/auth/row-level-security)
