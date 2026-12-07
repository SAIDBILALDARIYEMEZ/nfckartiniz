/* Ürün verisi — fiyatlar ve metinler buradan düzenlenir */
var IG_URL = 'https://www.instagram.com/saidbilaldaryemez/';
var SHIPPING = 39;

var CHANNELS = [
  { key: 'google', label: 'Google Yorum', blurb: 'Müşteri dokunur, işletmenin Google yorum sayfası açılır.' },
  { key: 'instagram', label: 'Instagram', blurb: 'Dokunan kişi doğrudan Instagram profiline gider.' },
  { key: 'whatsapp', label: 'WhatsApp', blurb: 'Numara yazmadan WhatsApp sohbeti başlar.' },
  { key: 'sahibinden', label: 'Sahibinden', blurb: 'Vitrindeki ilan ya da mağaza sayfası açılır.' },
  { key: 'set', label: '4’lü Set', blurb: 'Dört platform bir arada; her biri ayrı kodlanmış.' }
];

var MODELS = [
  { key: 'stand', label: 'Stand', plural: 'Standlar', desc: 'Masa veya kasa üstü, ağırlıklı taban' },
  { key: 'kart', label: 'Kart', plural: 'Kartlar', desc: 'Duvara veya kasaya yapışan ince plaka' }
];

var PRICES = {
  stand: { google: 1200, instagram: 1200, whatsapp: 1200, sahibinden: 1200, set: 4400 },
  kart: { google: 900, instagram: 900, whatsapp: 900, sahibinden: 900, set: 3300 }
};

var IMAGES = {
  stand: { google: 'images/urunler/stand-google-yorum-ofis.jpg', instagram: 'images/urunler/stand-instagram-ofis.jpg', whatsapp: 'images/urunler/stand-whatsapp-ofis.jpg', sahibinden: 'images/urunler/stand-sahibinden-ofis.jpg', set: 'images/urunler/stand-4lu-set-masa.jpg' },
  kart: { google: 'images/urunler/kart-google-yorum-flat.jpg', instagram: 'images/urunler/kart-instagram-flat.jpg', whatsapp: 'images/urunler/kart-whatsapp-flat.jpg', sahibinden: 'images/urunler/kart-sahibinden-flat.jpg', set: 'images/urunler/kart-4lu-set-flat.jpg' }
};

var TIERS = [
  { qty: 1, off: 0 }, { qty: 5, off: 5 }, { qty: 10, off: 10, popular: true },
  { qty: 20, off: 15 }, { qty: 50, off: 20 }, { qty: 100, off: 25 }
];

var BA_LABELS = {
  google: ['Önce: Elle yorum isteme', 'Sonra: Tek dokunuşla yorum'],
  instagram: ['Önce: "Takip eder misiniz?"', 'Sonra: Tek dokunuşla profil'],
  whatsapp: ['Önce: Numara yazdırma', 'Sonra: Tek dokunuşla sohbet'],
  sahibinden: ['Önce: İlanı tarif etme', 'Sonra: Tek dokunuşla ilan'],
  set: ['Önce: Dört ayrı yönlendirme', 'Sonra: Dört kanal tek kutuda']
};

var FAQ_GENERAL = [
  ['Telefonum NFC destekliyor mu?', 'NFC destekli iPhone ve Android telefonlarla çalışır. Android tarafında ayarlardan NFC’nin açık olması yeterli; iPhone’da ek bir ayar gerekmez.'],
  ['Kargo ne kadar sürer?', 'Kargo 1–2 iş günü. Türkiye’nin her yerine gönderim yapıyoruz. Kargo ücreti standart tarifedendir.'],
  ['Bağlantımı sonradan değiştirebilir miyim?', 'Hayır. Ürün, seçtiğin platforma göre kodlanır ve bu bağlantı sabittir. Farklı bir kanal için o kanala ait ayrı bir kart ya da stand alman gerekir.'],
  ['Müşterinin uygulama indirmesi gerekiyor mu?', 'Gerekmiyor. Telefonu yaklaştırdığında sayfa doğrudan açılır.'],
  ['Kurulum yapmam gerekiyor mu?', 'Kurulum, ürünü yerine koymaktan ibaret. Standı masaya ya da kasaya bırakırsın; kartın arka yüzü yapışkanlı, duvara veya vitrine yapışır.'],
  ['Nasıl sipariş veririm?', 'Ürün sayfasında model, kanal ve adedi seç, ardından “Instagram’dan sipariş ver” butonuyla bize yaz. Siparişini mesajla tamamlıyoruz.'],
  ['Ürün ne kadar dayanır?', 'İçindeki çip pil kullanmaz, şarj ya da değişim gerektirmez. Fiziksel olarak yıpranmadığı sürece çalışmaya devam eder.']
];

var FAQ_BY_CHANNEL = {
  google: ['Kart hangi Google sayfasını açıyor?', 'İşletmenin Google yorum bırakma sayfasını açar. Müşteri dokunduğunda doğrudan puan ve yorum ekranına gider.'],
  instagram: ['Kart Instagram uygulamasını mı açıyor?', 'Telefonda Instagram kuruluysa profil uygulamada, değilse tarayıcıda açılır.'],
  whatsapp: ['Numaramı müşteriye göstermem gerekiyor mu?', 'Gerekmiyor. Dokunan kişide sohbet ekranı doğrudan açılır.'],
  sahibinden: ['İlanım değişince ürün çalışmaya devam eder mi?', 'Ürün sabit bir adrese kodlanır. İlan adresi değişebiliyorsa mağaza sayfanı hedef seçmek daha kullanışlı olur; bunu sipariş mesajında belirtebilirsin.'],
  set: ['Setteki ürünler ayrı ayrı mı kodlanıyor?', 'Evet. Setteki dört parçanın her biri kendi platformuna göre ayrı kodlanmış olarak gelir.']
};

var REVIEWS = [
  ['Zeynep A.', 'Kuaför · İzmir', 5, 'Aynayı gören her müşteri dokunuyor. Instagram takipçisi iki ayda gözle görülür arttı, kimseye “takip eder misiniz” demek zorunda kalmıyorum.'],
  ['Murat K.', 'Emlak · Ankara', 5, 'Vitrine Sahibinden kartını yapıştırdım. Akşam ofis kapalıyken bile ilanlara bakılıyor. Ürün geldiği gibi çalıştı.'],
  ['Elif D.', 'Kafe · İstanbul', 4, 'Kasadaki stand işini yapıyor, yorum sayısı arttı. Tabanı biraz daha ağır olsa daha iyiydi, kalabalıkta kayabiliyor.'],
  ['Serkan T.', 'Oto galeri · Bursa', 5, 'Araç camlarına kart koydum, müşteri kendi telefonundan ilana bakıyor. Anlatmakla uğraşmıyorum artık.']
];

function tl(n) { return n.toLocaleString('tr-TR') + ' ₺'; }
function productName(model, ch) {
  var c = CHANNELS.filter(function (x) { return x.key === ch; })[0];
  return c.label + ' ' + (model === 'stand' ? 'Standı' : 'Kartı');
}
