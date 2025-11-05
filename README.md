# HuzurVakit

HuzurVakit, orontes consulting tarafından geliştirilen, React Native kullanılarak oluşturulmuş modern ve kullanıcı dostu bir namaz vakitleri uygulamasıdır.

## Özellikler

* Reklamsız

* Herhangi bir izleyici kullanmaz

* Çevrimdışı konum arayabilir veya GPS kullanabilirsiniz

* Özel Ezan sesi ayarlayabilirsiniz

* Sabah namazı için farklı Ezan sesi seçebilirsiniz

* Beş vakit namazın yanı sıra, Güneş Doğuşu, Gün Batımı, Gece Yarısı ve Gece Namazı (Teheccüd) için ayarları vardır

* Ezan (اذان) hesaplaması için birçok seçenek

* Açık ve Koyu tema

* İhtiyacınız olmayan zamanları gizleyebilirsiniz

* Namaz vaktinden önce veya sonra hatırlatıcılar ayarlayabilirsiniz

* Ana ekran ve bildirim Widget'ları

* Kıble bulucu

* Kaza sayacı

* İngilizce, Farsça, Arapça, Türkçe, Endonezyaca, Fransızca, Urduca, Hintçe, Almanca, Boşnakça, Vietnamca, Bengalce dillerinde yerelleştirilmiştir

## Bu Projeyi Nasıl Çalıştırırsınız

Gereksinimler:

* Node >= 16
* Android SDK
* Yarn

1. Projeyi klonlayın ve bağımlılıkları güncelleyin (submodüller dahil):

```bash
git clone --recurse-submodules [YENİ_DEPO_ADRESİNİZ_BURAYA_GELECEK]
# VEYA eğer depoyu `--recurse-submodules` olmadan klonladıysanız, git submodule'ü güncelleyin:
cd HuzurVakit && git submodule update --init --recursive
```

2. Paketleri yükleyin:

```bash
yarn install
```

3. `lingui.config.js.example` dosyasını `lingui.config.js` olarak yeniden adlandırarak dil ayarlarını hazırlayın.

4. Dilleri derleyin:

```bash
# Sadece bir kez veya çevirileri senkronize ettiğinizde yapmanız gerekir
yarn lingui compile
```

Geliştirme için:

```bash
# 1. packager'ı çalıştırın
yarn start

# 2. hata ayıklama sürümünü oluşturun ve emülatörü başlatın
yarn android
```

Yerel olarak bir sürüm derlemesi oluşturmak için:

```bash
# derlemeyi başlatın
yarn android --variant=release
# VEYA çalıştırın:
cd android && ./gradlew :app:assembleRelease
```

Uygulamayı verileri koruyarak kaldırmak için:

```bash
adb shell cmd package uninstall -k com.orontes.huzurvakit
```

## İletişim

Sorularınız veya geri bildirimleriniz için orontes consulting ile iletişime geçebilirsiniz.