/** Laboratuvar sayfasındaki metinler. */

export const audience = [
  { icon: 'child', text: 'Serebral palsi gibi nörolojik hastalığı olan çocuklarda tedavi planlaması' },
  { icon: 'foot', text: 'Ayak şekil bozuklukları ve düz tabanın değerlendirilmesi' },
  { icon: 'bars', text: 'Ameliyat öncesi ve sonrası yürüyüşün karşılaştırılması' },
  { icon: 'brace', text: 'Protez ve ortez kullananların takibi' },
  { icon: 'search', text: 'Bilimsel araştırmalar' },
];

export const day = [
  { icon: 'shirt', title: 'Hazırlık', text: 'Rahat, kısa kıyafet ve varsa kullandığınız ayakkabı ya da ortez ile gelin.' },
  { icon: 'ruler', title: 'Ölçümler', text: 'Boy, kilo ve bacak ölçüleriniz alınır, cildinize küçük işaretleyiciler yapıştırılır.' },
  { icon: 'walk', title: 'Yürüyüş', text: 'Yürüme yolunda birkaç kez kendi hızınızda yürürsünüz.' },
  { icon: 'film', title: 'Rapor', text: 'Kayıtlar hekim tarafından yorumlanır ve rapora dönüştürülür.' },
];

export const team = [
  { color: '#ff6a4d', tag: 'Doktorlar', title: 'Değerlendirme ve yorum', text: 'Analiz ihtiyacını belirler, sonuçları muayene bulgularıyla birlikte yorumlar ve tedavi planına yansıtır.' },
  { color: '#f5c451', tag: 'Hemşireler', title: 'Hazırlık ve bakım', text: 'Hastanın analize hazırlanmasına ve ölçüm sırasında rahat etmesine yardımcı olur.' },
  { color: '#4fd1a5', tag: 'Fizyoterapistler', title: 'Ölçüm ve rehabilitasyon', text: 'İşaretleyici ve sensörleri yerleştirir, ölçümleri yürütür ve rehabilitasyon programına katkı sağlar.' },
  { color: '#5ab8ff', tag: 'Mühendisler', title: 'Sistemler ve veri', text: 'Cihazların kalibrasyonunu yapar, kaydedilen verileri işler ve rapora hazır hale getirir.' },
];

/** Yürüme döngüsünün evreleri: [ad, başlangıç %, bitiş %, açıklama] */
export const phases: [string, number, number, string][] = [
  ['İlk temas', 0, 2, 'Topuğun yere değdiği an. Adımın yumuşak başlaması bu ana bağlıdır.'],
  ['Yüklenme yanıtı', 2, 12, 'Vücut ağırlığı öndeki bacağa aktarılır. Diz hafifçe bükülerek darbeyi emer, ayak tabanı yere oturur.'],
  ['Orta duruş', 12, 31, 'Vücut tek ayak üzerinde ilerler. Ayak arkı ve ayak bileği, dengeyi korumak için birlikte çalışır.'],
  ['Son duruş', 31, 50, 'Topuk yerden kalkar, yük ön ayağa ve parmaklara geçer. Başparmak çıkıntısı gibi ön ayak sorunları en çok bu evrede hissedilir.'],
  ['Salınım öncesi', 50, 62, 'Ağırlık diğer bacağa aktarılırken ayak parmaklardan itilerek yerden ayrılmaya hazırlanır.'],
  ['Erken salınım', 62, 75, 'Ayak yerden kalkar; kalça ve diz bükülerek ayağın yere takılmadan ileri gitmesini sağlar.'],
  ['Orta salınım', 75, 87, 'Bacak gövdenin önüne geçer. Ayak bileğinin yukarı kalkması, parmakların yere sürtünmesini önler.'],
  ['Son salınım', 87, 100, 'Diz uzanır, ayak bir sonraki adıma hazırlanır ve döngü yeniden başlar.'],
];
