export interface CourseProgram {
  id: 'yks' | 'lgs' | 'ara-sinif' | 'mezun';
  tabLabel: string;
  title: string;
  targetGroup: string;
  weeklyHours: string;
  classSize: string;
  examFrequency: string;
  summary: string;
  curriculumPoints: string[];
  includedMaterials: string[];
}

export interface PillarItem {
  number: string;
  title: string;
  description: string;
  metric: string;
  image?: string;
  imageAlt?: string;
  spanWide?: boolean;
}

export interface BranchItem {
  id: string;
  city: string;
  district: string;
  name: string;
  address: string;
  phone: string;
  hours: string;
  programs: string[];
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  achievement: string;
  quote: string;
}

export const SITE_CONFIG = {
  brandName: 'Kurs Adı',
  domainDisplay: 'alanadi.com',
  domainHref: 'https://alanadi.com/',
  email: 'ornek@alanadi.com',
  emailHref: 'mailto:ornek@alanadi.com',
  phoneDisplay: '0XXX XXX XX XX',
  phoneHref: 'tel:+900000000000',
  // Bos birakilirsa form mailto ile e-posta uygulamasini acar.
  // Bir form servisi adresi (ornegin Formspree) yazilirsa form oraya gonderilir.
  formEndpoint: '',
  heroImages: ['images/sinif2.jpg', 'images/kutuphane.jpg', 'images/sinif.jpg'],
  heroImageAlt: 'Doğal gün ışığı alan modern kurs merkezi etüt salonunda sınava hazırlanan öğrenciler',
  copyrightYear: '2026',
  developerSignature: 'iso.code',
};

export const HERO_METRICS = [
  {
    value: '12 Kişi',
    label: 'Maksimum Butik Sınıf Mevcudu',
  },
  {
    value: '42 Deneme',
    label: 'Yıllık Türkiye Geneli Ölçme ve Analiz',
  },
  {
    value: '21:30',
    label: 'Hafta İçi Akşam Etüt & Kütüphane',
  },
  {
    value: 'Haftalık',
    label: 'Veli Bilgilendirme Raporu',
  },
];

export const EDUCATION_PILLARS: PillarItem[] = [
  {
    number: '01.',
    title: 'Çoklu Takip ve Birebir Akademik Koçluk',
    description:
      'Her öğrenciye atanan akademik danışman; haftalık ödev kontrolü, konu tamamlama hızı ve deneme net eğilimlerini düzenli olarak izleyerek kişiye özel çalışma takvimi oluşturur.',
    metric: 'Haftalık 1-1 Danışmanlık Görüşmesi',
    image: 'images/ozelegitim.jpg',
    imageAlt: 'Eğitim danışmanı ve öğrenci çalışma programını inceliyor',
    spanWide: true,
  },
  {
    number: '02.',
    title: 'Kişiye Özel Analiz ve Soru Kitapçığı',
    description:
      'Her deneme sınavının ardından yanlış yapılan ve boş bırakılan kazanımlar tespit edilir; öğrencinin yalnızca eksik olduğu konulara odaklanan özel tekrar fasikülleri basılır.',
    metric: 'Kazanım Bazlı Detaylı Deneme Analizi',
  },
  {
    number: '03.',
    title: 'Sessiz Etüt ve Akşam Çalışma Merkezi',
    description:
      'Ders dışı saatlerde öğrencilerin dikkat dağıtıcı unsurlardan uzak çalışabileceği, branş öğretmenlerinin nöbetçi olarak soru çözdüğü modern etüt salonları akşam 21:30’a kadar açıktır.',
    metric: 'Branş Öğretmeni Eşliğinde Günlük Etüt',
    image: 'images/sinif2.jpg',
    imageAlt: 'Sessiz etüt ve kütüphane salonunda ders çalışan öğrenciler',
  },
  {
    number: '04.',
    title: 'Akustik Tasarımlı Butik Derslikler',
    description:
      'Seviye gruplarına göre oluşturulan maksimum 12 kişilik sınıflarda etkileşimli tahta ve yeni nesil yayınlarla ders işlenir; her öğrencinin derse aktif katılımı sağlanır.',
    metric: 'Seviyeye Göre Ayrılmış 12 Kişilik Gruplar',
    image: 'images/ozelegitim.jpg',
    imageAlt: 'Modern butik sınıf ortamı ve akıllı tahta ile ders işleyen öğrenciler',
    spanWide: true,
  },
];

