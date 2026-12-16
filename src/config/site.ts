/**
 * SİTE AYARLARI
 * Hekimin iletişim bilgileri, randevu bağlantıları ve genel metinler burada tutulur.
 * Bir değeri değiştirmek için yalnızca bu dosyayı düzenlemeniz yeterlidir.
 *
 * Değeri boş bırakılan ("") alanlar sitede sarı, kesikli çerçeveli
 * "teyit edilecek" kutusu olarak görünür. Yayına almadan önce
 * hepsini doldurun ve `showPlaceholders` değerini false yapın.
 */
export const site = {
  /** Yayına almadan önce false yapın: sarı taslak kutuları ve üst şerit gizlenir. */
  showPlaceholders: true,

  doctor: {
    name: 'Doç. Dr. Muhammed Köroğlu',
    shortName: 'Muhammed Köroğlu',
    title: 'Doç. Dr.',
    specialty: 'Ortopedi ve Travmatoloji',
    focus: 'Ayak ve ayak bileği cerrahisi',
    institution: 'İnönü Üniversitesi Turgut Özal Tıp Merkezi',
    department: 'Ortopedi ve Travmatoloji Anabilim Dalı',
    city: 'Malatya',
    /** Örn. "2023, Ortopedi ve Travmatoloji" */
    associateProfessorship: '',
    languages: 'Türkçe, İngilizce (C1)',
    /** Örn. "Türk Ortopedi ve Travmatoloji Derneği, Türk Ayak ve Ayak Bileği Cerrahisi Derneği" */
    memberships: '',
    avesis: 'https://avesis.inonu.edu.tr/muhammed.koroglu',
    orcid: 'https://orcid.org/0000-0003-4706-2308',
    /** Fotoğrafı src/assets/ klasörüne koyup Hero bileşeninde içe aktarın. Boşsa yer tutucu gösterilir. */
    hasPhoto: false,
  },

  contact: {
    /** Açık adres */
    address: '',
    phone: '+90 422 341 06 60',
    phoneExt: '5106',
    /** Hasta iletişimi için bu numaranın kullanılmasına hekim onay verdi mi? */
    phoneConfirmed: false,
    email: 'muhammed.koroglu@inonu.edu.tr',
    emailConfirmed: false,
    /** Örn. "Pazartesi ve Çarşamba, 08:30–16:00" */
    clinicHours: '',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=İnönü+Üniversitesi+Turgut+Özal+Tıp+Merkezi+Malatya',
  },

  appointment: {
    /** Hekim hastaları nasıl kabul ediyor? Teyit edilince true yapın. */
    confirmed: false,
    mhrsUrl: 'https://www.mhrs.gov.tr/vatandas/',
    mhrsPhone: '182',
    /** Hastanenin kendi randevu sayfası varsa buraya ekleyin. */
    hospitalUrl: '',
  },

  lab: {
    /** Laboratuvarın resmi adı */
    name: 'Yürüme ve Hareket Analizi Laboratuvarı',
    nameConfirmed: false,
    /** Örn. "2021" */
    founded: '',
    /** Hastane içindeki yeri, örn. "Fizik Tedavi binası, zemin kat" */
    location: '',
    /** Ortalama analiz süresi, örn. "Yaklaşık 1,5 saat" */
    duration: '',
  },
} as const;

export type Site = typeof site;
