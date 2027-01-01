# 3D Photo Viewer · 3D 相片檢視器

**Live app / 線上使用：https://dixonary-muse.github.io/3d-photo-viewer/**

Pick a photo from your device and view it Facebook-style with depth parallax — drag, tilt your phone, or let it auto-sway. Bilingual Chinese/English interface.

揀一張裝置入面嘅相，以 Facebook 式深度視差觀看——拖動、傾斜手機，或者自動搖擺。中英雙語介面。

## Features / 功能

- **Instant 3D** — an on-device heuristic depth estimate the moment you choose a photo; no waiting, no upload.
- **Enhance with AI depth** — optionally downloads the ~25 MB Depth Anything model (via Transformers.js) and estimates real monocular depth on your device, with progress and cancel. If the background worker is blocked, it automatically retries another way; if both fail, instant depth keeps working.
- **Fill / Fit framing** — Fill covers the frame like Facebook (default); Fit shows the whole photo. The frame adapts to each photo's shape.
- **Controls** — depth strength, focal plane, edge margin, invert depth, depth-map view, hold-to-compare original, reset view, immersive fullscreen, auto-sway, phone tilt.
- **Export** — snapshot PNG and a 4-second sway video (MP4 where supported, otherwise WebM) via the share sheet or download.
- **PWA** — add to your home screen; the app shell then opens offline (the AI model still needs a connection the first time).
- 中文／English toggle and 小／中／大 font size; both choices are remembered and shared with the other Dixonary GitHub mini apps.

- **即時 3D**——揀相即刻有裝置內深度估算，唔使等、唔上載。
- **AI 深度增強**——可選下載約 25 MB 嘅 Depth Anything 模型（經 Transformers.js），喺你部裝置估算真實單目深度，有進度同取消；背景 worker 被擋會自動用另一種方式重試，兩種都失敗就繼續用即時深度。
- **填滿／完整顯示**——填滿好似 Facebook 咁覆蓋成個畫框（預設）；完整顯示就睇晒成張相。畫框會跟相片形狀調整。
- **控制**——3D 強度、焦平面、邊緣留白、反轉深度、深度圖、按住對比原圖、重置視角、全螢幕、自動搖擺、手機傾斜。
- **匯出**——快照 PNG 同 4 秒搖擺影片（支援時 MP4，否則 WebM），經分享表或下載。
- **PWA**——加到主畫面，之後離線都開到（AI 模型首次仍需網絡）。
- 中文／English 切換同小／中／大字體；兩項選擇會記住並同其他 Dixonary GitHub 小工具共用。

## Privacy / 私隱

Your photo is processed entirely on your device and is never uploaded. The only downloads are the optional AI library/model files, fetched from jsDelivr and Hugging Face when you tap "Enhance with AI depth".

你嘅相片全程喺裝置內處理，永不上載。唯一會下載嘅係可選 AI 程式庫／模型檔案，喺你撳「以 AI 深度增強」時由 jsDelivr 同 Hugging Face 取得。

## Limits / 限制

A normal flat photo carries no real depth data a browser can read (iPhone Portrait depth included), so depth is estimated — photos with a clear subject in front of a background look best. Language and font-size choices are remembered and shared with the other Dixonary GitHub mini apps; other settings are kept for the current session only.

普通平面相片冇瀏覽器讀到嘅真實深度資料（包括 iPhone 人像深度），所以深度係估算出嚟——主體同背景分明嘅相效果最好。語言同字體選擇會記住並同其他 Dixonary GitHub 小工具共用，其他設定只保留今次使用期間。

## Branches / 分支

`main` holds the minified files GitHub Pages publishes; `source` holds the readable unminified code. Both are public — minification is for load speed, not secrecy.

`main` 放 GitHub Pages 發布嘅 minified 檔案；`source` 放可讀嘅未壓縮程式碼。兩者都係公開——minify 係為咗載入速度，唔係保密。