export const COURSE_PROGRAMS: CourseProgram[] = [
  {
    id: 'yks',
    tabLabel: 'YKS (TYT - AYT)',
    title: '12. Sınıf Üniversite Hazırlık Programı',
    targetGroup: '12. Sınıf Sayısal, Eşit Ağırlık ve Sözel Öğrencileri',
    weeklyHours: '20 Saat Ders + 10 Saat Etüt',
    classSize: '10–12 Öğrenci',
    examFrequency: 'Haftalık TYT / AYT Denemesi',
    summary:
      'Okul temposunu aksatmadan TYT temelini sonbaharda tamamlayan, ikinci dönem AYT derinleşmesine ve hız kazanımına odaklanan yoğunlaştırılmış sınav hazırlık modeli.',
    curriculumPoints: [
      'Ağustos ayında erken başlangıçlı TYT temel kampı',
      'Kazanım eksiğine göre otomatik üretilen kişiye özel soru kitapçıkları',
      'Branş bazlı birebir soru çözüm saatleri ve akşam etütleri',
      'Tercih döneminde kariyer ve bölüm sıralama danışmanlığı',
    ],
    includedMaterials: [
      'Yeni Nesil Konu Anlatım Modülleri (18 Fasikül)',
      'Soru Bankası Seti ve Dijital Video Çözüm Erişimi',
      '42 Adet Türkiye Geneli Kurumsal Deneme Sınavı',
      'Veli ve Öğrenci Dijital Takip Portalı Üyeliği',
    ],
  },
  {
    id: 'mezun',
    tabLabel: 'Mezun Yoğun Kamp',
    title: 'Mezun Öğrenciler İçin Tam Gün YKS Kampı',
    targetGroup: 'Üniversite Sınavına Yeniden Hazırlanan Mezun Adaylar',
    weeklyHours: '28 Saat Ders + 16 Saat Zorunlu Etüt',
    classSize: '10–12 Öğrenci',
    examFrequency: 'Haftada 2 Kurumsal Deneme',
    summary:
      'Önceki yılın sınav verilerini merkeze alarak zaman yönetimini, net istikrarını ve yüksek puan hedeflerini güvence altına alan tam gün kamp disiplini.',
    curriculumPoints: [
      'İlk hafta geçmiş YKS sonucuna göre bireysel eksik haritası çıkarımı',
      'Hafta içi her gün 09:00–17:30 arası ders ve gözetimli etüt programı',
      'Süre baskısı altında soru çözme ve optik hızlandırma antrenmanları',
      'Psikolojik sınav kaygısı yönetimi ve haftalık koçluk takibi',
    ],
    includedMaterials: [
      'İleri Düzey AYT Branş Denemeleri Paketi',
      'Kişiye Özel Hata Defteri ve Telafi Kitapçıkları',
      'Tam Gün Kütüphane ve Masa Tahsisi',
      'Haftalık Veli Gelişim Raporu',
    ],
  },
  {
    id: 'lgs',
    tabLabel: 'LGS (8. Sınıf)',
    title: 'LGS Nitelikli Lise Hazırlık Programı',
    targetGroup: '8. Sınıf Öğrencileri',
    weeklyHours: '16 Saat Ders + 8 Saat Etüt',
    classSize: '8–12 Öğrenci',
    examFrequency: 'Haftalık LGS Denemesi',
    summary:
      'Okuma anlama, sözel-sayısal mantık ve yeni nesil beceri temelli soru çözümünü adım adım öğreten, okul yazılılarını da destekleyen LGS programı.',
    curriculumPoints: [
      'Paragraf ve matematiksel muhakeme odaklı haftalık atölye çalışmaları',
      'Okul yazılı dönemlerinde birebir yazılı hazırlık ve konu tekrarı',
      'Haftalık ödev takip çizelgesi ile düzenli çalışma alışkanlığı kazanımı',
      'Nitelikli liseler hedefiyle aylık deneme sıralama değerlendirmesi',
    ],
    includedMaterials: [
      'Beceri Temelli LGS Soru Bankaları (Tüm Dersler)',
      'Haftalık Kazanım Değerlendirme Föyleri',
      '36 Adet LGS Türkiye Geneli Deneme Sınavı',
      'Veli Bilgilendirme Mobil Takip Sistemi',
    ],
  },
  {
    id: 'ara-sinif',
    tabLabel: 'Ara Sınıflar (9-10-11)',
    title: 'Okula Destek ve Erken YKS Temeli',
    targetGroup: '9, 10 ve 11. Sınıf Lise Öğrencileri',
    weeklyHours: '12 Saat Ders + 6 Saat Etüt',
    classSize: '10–12 Öğrenci',
    examFrequency: 'Ayda 2 Genel Tarama Sınavı',
    summary:
      'Lise not ortalamasını (OBP) yüksek tutarken 11. sınıftan itibaren TYT konularını eksiksiz tamamlayarak son yıla büyük bir avantajla geçiş sağlayan program.',
    curriculumPoints: [
      'MEB müfredatı ile birebir uyumlu okul yazılı hazırlık kampları',
      '11. sınıflarda yaz dönemi öncesi TYT temel konularının bitirilmesi',
      'Temel matematik ve geometri altyapı güçlendirme çalışmaları',
      'Erken alan seçimi (Sayısal / EA / Sözel) ve meslek rehberliği',
    ],
    includedMaterials: [
      'Sınıf Düzeyine Özel Konu ve Soru Modülleri',
      'Yazılı Öncesi Çalışma Fasikülleri',
      'Dijital Konu Anlatım Kütüphanesi Erişimi',
      'Dönemlik Akademik Gelişim Karnesi',
    ],
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    name: 'Öğrenci Adı',
    role: 'Üniversite ve Bölüm',
    achievement: 'Başarı Bilgisi',
    quote:
      'Bu alana öğrencinin kendi sözleri yazılır. Her deneme sonrası hazırlanan eksik konu çalışmaları ve akşam etütleri netlerimi düzenli olarak artırdı.',
  },
  {
    id: 't2',
    name: 'Veli Adı',
    role: 'Öğrenci Velisi',
    achievement: 'Yerleşilen Okul',
    quote:
      'Bu alana velinin kendi sözleri yazılır. Ödev takibi ve deneme sonuçları her hafta düzenli olarak bizimle paylaşıldı.',
  },
  {
    id: 't3',
    name: 'Mezun Öğrenci Adı',
    role: 'Üniversite ve Bölüm',
    achievement: 'Başarı Bilgisi',
    quote:
      'Bu alana mezun öğrencinin kendi sözleri yazılır. Tam gün çalışma düzeni ve haftalık planlama disiplinimi korumama yardımcı oldu.',
  },
];

