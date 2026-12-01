# پلازا شو / PLAZA SHOW

صفحهٔ تیزر مجموعهٔ خودرویی «پلازا شو»: نقد و بررسی، تست، چالش و ماجرای جاده‌ای. سایت فارسی و راست‌به‌چپ است (`dir="rtl"` `lang="fa"`) و نام انگلیسی PLAZA SHOW فقط عنصر طراحی است.

Plaza Show is a Persian, right-to-left teaser site for an upcoming automotive series: reviews, tests, challenges, and road trips. The English name is a design element. Launch date, marketing copy, and the poster path live in `lib/site.ts`.

## Run locally / اجرای محلی

```bash
npm install
npm run dev
```

## Build and deploy / ساخت و استقرار

`next.config.ts` sets `output: "standalone"`. The public site URL is baked in at build time:

```bash
NEXT_PUBLIC_SITE_URL=http://62.60.203.140 npm run build
```

The standalone server is `.next/standalone/server.js`. Copy `public` and `.next/static` next to it (the `deploy/` scripts do this). On the server, systemd runs that process on `127.0.0.1:3000` and nginx reverse-proxies port 80. See `deploy/README.txt` and `deploy/server-setup.sh`. No password is stored in this repo.

`output` در `next.config.ts` روی `standalone` است. آدرس عمومی با `NEXT_PUBLIC_SITE_URL` هنگام ساخت داخل بیلد می‌رود. سرویس systemd برنامه را روی `127.0.0.1:3000` اجرا می‌کند و nginx پورت ۸۰ را به آن وصل می‌کند. جزئیات در `deploy/` است.

ساخت معمولی برای اجرای محلی:

```bash
npm run build
npm start
```

آزمون اعتبارسنجی فرم:

```bash
npm test
```

## عوض کردن تاریخ رونمایی

در `lib/site.ts` این دو مقدار را با هم عوض کنید:

- `LAUNCH_DATE` — زمان دقیق با منطقهٔ زمانی. برای تهران پسوند `+03:30` را نگه دارید. مثال: `2027-03-20T20:00:00+03:30`
- `LAUNCH_DATE_LABEL` — جمله‌ای که روی صفحه دیده می‌شود. مثال: `۲۹ اسفند ۱۴۰۵، ساعت ۲۰:۰۰ به وقت تهران`

شمارش معکوس از `LAUNCH_DATE` حساب می‌شود. اگر این تاریخ گذشته باشد، به‌جای شمارنده پیام «موعد رسیده» نشان داده می‌شود.

## عوض کردن متن‌ها

همهٔ متن بازاریابی در `lib/site.ts` است: تیتر، درباره، مجری‌ها، قالب قسمت، پخش، تیزر، فرم و پاورقی.

پیام‌های خطای فرم کنار منطق اعتبارسنجی در `lib/notify.ts` (`notifyErrorCopy`) است.

## پوستر، تیزر، دامنه و فرم

- پوستر قهرمان، کارت مجری‌ها، تیزر و تصویر Open Graph همگی `public/poster.jpg` هستند. فایل را با همین نام عوض کنید (نسبت ۱۶:۹). اگر اندازه عوض شد، `POSTER.width` و `POSTER.height` را در `lib/site.ts` به‌روز کنید.
- برای پخش تیزر، `TEASER_EMBED_URL` را در `lib/site.ts` به نشانی embed بگذارید. تا وقتی `null` است، قاب جای خالی می‌ماند.
- برای لینک شبکه‌های اجتماعی، `socialLinks` را در همان فایل عوض کنید. نشانی‌های فعلی نمونه هستند.
- دامنهٔ متادیتا: متغیر محیطی `NEXT_PUBLIC_SITE_URL` (مثلاً `https://plazashow.ir`).
- فرم «خبرم کن» فقط در مرورگر اعتبارسنجی می‌شود و هنوز به سرور وصل نیست. نقطهٔ اتصال در `submitNotifyRequest` داخل `lib/notify.ts` با علامت `TODO` مشخص شده است. نام و شماره در حافظهٔ محلی ذخیره نمی‌شود؛ فقط یک نشانهٔ ثبت‌نام بدون اطلاعات شخصی می‌ماند تا بعد از تازه‌سازی، حالت موفقیت حفظ شود.
