# koroglu-site

## Yerel geliştirme

Node.js 26.15.0 ile `npm ci` çalıştırın. Ardından `npm run dev -- --host 127.0.0.1 --port 4321` ile siteyi başlatın.

## GitHub Pages

1. [Pages ayarlarında](https://github.com/tahirtolu/Koroglu-Website/settings/pages) **Build and deployment → Source → GitHub Actions** seçin.
2. `main` dalına gönderilen her değişiklik için [GitHub Pages iş akışı](https://github.com/tahirtolu/Koroglu-Website/actions/workflows/pages.yml) siteyi derler ve `dist` dizinini yayımlar. Aynı ekrandan **Run workflow** ile de başlatabilirsiniz.
3. [Yayındaki siteyi](https://tahirtolu.github.io/Koroglu-Website/) kontrol edin. Taslak uyarıları `src/config/site.ts` içindeki `showPlaceholders` ayarına bağlıdır.

Pages derlemesinde `GITHUB_PAGES=true` ayarı `/Koroglu-Website/` alt dizinini etkinleştirir. Yeni site içi bağlantılarda `src/config/url.ts` dosyasındaki `sitePath('/tedaviler/')` örneğini izleyin.

