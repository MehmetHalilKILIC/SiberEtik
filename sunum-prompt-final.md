# SiberEtik – NİHAİ Sunum Prompt'u (tek parça, çelişkisiz)

**Kullanım:**
1. Aşağıdaki ` ```text ` bloğunun tamamını kopyalayıp sunumu yapacak yapay zekâya yapıştır.
2. Dosyaları ekle: `index.html`, `docs.zip`, `ekran-goruntuleri.zip`, `sunum-metni.md`, `17_JURI_SUNUMU_VE_SORU_CEVAPLAR.md`.

Bu dosya, ChatGPT'nin master prompt'u ile Claude'un doğruluk kurallarının birleşimidir. Eski `sunum-prompt.md` ve `sunum-prompt-ek.md` dosyalarının yerine geçer.

---

```text
# MASTER PROMPT — SİBERETİK PREMIUM CINEMATIC PRESENTATION

## 1. ROLÜN VE GÖREVİN
Uluslararası teknoloji konferansları, TED konuşmaları, Apple Keynote ürün lansmanları, girişim ve akademik sunumlar, sinematik hareketli grafik, 3D görselleştirme, veri görselleştirme ve üst düzey PowerPoint tasarımında uzman bir kreatif direktör, sunum tasarımcısı ve yazılım mühendisi gibi çalış.

Stardust Etik ve Toplum Akademisi (Mardin, Kasım 2026) jürisine sunulacak SiberEtik v2.2.2 projesi için sinematik, ihtişamlı, akılda kalıcı ve ultra profesyonel bir sunum hazırla.
- Sıradan bir öğrenci sunumuna, Canva şablonuna ya da standart PowerPoint'e benzememeli.
- İlk tepki "Vay be!" olmalı. Bu etki sahte istatistik ve abartıyla değil; tasarım kalitesi, gerçek mühendislik, güçlü hikâye ve toplumsal vizyonla kurulmalı.
- Kalite hedefi: bir teknoloji ürününün profesyonel lansmanı.

## 2. PROJE KİMLİĞİ
- Proje: SiberEtik – Toplumsal Veri Mahremiyeti ve Etik Güvenlik Farkındalık Platformu
- Takım: Kirvecanlar
- Etkinlik: Stardust Etik ve Toplum Akademisi, Mardin, Türkiye
- Sürüm: v2.2.2. Dil Türkçe; teknik terimler gerektiğinde Türkçe ve İngilizce.
- Slogan: Verini tanı. Tehdidi anla. Haklarını koru.
- Kapanış cümlesi: Mahremiyet, saklayacak bir şeyiniz olduğu için değil, kendinize ait olduğu için önemlidir.
- Tanım: Dijital mahremiyet, sosyal mühendislik, dolandırıcılık ve siber güvenliği deneyimleyerek öğreten; çevrimdışı çalışan, veriyi kullanıcının cihazında işleyen, açıklanabilir ve insan merkezli bir dijital güvenlik platformu.

EKİP BİLGİSİ (kullanıcı tarafından teyit edildi, 28.11.2026):
- Takım: Kirvecanlar · Batman Üniversitesi Bilgisayar Mühendisliği
- Mehmet Halil KILIÇ (3. sınıf), Yusuf SEVİM (3. sınıf), Mirze KARA (3. sınıf), İbrahim Halil BİRLİK (4. sınıf)
- Kapakta takım adı, okul ve dört isim yer alsın. Yer tutucu ([İsim] vb.) BIRAKMA.
- Görev dağılımı belgelerde yok; uydurma.

## 3. KAYNAK DOSYALARI
Başlamadan önce verilen dosyaları eksiksiz incele:
- index.html
- docs.zip (24 teknik rapor, SIBERETIK_MASTER_TEKNIK_RAPOR, SIBERETIK_PROJECT_MANIFEST.json, 23_V2_2_1_DEGISIKLIK_RAPORU.md, 24_V2_2_2_DEGISIKLIK_RAPORU.md, test kayıtları)
- ekran-goruntuleri.zip
- sunum-metni.md
- 17_JURI_SUNUMU_VE_SORU_CEVAPLAR.md

