# Supabase Migration Rehberi

## Migration Dosyaları Nedir?

Migration dosyaları SQL scriptleridir ve veritabanı şemasını versiyonlu bir şekilde yönetir.

## Dosya Konumu

- **Konum:** `/database/migrations/`
- **Dosya:** `001_create_todos_table.sql`

## Migration'u Supabase'e Gönderme

### 1. Supabase CLI Kurulumu (İlk Sefer)

```bash
npm install -g supabase
```

### 2. Supabase Projesine Bağlanma

```bash
supabase login
```

Tarayıcıda açılacak, Supabase hesabınla giriş yapın ve token oluşturun.

### 3. Supabase Projeyi Bağlama

```bash
supabase link --project-ref YOUR_PROJECT_REF
```

Project ref'inizi [supabase.com](https://supabase.com) dashboard'dan alabilirsiniz.

### 4. Migration Gönderme

```bash
supabase db push
```

**Bu komut:**
- `001_create_todos_table.sql` dosyasını oku
- Supabase'deki veritabanına bağlan
- SQL'i otomatik olarak çalıştır
- Tablolar ve RLS policies'leri oluştur ✅

## Migration'un İçeriği

### Oluşturulan Tablo: `todos`

**Kolonlar:**
- `id` - UUID Primary Key (otomatik)
- `user_id` - Sahibi olan kullanıcı (auth.users ile bağlantılı)
- `title` - Todo başlığı
- `label` - Kategori ("İş", "Kişisel", "Finans", "Diğer")
- `background_color` - Arka plan rengi
- `is_pinned` - Sabitlenmiş mi?
- `items` - Alt checklist öğeleri (JSON)
- `created_at` - Oluşturma tarihi
- `updated_at` - Güncelleme tarihi (otomatik)

### Güvenlik (RLS - Row Level Security)

RLS policies'ler sayesinde:
- ✅ Kullanıcılar **sadece kendi todolarını** görebilirler
- ✅ Başka kullanıcıların todolarını **göremezler**
- ✅ Veritabanında otomatik filtreleme yapılır

## Local Development (Opsiyonel)

Supabase'in local Docker versiyonuyla test etmek için:

```bash
supabase start
```

Ardından `supabase db push` ile migration'u local'e gönderir.

## Kontrol Etme

Migration başarılı mı?

1. [supabase.com](https://supabase.com) dashboard'a git
2. Projektine git → SQL Editor
3. Aşağıdaki komutu çalıştır:
   ```sql
   SELECT table_name FROM information_schema.tables WHERE table_schema = 'public';
   ```
4. **`todos`** tablosunun listede olduğunu gör ✅

## Sonraki Adımlar

1. `supabase db push` ile migration'u gönder
2. App'te todos fetch etmeye başla
3. Tablolar otomatik olarak Supabase'de oluşturulmuş olacak
