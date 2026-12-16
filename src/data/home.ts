/** Ana sayfadaki metin blokları. Metinleri buradan değiştirebilirsiniz. */

export const steps = [
  { icon: 'steth', title: 'Muayene', text: 'Şikayetinizi dinleriz, ayağınızı ayakta ve yürürken muayene ederiz.' },
  { icon: 'xray', title: 'Tetkikler', text: 'Gerekirse röntgen, MR veya yürüme analizi istenir.' },
  { icon: 'plan', title: 'Tedavi planı', text: 'Ameliyatsız ve ameliyatlı seçenekler, olası riskleriyle birlikte konuşulur.' },
  { icon: 'care', title: 'Tedavi', text: 'Birlikte karar verilen yöntem uygulanır.' },
  { icon: 'walk', title: 'Kontrol ve rehabilitasyon', text: 'Düzenli kontroller ve gerekirse fizik tedavi programı.' },
];

export const faq = [
  {
    q: 'Her ayak ağrısı ameliyat gerektirir mi?',
    a: 'Hayır. Ayak ve ayak bileği sorunlarının çoğu ayakkabı düzenlemesi, tabanlık, egzersiz ve fizik tedavi gibi yöntemlerle takip edilir. Ameliyat kararı, muayene ve tetkiklerden sonra sizinle birlikte verilir.',
  },
  {
    q: 'Yürüme analizi ağrılı mı?',
    a: 'Hayır. Cildinize küçük işaretleyiciler yapıştırılır ve sizden yürüme yolunda kendi hızınızda yürümeniz istenir. İğne ya da ilaç kullanılmaz.',
  },
  {
    q: 'Ameliyattan sonra iyileşme ne kadar sürer?',
    a: 'Ameliyatın türüne ve kişiye göre değişir. Size uygulanacak tedavinin iyileşme süreci, kontrol ve rehabilitasyon programı muayene sırasında ayrıntılı olarak anlatılır.',
  },
  {
    q: 'Muayeneye gelirken yanımda ne getirmeliyim?',
    a: 'Varsa önceki röntgen ve MR görüntüleriniz, raporlarınız, kullandığınız ilaçların listesi ve sık giydiğiniz ayakkabınız ile varsa tabanlık veya ortezinizi getirmeniz muayeneyi kolaylaştırır.',
  },
  {
    q: 'Randevuyu nereden alabilirim?',
    a: 'Randevular Merkezi Hekim Randevu Sistemi (MHRS) üzerinden, internetten veya ALO 182 hattından alınabilir.',
    confirm: 'Randevu kanalı hekimle teyit edilecek',
  },
];

export const bring = [
  { icon: 'xray', text: 'Varsa önceki röntgen ve MR görüntüleri' },
  { icon: 'film', text: 'Daha önceki raporlar ve epikrizler' },
  { icon: 'pill', text: 'Kullandığınız ilaçların listesi' },
  { icon: 'shoe', text: 'Sık giydiğiniz ayakkabı, varsa tabanlık veya ortez' },
];
