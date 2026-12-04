# Kurs Web Sitesi

LGS ve YKS hazirlik kurslari icin hazir web sitesi sablonu (React + Vite + Tailwind).

## Kendi kursuna uyarlama

Marka adi, telefon, e-posta, subeler, programlar ve yorumlar tek dosyadadir:

    src/data/siteConfig.ts

Ek olarak sayfa basligi icin `index.html` icindeki "Kurs Adi" yazisini degistir.
Gorselleri `public/images/` klasorunde degistirebilirsin.

## Form

- `formEndpoint` bos ise form, e-posta uygulamasini acar.
- Bir form servisi adresi yazilirsa form oraya gonderilir.

## Calistirma

    npm install
    npm run dev
    npm run build