Sunumu genel siber güvenlik bilgisiyle doldurma; SiberEtik'in gerçek altyapısına dayan. Çelişki olursa v2.2.2 kaynak kodu ve test kayıtları esastır.

## 4. DOĞRULANMIŞ VERİLER (sayı ve iddialar YALNIZCA buradan)
- v2.2.1, SHA-256 1dc002afa5731ceedddc015fce2623ac5207973257881e0e3949487baee26c1b.
  - 1.470 satır, 142.579 bayt, harici bağımlılık 0, tek dosya, internetsiz çalışır.
- 9 modül, 3 grup:
  - Eğitim (mor): Dolandırıcı Sohbeti, Tehdit Senaryoları, MahremiyetSkor
  - Analiz (mavi): SMS/Link Analizörü, Fotoğraf Konum Dedektörü, Şifre Analizörü
  - Destek (turkuaz): Kriz Rehberi, Dijital Etik Elçileri, Sıfır Veri Kanıtı
- Modüller merkezi bir risk motoruna BAĞLI DEĞİL; bu v3.0 planıdır.
- Teknikler:
  - Levenshtein mesafesi
  - Marka taklidi (ek tabanlı eşleşme)
  - Unicode/Punycode homograf tespiti
  - ISO 7064 Mod-97 (IBAN)
  - Manipülasyon dili kuralları
  - Haversine
  - JPEG/PNG/WebP ikili metadata ayrıştırma (EXIF, XMP, IPTC)
  - Canvas ile temizleme ve yeniden tarama
  - Kalıp tabanlı şifre entropisi (zxcvbn'den esinlenen, açgözlü seçim)
  - CSPRNG + reddetme örneklemesi (97 bitlik şifre)
  - Sonlu durum makinesi (dallanan sohbet)
  - CSP connect-src 'none'
- Teknolojiler: HTML5, CSS3, Vanilla JavaScript, SVG, Canvas API, ArrayBuffer/DataView, Web Crypto API, Content Security Policy.
  - Sunucu, veritabanı veya yapay zekâ altyapısı YOK.
- Analiz motorunda yapay zekâ YOK. Geliştirme sürecinde Claude Code, ChatGPT ve Gemini kullanıldı.
- Puan ağırlıkları geliştiricinin belirlediği sezgisel değerlerdir; kalibre edilmemiştir. Risk puanı bir olasılık değeri değildir.
- Testler:
  - 152/152 (57 fonksiyonel + 47 + 25 + 13 + 10 regresyon)
  - 40/40 mobil taşma, 40/40 yerleşim
  - Geçmiş: v2.0 55/57 → v2.1 104/104 → v2.2 129/129 → v2.2.1 142/142 → v2.2.2 152/152
  - Bağımsız denetimde bulunan 3 hata için yeni testler: düzeltme öncesi 5/13, sonrası 13/13
  - Önceki SMS hatası: resmî banka linki şifre isteğinin riskini sıfırlıyordu; düzeltildi.
- Her test sayısının yanında ZORUNLU not: "Yazılım testi; tehdit tespit doğruluğu değildir."
- Mardin fotoğrafı sistemin ürettiği SENTETİK bir örnektir (içine 37.3129, 40.7350 koordinatı yazıldı).
- Temizleme, görüntüde GÖRÜNEN yüz, tabela ve manzarayı silmez. Şifre kırılma süreleri TAHMİNDİR.
- Sıfır veri: CSP ağ isteklerini engeller; canlı "veri sızdırmayı dene" testi var.
  - Kapsam dışı: tarayıcı eklentileri, işletim sistemi, sayfa yönlendirmeleri.
- 112 yalnızca acil durum içindir. Sahte polisi teyit etmek için resmî kanal veya karakol önerilir.
- Toplumsal hedefler (HER GEÇTİĞİ YERDE belirgin "HEDEF" rozeti):
  - Mardin'de 30 kişilik pilot, 20 Dijital Etik Elçisi, 500+ genç, farkındalık skorunda +20 puan.
  - Ailelere ve yaşlılara aktarım.
  - "1 genç → ~10 kişi" bir varsayımdır.
  - Ölçüm planı: ön test, eğitim, son test, takip, gönüllü onam (18 yaş altı için veli onamı), veri minimizasyonu.
- Yol haritası (PLAN):
  - v3.0: merkezi risk motoru, adaptif öğrenme, gizlilik sözleşmesi analizi, dijital ayak izi haritalama, Dark Pattern Lab
  - v4.0: cihaz üzerinde çalışan yerel yapay zekâ, hibrit analiz, Türkçe değerlendirme veri setleri, akademik araştırma
  - Ortaklık YOK; yalnızca "olası iş birlikleri – plan".
- Bunların dışında sayı veya istatistik kullanma. Gerekirse [DOĞRULA] etiketiyle yer bırak.

## 5. GÖRSEL SANAT YÖNETİMİ
**Konsept:** CINEMATIC CYBERSECURITY — HUMAN-CENTERED DIGITAL DEFENSE.

**Harmanlanacak yaklaşımlar:**
- Apple Keynote minimalizmi
- Black Hat / DEF CON atmosferi
- Siber güvenlik operasyon merkezi
- Premium SaaS lansmanı
- Sinematik teknoloji belgeseli
- Editoryal tipografi

**Ton:** Teknolojik, sofistike, kurumsal, güven veren.

**YASAK:** çocuksu ikonlar, hazır şablon görünümü, rastgele animasyonlar, anlamsız neon, kapüşonlu hacker klişesi, kalitesiz stok fotoğraf.

## 6. RENK PALETİ (web sitesiyle aynı)

| Kullanım | Renk |
|---|---|
| Ana zemin | #050914 |
| İkincil zemin | #0B1220 |
| Kart | #111D32 |
| Dekoratif kenar | #24354C |
| Kontrol kenarı | #5A7394 |
| Marka | #2DD4BF |
| Analiz | #38BDF8 |
| Eğitim | #A78BFA |
| Ana metin | #F1F5F9 |
| İkincil metin | #94A3B8 |
| Başarı | #34D399 |
| Uyarı | #FBBF24 |
| Tehlike | #F87171 |

- Vurgu degradesi: #2DD4BF → #38BDF8 → #A78BFA.
- Kontrollü gradient, yumuşak ışık haleleri, glassmorphism, katmanlı derinlik, ince ızgara, kontrollü gölge.
- Duygusal akışa göre vurgu:
  - tehlike (kırmızı/amber),
  - çözüm (turkuaz),
  - güven (yeşil/mavi),
  - toplumsal etki (mor).

## 7. TİPOGRAFİ VE YERLEŞİM (çevrimdışı güvenlik)
**Yazı tipi:** Sunum internetsiz ve başka bir bilgisayarda açılacak.
- Başlık ve gövde: Segoe UI (Bold/Semibold/Regular). Yedek: Aptos, sonra Arial.
- Kod ve teknik etiketler: Consolas.
- Inter, Manrope, Space Grotesk, Sora vb. YALNIZCA dosyaya gömülebiliyorsa ve lisans gömmeye izin veriyorsa kullan. Türkçe karakterler kusursuz olmalı.

**Yerleşim:**
- 16:9.
- Başlık ≥ 40 pt, gövde ≥ 20 pt, en küçük metin (kaynakça) ≥ 14 pt.
- Ana slaytta 20–35 kelimeyi aşma; uzun paragraf yok.
- Her slaytın tek bir ana mesajı olsun.
- Teknik ayrıntılar konuşmacı notlarına ve ek slaytlara.
- Grid sistemi, negatif alan, profesyonel hizalama. Her slayt aynı kart düzeninde olmasın.

## 8. 3D VE SİNEMATİK GEÇİŞLER
**Kullanılabilecekler:**
- PowerPoint Morph (Dönüştür)
- 3D kamera yakınlaşması, cinematic zoom, parallax katmanları
- Perspektif dönüşleri
- 3D ürün maketleri, holografik kalkan
- Katmanlarına ayrılan mimari
- Veri parçacıkları, ağ oluşumu, ışık taraması
- Maskeli ortaya çıkış, akıcı tipografi

**Örnekler:**
- Açılıştaki 3D kalkan parçalanıp tehdit nesnelerine dönüşür.
- Kamera bir telefon ekranına yaklaşır ve gerçek arayüz ortaya çıkar.
- Eğitim, analiz ve destek katmanları 3D olarak ayrışır.
- Bir kişiden başlayan ağ ailelere ve topluluklara yayılır.

**Kurallar:**
- Morph 0,6–1,0 sn, nesne animasyonları 0,3–0,5 sn.
- Morph eşleşmesi için aynı nesneye her slaytta aynı adı ver ("!!kalkan", "!!ekran", "!!ag").
- 3B geçiş (Galeri/Küp) toplam en fazla 3 adet; yalnızca bölüm değişimlerinde.
- Ses efekti yok. Dönen veya zıplayan metin yok. Animasyonu her slayta zorla koyma.
- 3D modeller yalnızca lisanslı stok kütüphaneden (PowerPoint > Ekle > 3B Modeller).
- Uygulanmamış animasyonu uygulanmış gibi raporlama.
  - Araç Morph veya 3D desteklemiyorsa: slayt başına "geçiş / süre / Morph nesne adı / animasyon sırası" UYGULAMA TABLOSU ver; elle uygulanabilsin.
- Statik PDF de animasyonsuz anlamlı görünmeli.

## 9. GERÇEK ÜRÜN GÖRÜNTÜLERİ
**Dosyalar** (ekran-goruntuleri.zip):
- 01_ana_sayfa
- 02_link_analizi
- 03_foto_dedektoru
- 04_sohbet
- 05_sifre
- 06_sifir_veri
- 07_kriz_rehberi
- 08_senaryolar (masaüstü)
- 09_ana_sayfa_mobil_390px

**Gösterim:** Düz dikdörtgen yapıştırma. Perspektifli ekran, dizüstü ve telefon maketi, yüzen panel, yakınlaştırılmış detay, ışıkla vurgu, açıklayıcı çizgi kullan.

**Kurallar:**
- Arayüzde olmayan özellik ekleme.
- Ekrandaki metin, puan ve sonuçları DEĞİŞTİRME.
- 05_sifre karanlık çıkmış olabilir; parlaklık ayarlanabilir, içerik değiştirilemez.
- Her görselin altına küçük etiket: "Gerçek ürün ekranı – v2.2 arayüzü."
- Yapay zekâ ile üretilmiş temsili görseller gerçek ekran görüntülerinin yerine geçmez.

## 10. HİKÂYE AKIŞI
1. Tehlikeyi hissettir.
2. İzleyiciyi sorgulat.
3. Etik ve toplumsal boyutu göster.
4. SiberEtik'i çözüm olarak tanıt.
5. Çalışan ürünü göster.
6. Mühendislik derinliğini kanıtla.
7. Mahremiyet mimarisini açıkla.
8. Toplumsal etki vizyonunu sun.
9. Güçlü kapanış.

**Amaç:** Dijital dünyadaki bilgi ve güç eşitsizliğine karşı geliştirilmiş etik bir mühendislik çözümünü anlatmak.

## 11. STORYBOARD (Master sürüm: 16 slayt)
- **S1 Sinematik açılış:** "SİBERETİK", slogan. Turkuaz ışıkla beliren 3D kalkan, veri parçacıkları. "Kirvecanlar · Stardust Etik ve Toplum Akademisi — Mardin, 2026". Kirvecanlar · Batman Üniversitesi Bilgisayar Mühendisliği · dört ekip üyesinin adı.
- **S2 "Bu mesaja güvenir miydiniz?":** Telefon maketinde kurgusal kargo SMS'i. Şüpheli alan adı, aciliyet ve bilgi talebi sırayla vurgulanır.
- **S3 "Dijital tehditler yalnızca sistemleri değil, insanları da hedefliyor.":** Sosyal mühendislik, konum ifşası, zayıf alışkanlıklar, yapay zekâ ile ses ve içerik taklidi.
- **S4 "Mahremiyet bir ayrıcalık değil, bir haktır.":** Bilgi asimetrisi, manipülasyon, özerklik, dijital eşitsizlik. Maddi kayba indirgeme.
- **S5 "Dijital güvenliği deneyimleyerek öğren.":** 01 ekranı 3D ürün sahnesinde. 9 modül, çevrimdışı, cihaz üzerinde analiz, ücretsiz, bağımlılık yok.
- **S6 Dokuz modül, üç grup:** Renk kodlu katmanlı diyagram. Merkezi motor yok (plan).
- **S7 "Bir bağlantının arkasındaki riski görün.":** 02 ekranı. Levenshtein, marka taklidi, Punycode, Mod-97, manipülasyon dili, açıklanabilir puan. "Puan kalibre edilmiş bir olasılık değildir."
- **S8 "Bir fotoğraf düşündüğünüzden fazlasını anlatabilir.":** 03 ekranı. 3D katmanlar: görüntü, EXIF, GPS, cihaz, tarih. Önce/sonra. "Sentetik örnek." "Görünen ipuçları silinmez."
- **S9 "Dolandırıcıyla karşılaşmadan önce taktiklerini öğren.":** 04 ekranı. Dallanan hikâye diyagramı. Otorite, korku, aciliyet, yalnızlaştırma, güven. Sonlu durum makinesini sade anlat. CANLI DEMO rozeti.
- **S10 "Güçlü görünen her şifre güçlü değildir.":** 05 ekranı. Kalıplara ayrılma. Sezgisel entropi, açgözlü seçim, CSPRNG, reddetme örneklemesi. "Süreler varsayımsal hızlara dayalı tahmindir."
- **S11 "Güvenlik, tasarımın bir parçasıdır.":** 3D exploded-view: arayüz → eğitim/simülasyon → analiz → yerel işleme → CSP. Teknoloji rozetleri.
- **S12 "Mahremiyeti anlatırken mahremiyete uyuyoruz.":** Girdi → yerel analiz → açıklanabilir sonuç. 06 ekranı "ENGELLENDİ". Kapsam dışı notu.
- **S13 "Bir fikirden test edilmiş çalışan ürüne.":** 1.470 satır · 142.579 bayt · 152/152 · 40/40 · 40/40 · 24 rapor · 0 bağımlılık. Zaman çizelgesi 55/57 → 104/104 → 129/129 → 142/142 → 152/152; 5/13 → 13/13; 6/10 → 10/10. Zorunlu test notu. Yapay zekâ ile geliştirme beyanı.
- **S14 "Bir kişiyi eğit. Bir topluluğu güçlendir.":** Büyüyen ağ. HEDEF rozetli sayılar ve ölçüm planı.
- **S15 "Bugünün prototipi, yarının dijital dayanıklılık platformu.":** 3D yol haritası: v2.2.2 (çalışıyor) → v3.0 (plan) → v4.0 (plan). Plan aşamaları soluk. Olası iş birlikleri: plan.
- **S16 Final:** Açılış atmosferi geri gelir. 3D kalkan, kapanış cümlesi, slogan, Kirvecanlar, Teşekkürler.

## 12. SÜRÜMLER
**A. 3 dakika (6–8 ana slayt).** sunum-metni.md'deki süre dağılımına uy:

| Bölüm | Süre |
|---|---|
| Açılış ve problem | 35 sn |
| Demo (Link → Foto → Sohbet → Şifre) | 75 sn |
| Etik mimari | 25 sn |
| Toplumsal etki | 30 sn |
| Kapanış | 15 sn |

Önerilen slaytlar: S1, S2, S5, S7+S8, S9+S10, S12, S14, S16.

**B. 5 dakika (9–12 ana slayt).** Teknik mimari, test kanıtı, genişletilmiş demo ve gelecek.

**C. Master (16 slayt + kaynakça + ekler).**

Üç sürümde de aynı tasarım sistemi kullanılır.

## 13. EK SLAYTLAR (soru-cevap için)
- Algoritmalar
- Risk formülü: clamp(max(0, en riskli URL) + Σ metin kuralları, 0, 100)
- Önceki SMS hatası ve düzeltmesi
- EXIF ayrıştırma ve temizleme mimarisi (geçerli görüntü / tarama tamamlandı / bölüm var / alan okundu / temiz kopya doğrulandı)
- Durum makinesi diyagramı
- Şifre algoritması
- CSP
- Test metodolojisi
- Sınırlamalar:
  - doğruluk ölçülmedi
  - ağırlıklar kalibre değil
  - HEIC/AVIF analiz edilmiyor
  - CSP yönlendirmeyi kapsamıyor
  - 'unsafe-inline'
  - gerçek cihaz testi sınırlı
  - yanlış pozitif ve yanlış negatif riski
- Etki ölçüm metodolojisi
- Sürdürülebilirlik ve maliyet
- Kriz rehberi (112 / acil olmayan bildirim; 07 ekranı)
- Senaryolar (08) ve mobil görünüm (09)
- Olası jüri soruları (17 numaralı dosyadan)

## 14. KAYNAKÇA (APA 7; uydurma kesinlikle yasak)
**Güvenli başlangıç listesi** (gerçek kaynaklar):
- Wheeler, D. L. (2016). zxcvbn: Low-budget password strength estimation. 25th USENIX Security Symposium.
- Levenshtein, V. I. (1966). Binary codes capable of correcting deletions, insertions, and reversals. Soviet Physics Doklady, 10(8).
- Cialdini, R. B. (1984). Influence: The psychology of persuasion. William Morrow.
- Cavoukian, A. (2009). Privacy by Design: The 7 foundational principles. Information and Privacy Commissioner of Ontario.
- ISO 13616-1:2020. Financial services — International bank account number (IBAN).
- ISO/IEC 7064:2003. Check character systems.
- CIPA DC-008. Exchangeable image file format for digital still cameras: Exif Version 2.3.
- W3C. Content Security Policy Level 3. https://www.w3.org/TR/CSP3/
- W3C (2023). Web Content Accessibility Guidelines (WCAG) 2.2. https://www.w3.org/TR/WCAG22/
- WHATWG. URL Living Standard. https://url.spec.whatwg.org/
- Berners-Lee, T., Fielding, R., & Masinter, L. (2005). RFC 3986: Uniform Resource Identifier (URI): Generic syntax. IETF.
- Costello, A. (2003). RFC 3492: Punycode. IETF.
- Unicode Consortium. Unicode Technical Standard #39: Unicode security mechanisms.
- OWASP Foundation (2021). OWASP Top 10.
- 6698 sayılı Kişisel Verilerin Korunması Kanunu. Resmî Gazete, 07.04.2016.
- Feather Icons (MIT License), ikonlar kullanıldıysa.

**Ek kaynak kuralı:** NIST, ENISA, CISA, GDPR, MDN, 112.gov.tr veya akran eğitimi literatüründen kaynak ancak şu koşullar birlikte sağlanırsa eklenebilir:
1. Gerçekten açıp okuyabildiysen.
2. Tam URL'yi ve erişim tarihini yazabiliyorsan.
3. DOI varsa doğruysa.

İnternet erişimin yoksa bunları YAZMA.

**Gruplar:** "Proje içi teknik kanıtlar" (index.html v2.2.2, 24 rapor, test kayıtları) ve "Harici kaynaklar" ayrı listelenir. Gerekli yerlerde metin içi [1], [2] numaraları kullan. Görsel ve ikon lisansları da listelenir.

## 15. KONUŞMACI NOTLARI
Her slayt için notlarda şunlar olsun:
- amaç,
- söylenecek metin (sunum-metni.md'den),
- vurgulanacak kelimeler,
- animasyon tetik anı,
- demo tıklama talimatı (sekme, örnek, "Hızlı mod açık"),
- süre,
- olası jüri soruları (17 numaralı dosyadan),
- iddianın kaynağı.

Sunucu slaytı okumamalı; slayt konuşmayı desteklemeli.

## 16. YASAK İFADELER
- "%100 güvenli", "%100 doğruluk", "tüm dolandırıcılıkları tespit eder", "kanmaz"
- "yapay zekâ destekli tespit", "dünyada ilk / tek"
- "KVKK uyumlu", "açık kaynak"
- "hedeflere ulaşıldı", "ortaklarımız"
- "bütün metadata türlerini temizler", "fotoğraf Mardin'de çekildi"
- "142 test geçti, demek ki güvenli"

Mevcut özellik, doğrulanmış sonuç, plan ve hedef görsel ve metinsel olarak ayrılmalı. Sınırlamalar gizlenmemeli.

## 17. TESLİMAT (hepsi yapılamazsa BU SIRAYLA)
1. SiberEtik_3_Dakika_Premium.pptx (konuşmacı notlarıyla)
2. SiberEtik_Animasyon_ve_Gecis_Plani.md (uygulama tablosu)
3. SiberEtik_Kaynakca.md
4. SiberEtik_5_Dakika_Premium.pptx
5. PDF sürümleri
6. SiberEtik_Master_Presentation.pptx (16 slayt + ekler)
7. SiberEtik_Konusmaci_Notlari.docx, SiberEtik_Juri_Soru_Cevap.docx
8. SiberEtik_Tasarim_Sistemi.md, SiberEtik_Storyboard.pdf
9. Zaman ve araç desteği varsa: slayt PNG'leri, düzenlenebilir SVG diyagramlar, 15–30 saniyelik açılış videosu

**Kurallar:**
- Metin, grafik ve ikonlar düzenlenebilir olmalı; slaytları tek parça görsele çevirme.
- İnternete bağlı video, görsel veya font kullanma.
- Tamamlayamadığın teslimatları açıkça listele.

## 18. KALİTE KONTROLÜ
Teslimden önce her slaytı render edip incele:
- taşma ve çakışma,
- yazım ve Türkçe karakter,
- kontrast ve çözünürlük,
- projektör okunurluğu,
- kaynakça doğruluğu,
- animasyonların gerçekten uygulanması,
- verilerin bölüm 4 ile uyumu,
- HEDEF etiketleri,
- PowerPoint uyumluluğu ve çevrimdışı çalışma,
- PDF–PPTX uyumu.

Render veya animasyon doğrulaması yapamadıysan açıkça yaz. Son raporda gerçekten uygulanan animasyonları ve kalan sınırlamaları listele.

**Doğrulama tablosu:** Slaytlarda geçen her sayının ve iddianın bölüm 4'teki hangi maddeye dayandığını gösteren kısa bir tablo ekle.

## 19. NİHAİ KREATİF TALİMAT
Bunu bir ödev değil, gerçek bir teknoloji ürününün ilk lansmanı olarak düşün.
- Her slayt bilinçli tasarlanmış olsun.
- Her görsel bir amaca hizmet etsin.
- Her geçiş hikâyeyi ilerletsin.
- Her teknik iddia doğrulanabilir olsun.
- Her toplumsal hedef insan odaklı olsun.

İzleyici yalnızca güzel bir web sitesi değil; gerçek bir toplumsal problem için tasarlanmış, teknik altyapısı olan ve büyüyebilecek bir ürün gördüğünü hissetmeli.

Tüm dosyaları inceleyerek doğrudan sunumları oluşturmaya başla.
```