export const PLACEMENT_STATS = [
  {category: 'Tıp, Diş Hekimliği ve Eczacılık', count: '00 Öğrenci', period: 'Sınav Yılı YKS'},
  {category: 'Mühendislik ve Mimarlık Fakülteleri', count: '00 Öğrenci', period: 'Sınav Yılı YKS'},
  {category: 'Hukuk, İşletme ve Psikoloji', count: '00 Öğrenci', period: 'Sınav Yılı YKS'},
  {category: 'Fen ve Proje Anadolu Liseleri', count: '%00', period: 'Sınav Yılı LGS'},
];

export const BRANCHES: BranchItem[] = [
  {
    id: 'sube-1',
    city: 'Şehir',
    district: 'İlçe',
    name: 'Merkez Şube',
    address: 'Mahalle, Cadde, No - İlçe / Şehir',
    phone: '0XXX XXX XX XX',
    hours: 'Hafta içi 09:00 – 21:30 · Hafta sonu 09:00 – 18:00',
    programs: ['YKS', 'LGS', 'Mezun Kamp', 'Ara Sınıflar'],
  },
  {
    id: 'sube-2',
    city: 'Şehir',
    district: 'İlçe',
    name: 'İkinci Şube',
    address: 'Mahalle, Cadde, No - İlçe / Şehir',
    phone: '0XXX XXX XX XX',
    hours: 'Hafta içi 08:30 – 21:00 · Hafta sonu 09:00 – 18:30',
    programs: ['YKS', 'LGS', 'Ara Sınıflar'],
  },
];
