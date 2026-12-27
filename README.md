# WEAVE WORLD 編輯網站（A）

這是 WEAVE WORLD 的編輯網站程式倉庫，公開的只有程式，不存放任何填寫資料。
完整資料存在私人倉庫 `weave-world-data`，公開瀏覽網站是 `weave-world`（B）。

- A 網址：https://yukineko10522-hash.github.io/weave-world-editor/
- B 網址：https://yukineko10522-hash.github.io/weave-world/

## 使用方式

1. 打開 A 網址，進入偏好設定，點目錄裡的「GitHub 同步」（在「資料管理」與「系統資訊」之間）。
2. 貼上 GitHub 細粒度權杖，按「連接並載入」，私人完整資料會載入，之後編輯會自動保存回私人倉庫。
   電腦版右上角頭像左邊、手機版頭像菜單「偏好設定」上面有同步狀態按鈕：
   綠色「已同步」不可按；紅色「點擊同步」可按（本機未保存或私人倉庫有更新）；
   灰色「無網路」不可按，網路恢復後回到綠/紅。
3. 內容全部同步到 B，不用選擇分類，也不用手動發布：在 A 編輯保存後，
   會自動先寫入私人倉庫，再自動更新 B 公開瀏覽網站。
   個人資料、主頁詩句、圖片圖庫、調色工坊依 B 的顯示規則，不會進公開資料。

## 權杖建立方式

到 GitHub 的細粒度權杖頁面（Settings → Developer settings → Personal access tokens → Fine-grained tokens）建立新權杖：

- Repository access：只選 `weave-world-data` 與 `weave-world` 兩個倉庫。
- Permissions：Contents 選 Read and write，其餘不給。

權杖只存在使用裝置的瀏覽器裡，不會寫進程式或資料。換裝置時在新裝置重新貼上即可；
不想用了在偏好設定的「GitHub 同步」區按「清除權杖」，並到 GitHub 撤銷該權杖。

## 更新版本方式

新版 HTML 傳給利斯後，由利斯用 build 腳本重新產生 A/B 的 `index.html` 並替換上傳；
網址不變，私人資料倉庫與公開資料不因換版被覆蓋。

## 離線使用

有網路時打開過一次後，沒網路也能打開網站（離線快取，頁面有網路時抓最新版）。
離線時編輯的資料存在本機，同步按鈕顯示灰色「無網路」；網路恢復後自動同步。

## 已知限制

- 自訂字體檔案存在各裝置瀏覽器的 IndexedDB，不會跨裝置同步；換裝置需重新上傳字體。
- 圖片使用外部網址才會跨裝置顯示；本機圖片不會同步。
