'use strict';

const messages = {
  'zh-TW': {
    title: '香港租約、劏房加租上限與印花稅試算（HK）',
    skipToMain: '跳至試算表',
    appName: '香港租約與劏房加租上限',
    appSub: '第7章第IVA部 10% 上限／負指數減租 · 2個月按金上限 · 第117章印花稅',
    langLabel: '語言',
    offlineSave: '離線單檔',
    offlineTitle: '下載可獨立執行的離線 HTML 單檔',
    about: '說明',
    close: '關閉',
    lawBadge: '香港 Cap. 7 Part IVA（2022–2026：min(差估署租金指數%, 10%) · 負指數須減租 · 2個月按金）· Cap. 117 印花稅',
    msMaxRent: '次期上限 (HK$)',
    msMaxPct: '法定加幅',
    msStamp: '印花稅 (HK$)',
    inputsHeading: '租約、劏房續租與按金參數（HK）',
    resetBtn: '重設',
    presetSduStd: '劏房 $6,000 (+6.5%)',
    presetSduCap: '觸及10%封頂 (+12%)',
    presetSduNeg: '負指數減租 (-3%)',
    presetFlat18k: '住宅 1+1 ($18,000)',
    lblCurrentRent: '現時月租 (HK$)',
    hintCurrentRent: '首期受規管月租或現行月租（1.00–500000.00，不加千分位逗號）。',
    lblRvdPct: '差估署租金指數變動 (%)',
    hintRvdPct: 'RVD 全港私人住宅各類單位租金指數百分率變動（-100.00 至 100.00；高於 10% 封頂於 10%，負數須減租）。',
    lblTenancyType: '租約類別',
    optSdu: '受規管分間單位／劏房（第7章第IVA部：2+2年、10%封頂、按金上限2個月）',
    optGeneral: '一般住宅租約（1+1 生約/死約、第117章印花稅與按金參考）',
    hintTenancyType: '劏房次期續租受第7章第IVA部法定加幅與按金規管，業主須於起租60日內呈交表格 AR2。',
    lblLeaseTerm: '租約年期（第117章印花稅級距）',
    optTerm12: '12 個月（≤1年：總租金 0.25%）',
    optTerm24: '24 個月（1+1 / 劏房2年：年租 0.50%）',
    optTerm36: '36 個月（>1–3年：年租 0.50%）',
    optTerm48: '48 個月（>3年：年租 1.00%）',
    hintLeaseTerm: '依《印花稅條例》附表1第1(2)類：租金基數先向上進位至每 HK$100，稅額不足 HK$1 進位至 HK$1，另加複本 HK$5。',
    lblDepositMonths: '按金月數',
    optDep1: '1 個月按金',
    optDep2: '2 個月按金（標準／劏房法定上限）',
    optDep3: '3 個月按金（劏房超限警示）',
    hintDepositMonths: '第7章第IVA部規定劏房按金不得超過 2 個月租金。',
    lblAdvanceMonths: '上期租金月數',
    optAdv1: '1 個月上期（標準 2+1）',
    optAdv0: '0 個月上期（免預繳）',
    hintAdvanceMonths: '香港租約慣例簽約入伙時繳交「兩按一上」（2個月按金＋1個月上期）。',
    saveToggle: '在本機瀏覽器記住設定',
    clearSaved: '清除已存資料',
    confirmClear: '確認清除？',
    cancelBtn: '取消',
    resultsHeading: '法定續租上限、按金與印花稅結果',
    copyBtn: '複製',
    csvBtn: '匯出 CSV',
    shareBtn: '分享',
    printBtn: 'A4 列印',
    kpiMaxNewRent: '次期法定最高月租',
    kpiMaxPct: '法定容許調整幅度',
    kpiStampDuty: '租約印花稅（總額）',
    kpiUpfront: '入伙按金＋上期現金',
    breakdownHeading: '第7章第IVA部續租與第117章印花稅明細',
    rowCurrentRent: '首期／現行月租',
    rowMaxPct: '法定容許變動率 min(RVD%, 10%)',
    rowMaxNewRent: '次期法定最高月租 (HALF_UP)',
    rowRentDelta: '每月租金增減額',
    rowSduCap: '劏房法定按金上限（2個月現行／次期）',
    rowDeposit: '實收按金',
    rowAdvance: '上期租金',
    rowUpfront: '入伙現金小計（按金＋上期）',
    rowStampBaseRaw: '第117章原始計稅租金基數',
    rowStampBaseRounded: '進位至每 HK$100 計稅基數 (CEIL)',
    rowStampDutyBreakdown: '基本印花稅＋複本 HK$5（總額／各半）',
    rowTotalMoveIn: '入伙總現金（含 50% 印花稅）',
    rowRenewalStamp: '次期2年續約估計印花稅（含複本 HK$5）',
    manualCopyLabel: '剪貼簿受限 — 請選取並複製下方文字：',
    sourcesHeading: '法規依據（2022–2026）與適用範圍',
    caveatText: '本工具僅供本機離線試算參考，不構成正式法律、稅務或專業意見。所有金額皆採整數港仙（1 HK$ = 100 仙）精確計算：劏房次期最高續租月租採 HALF_UP 四捨五入至小數點後兩位；第117章租約印花稅依稅務局規則先將租金基數無條件進位至每 HK$100，再將稅額進位至每 HK$1 並加計複本 HK$5。',
    aboutBody: '香港租約與劏房加租上限試算（hk-tenancy-guard）為 100% 本機離線工具，依香港《業主與租客（綜合）條例》（第7章第IVA部）與《印花稅條例》（第117章）建置，不會上傳任何租金或個人輸入資料。',
    browserUpdates: '線上自動更新',
    updates: '已安裝版本可手動檢查更新',
    checkUpdate: '檢查更新',
    checking: '正在檢查更新…',
    latest: '已是最新版本',
    updated: '已下載新版本，請重新載入',
    updateFailed: '檢查更新失敗',
    fixedVersion: '此為固定離線單檔版本。',
    copied: '已複製試算摘要',
    shared: '已複製乾淨分享網址',
    copyFailed: '無法自動存取剪貼簿，請由下方文字框手動複製。',
    csvDone: '已匯出 CSV 檔案',
    errInvalidInput: '請檢查輸入格式或數值範圍',
    stCapHit: '已觸及第7章第IVA部 10% 法定加租上限：即使差估署指數高於 10%，次期續租仍不得超過 +10%。',
    stMandatoryReduction: '差估署租金指數為負數：依第7章第IVA部，次期續租月租必須至少下調相應百分率。',
    stWithinCap: '符合第7章第IVA部續租加幅規管：次期租金增幅不得高於差估署指數變動率（且不高於 10%）。',
    stGeneral: '一般住宅租約模式：顯示第117章每 HK$100 進位印花稅與按金試算（第7章第IVA部僅規管受規管劏房）。',
    stDepositViolationSuffix: ' ｜ 警告：劏房按金超過法定 2 個月上限！',
    undoNotice: '已更新設定。',
    undoBtn: '復原',
    clearFailedNotice: '無法清除瀏覽器儲存資料，請重試。',
    retryClear: '重試清除',
    corruptNotice: '偵測到已存資料損毀或格式不符，目前使用預設值。',
    recoverDefaults: '處理損毀資料',
    clearCorruptOnly: '僅清除損毀紀錄',
    resetInputsToo: '清除並重設欄位',
    conflictNotice: '偵測到其他分頁已更新本機資料。',
    reloadLatest: '載入最新',
    overwriteSaved: '以目前畫面覆寫'
  },
  en: {
    title: 'HK Tenancy & SDU Rent Cap Guard',
    skipToMain: 'Skip to calculator',
    appName: 'HK Tenancy & SDU Rent Cap',
    appSub: 'Cap. 7 Part IVA 10% Cap / Negative-Index Reduction · 2m Deposit Cap · Cap. 117 Stamp Duty',
    langLabel: 'Language',
    offlineSave: 'Offline version',
    offlineTitle: 'Download standalone offline HTML copy',
    about: 'About',
    close: 'Close',
    lawBadge: 'HK Cap. 7 Part IVA (2022–2026: min(RVD Index %, 10%) · Mandatory Reduction if <0% · 2m Deposit Cap) · Cap. 117 Stamp Duty',
    msMaxRent: 'Max Rent (HK$)',
    msMaxPct: 'Cap %',
    msStamp: 'Stamp (HK$)',
    inputsHeading: 'HK Tenancy, SDU Renewal & Deposit Inputs',
    resetBtn: 'Reset',
    presetSduStd: 'SDU $6k (+6.5%)',
    presetSduCap: '10% Cap (+12%)',
    presetSduNeg: 'Reduction (-3%)',
    presetFlat18k: 'Flat 1+1 ($18k)',
    lblCurrentRent: 'Current Monthly Rent (HK$)',
    hintCurrentRent: 'First-term regulated SDU rent or current monthly rent (1.00–500000.00, ungrouped).',
    lblRvdPct: 'RVD Rental Index Change (%)',
    hintRvdPct: 'RVD territory-wide private domestic rental index % change (-100.00 to 100.00; capped at +10%, mandatory cut if <0%).',
    lblTenancyType: 'Tenancy Type',
    optSdu: 'Regulated Subdivided Unit / SDU (Cap. 7 Part IVA: 2+2 yr, 10% cap, 2m deposit max)',
    optGeneral: 'General Residential Lease (1+1 fixed/break, Cap. 117 stamp duty & deposit)',
    hintTenancyType: 'Part IVA regulates SDU second-term rent & 2-month deposit cap; landlords must file Form AR2 within 60 days.',
    lblLeaseTerm: 'Lease Term (Cap. 117 Stamp Duty Tier)',
    optTerm12: '12 months (<=1 yr: 0.25% of total rent)',
    optTerm24: '24 months (1+1 / SDU 2-yr: 0.50% of yearly rent)',
    optTerm36: '36 months (>1–3 yrs: 0.50% of yearly rent)',
    optTerm48: '48 months (>3 yrs: 1.00% of yearly rent)',
    hintLeaseTerm: 'Under Cap. 117 First Schedule Head 1(2): rent base rounds UP to every HK$100, duty rounds UP to HK$1, plus HK$5 counterpart.',
    lblDepositMonths: 'Security Deposit Months',
    optDep1: '1 month deposit',
    optDep2: '2 months deposit (Std / SDU statutory cap)',
    optDep3: '3 months deposit (Exceeds SDU cap)',
    hintDepositMonths: 'Cap. 7 Part IVA limits SDU security deposits to a maximum of 2 months rent.',
    lblAdvanceMonths: 'Advance Rent Months',
    optAdv1: '1 month advance (Standard 2+1)',
    optAdv0: '0 months advance',
    hintAdvanceMonths: 'Hong Kong residential leases typically require 2 months deposit + 1 month advance rent ("2+1").',
    saveToggle: 'Save in this browser',
    clearSaved: 'Clear saved data',
    confirmClear: 'Confirm clear?',
    cancelBtn: 'Cancel',
    resultsHeading: 'Statutory Rent Cap, Deposit & Stamp Duty Estimate',
    copyBtn: 'Copy',
    csvBtn: 'Export CSV',
    shareBtn: 'Share',
    printBtn: 'Print A4',
    kpiMaxNewRent: 'Max 2nd-Term Monthly Rent',
    kpiMaxPct: 'Max Allowed Change',
    kpiStampDuty: 'Lease Stamp Duty (Total)',
    kpiUpfront: 'Upfront Deposit + Advance',
    breakdownHeading: 'Cap. 7 Part IVA Renewal & Cap. 117 Stamp Duty Breakdown',
    rowCurrentRent: 'Current Monthly Rent',
    rowMaxPct: 'Max Allowed % Change min(RVD%, 10%)',
    rowMaxNewRent: 'Max Permitted 2nd-Term Rent (HALF_UP)',
    rowRentDelta: 'Monthly Rent Change',
    rowSduCap: 'SDU 2-Month Deposit Cap (1st / 2nd Term)',
    rowDeposit: 'Security Deposit',
    rowAdvance: 'Advance Rent',
    rowUpfront: 'Upfront Cash Subtotal (Deposit + Advance)',
    rowStampBaseRaw: 'Cap. 117 Raw Rent Base',
    rowStampBaseRounded: 'Rounded-Up Rent Base (per HK$100 CEIL)',
    rowStampDutyBreakdown: 'Base Duty + HK$5 Counterpart (Total / 50%)',
    rowTotalMoveIn: 'Total Move-In Cash (incl. 50% Stamp Duty)',
    rowRenewalStamp: 'Est. 2-Yr Renewal Stamp Duty (incl. HK$5)',
    manualCopyLabel: 'Clipboard blocked — select and copy the text below:',
    sourcesHeading: 'Legal Basis (2022–2026) & Scope Limits',
    caveatText: 'For local offline estimation reference only — not official legal or tax advice. All HKD values use exact integer cents (1 HKD = 100 cents): Cap. 7 Part IVA renewal rent uses HALF_UP rounding to 2 decimal places; Cap. 117 lease stamp duty rounds the rent base UP to every HK$100 and duty UP to the nearest HK$1 plus HK$5 counterpart.',
    aboutBody: 'HK Tenancy & SDU Rent Cap Guard (hk-tenancy-guard) is a 100% offline Hong Kong tenancy calculator built on Cap. 7 Part IVA (SDU rent control) and Cap. 117 (lease stamp duty). No inputs leave your device.',
    browserUpdates: 'Automatic online updates',
    updates: 'Installed apps can check for updates here',
    checkUpdate: 'Check for updates',
    checking: 'Checking for updates...',
    latest: 'You are on the latest version',
    updated: 'Update installed — please reload',
    updateFailed: 'Update check failed',
    fixedVersion: 'This is a standalone offline copy.',
    copied: 'Summary copied',
    shared: 'Clean app link copied',
    copyFailed: 'Clipboard unavailable — copy manually from the box below.',
    csvDone: 'CSV exported',
    errInvalidInput: 'Please check input format or valid range',
    stCapHit: 'Cap. 7 Part IVA +10% statutory ceiling triggered: renewal rent increase cannot exceed +10% even when RVD index is higher.',
    stMandatoryReduction: 'Negative RVD rental index: under Cap. 7 Part IVA, second-term SDU rent must be reduced by at least this percentage.',
    stWithinCap: 'Within Cap. 7 Part IVA ceiling: renewal increase cannot exceed the RVD index change (max +10%).',
    stGeneral: 'General residential lease mode: showing Cap. 117 HK$100-rounded stamp duty and deposit breakdown (Part IVA applies to regulated SDUs).',
    stDepositViolationSuffix: ' | WARNING: SDU deposit exceeds the 2-month statutory cap!',
    undoNotice: 'Settings updated.',
    undoBtn: 'Undo',
    clearFailedNotice: 'Failed to clear browser storage. Please retry.',
    retryClear: 'Retry clear',
    corruptNotice: 'Saved browser data was unreadable; defaults are active.',
    recoverDefaults: 'Recover storage',
    clearCorruptOnly: 'Clear corrupt data only',
    resetInputsToo: 'Clear & reset inputs',
    conflictNotice: 'Saved data was modified in another tab.',
    reloadLatest: 'Reload latest',
    overwriteSaved: 'Overwrite with current'
  }
};


/* taione-brand-footer */
;(function(){
  var _b = {"en":{"author":"TaiOne sounds like Taiwan. If these little tools make your day a bit easier, I hope they’ll bring Taiwan a little closer to your heart.","moreApps":"More apps by TaiOne ↗","feedback":"Report issue / suggestion / wish"},"zh-TW":{"author":"TaiOne，諧音「臺灣」。希望你喜歡這些小工具，也因此多喜歡臺灣一點。","moreApps":"查看 TaiOne 的其他應用程式 ↗","feedback":"回報問題／建議／敲碗"},"zh-CN":{"author":"TaiOne，谐音“台湾”。希望你喜欢这些小工具，也因此多喜欢台湾一点。","moreApps":"查看 TaiOne 的其他应用 ↗","feedback":"反馈问题／建议／许愿"},"ja":{"author":"TaiOne は「台湾」と響きが似ています。この小さなツールを気に入って、台湾のことも少し好きになってくれたらうれしいです。","moreApps":"TaiOne の他のアプリを見る ↗","feedback":"不具合報告・ご提案・リクエスト"},"ko":{"author":"TaiOne은 대만의 영어 이름인 Taiwan과 발음이 비슷해요. 이 작은 도구들이 마음에 드셨다면 대만도 조금 더 좋아해 주시면 좋겠어요.","moreApps":"TaiOne의 다른 앱 보기 ↗","feedback":"문제 신고 / 제안 / 새 앱 요청"},"es":{"author":"TaiOne suena a Taiwán. Si te gustan estas pequeñas herramientas, espero que también le tomes un poco más de cariño a Taiwán.","moreApps":"Más apps de TaiOne ↗","feedback":"Reportar problema / sugerencia / idea"},"pt":{"author":"TaiOne soa como Taiwan. Se você gostar destas pequenas ferramentas, espero que goste um pouquinho mais de Taiwan também.","moreApps":"Mais apps de TaiOne ↗","feedback":"Relatar problema / sugestão / ideia"},"fr":{"author":"TaiOne se prononce presque comme Taïwan. Si ces petits outils vous plaisent, j’espère qu’ils vous feront aimer Taïwan un peu plus.","moreApps":"Plus d’apps de TaiOne ↗","feedback":"Signaler un bug / suggestion / idée"},"de":{"author":"TaiOne klingt wie Taiwan. Wenn dir diese kleinen Helfer gefallen, hoffe ich, dass dir auch Taiwan ein wenig mehr ans Herz wächst.","moreApps":"Weitere Apps von TaiOne ↗","feedback":"Problem melden / Vorschlag / Wunsch"},"it":{"author":"TaiOne suona come Taiwan. Se questi piccoli strumenti ti piacciono, spero che ti facciano amare un po’ di più anche Taiwan.","moreApps":"Altre app di TaiOne ↗","feedback":"Segnala problema / suggerimento / idea"},"ru":{"author":"TaiOne созвучно слову «Тайвань». Надеюсь, если вам понравятся эти маленькие инструменты, Тайвань тоже станет вам чуточку ближе.","moreApps":"Другие приложения TaiOne ↗","feedback":"Сообщить о проблеме / идея / пожелание"},"tr":{"author":"TaiOne, Tayvan gibi okunuyor. Umarım bu küçük araçları beğenir ve Tayvan’ı da biraz daha seversiniz.","moreApps":"TaiOne’un diğer uygulamaları ↗","feedback":"Sorun bildir / öneri / yeni uygulama isteği"},"ar":{"author":"يُشبه نطق TaiOne اسم تايوان. إذا أعجبتك هذه الأدوات الصغيرة، فأتمنى أن تحبّ تايوان أكثر قليلًا أيضًا.","moreApps":"المزيد من تطبيقات TaiOne ↗","feedback":"الإبلاغ عن مشكلة / اقتراح / أمنية"},"hi":{"author":"TaiOne सुनने में ताइवान जैसा लगता है। उम्मीद है कि अगर आपको ये छोटे-छोटे टूल पसंद आएँ, तो ताइवान भी थोड़ा और प्यारा लगेगा।","moreApps":"TaiOne के अन्य ऐप ↗","feedback":"समस्या रिपोर्ट / सुझाव / नए ऐप का अनुरोध"},"bn":{"author":"TaiOne নামটি শুনতে তাইওয়ানের মতো। আশা করি এই ছোট ছোট টুলগুলো আপনার ভালো লাগলে তাইওয়ানকেও আরেকটু বেশি ভালো লাগবে।","moreApps":"TaiOne-এর অন্যান্য অ্যাপ ↗","feedback":"সমস্যা জানান / পরামর্শ / নতুন অ্যাপের অনুরোধ"},"id":{"author":"TaiOne terdengar seperti Taiwan. Jika Anda menyukai alat-alat kecil ini, semoga Anda juga makin menyukai Taiwan.","moreApps":"Aplikasi TaiOne lainnya ↗","feedback":"Laporkan masalah / saran / ide aplikasi"},"vi":{"author":"TaiOne nghe gần giống Taiwan, tên tiếng Anh của Đài Loan. Nếu bạn thích những công cụ nhỏ này, hy vọng bạn cũng sẽ yêu Đài Loan thêm một chút.","moreApps":"Ứng dụng khác của TaiOne ↗","feedback":"Báo lỗi / góp ý / đề xuất ứng dụng"},"th":{"author":"TaiOne ออกเสียงคล้ายกับคำว่าไต้หวัน ถ้าคุณชอบเครื่องมือเล็ก ๆ เหล่านี้ ก็หวังว่าคุณจะชอบไต้หวันมากขึ้นอีกนิดด้วย","moreApps":"แอปอื่น ๆ ของ TaiOne ↗","feedback":"แจ้งปัญหา / ข้อเสนอแนะ / ขอแอปใหม่"}};
  if (typeof messages === 'object' && messages) {
    for (var _k in messages) {
      if (!Object.prototype.hasOwnProperty.call(messages, _k)) continue;
      var _src = _b[_k] || _b[_k.split('-')[0]] || _b.en;
      var _o = messages[_k];
      if (!_o || typeof _o !== 'object') continue;
      var _add = {};
      if (!_o.author) _add.author = _src.author;
      if (!_o.moreApps) _add.moreApps = _src.moreApps;
      if (!_o.feedback) _add.feedback = _src.feedback;
      if (Object.keys(_add).length) {
        if (Object.isExtensible(_o)) Object.assign(_o, _add);
        else if (Object.isExtensible(messages)) messages[_k] = Object.freeze(Object.assign({}, _o, _add));
      }
    }
  }
})();


/* taione-share-result-i18n */
;(function(){
  var _sr = {"en":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-AU":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-CA":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-GB":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-NZ":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-SG":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-US":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"zh-TW":{"shareResult":"分享結果","shareCopied":"已複製試算結果與連結"},"zh-HK":{"shareResult":"分享結果","shareCopied":"已複製試算結果與連結"},"zh-CN":{"shareResult":"分享结果","shareCopied":"已复制试算结果与链接"},"ja":{"shareResult":"結果を共有","shareCopied":"試算結果とリンクをコピーしました"},"ko":{"shareResult":"결과 공유","shareCopied":"계산 결과와 링크를 복사했습니다"},"de":{"shareResult":"Ergebnis teilen","shareCopied":"Ergebnis & Link kopiert"},"de-AT":{"shareResult":"Ergebnis teilen","shareCopied":"Ergebnis & Link kopiert"},"de-CH":{"shareResult":"Ergebnis teilen","shareCopied":"Ergebnis & Link kopiert"},"fr":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"fr-BE":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"fr-CA":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"fr-CH":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"es":{"shareResult":"Compartir resultado","shareCopied":"Resultado y enlace copiados"},"es-MX":{"shareResult":"Compartir resultado","shareCopied":"Resultado y enlace copiados"},"pt":{"shareResult":"Partilhar resultado","shareCopied":"Resultado e link copiados"},"pt-BR":{"shareResult":"Compartilhar resultado","shareCopied":"Resultado e link copiados"},"it":{"shareResult":"Condividi risultato","shareCopied":"Risultato e link copiati"},"nl":{"shareResult":"Resultaat delen","shareCopied":"Resultaat en link gekopieerd"},"nl-BE":{"shareResult":"Resultaat delen","shareCopied":"Resultaat en link gekopieerd"},"sv":{"shareResult":"Dela resultat","shareCopied":"Resultat och länk kopierade"},"da":{"shareResult":"Del resultat","shareCopied":"Resultat og link kopieret"},"nb":{"shareResult":"Del resultat","shareCopied":"Resultat og lenke kopiert"},"no":{"shareResult":"Del resultat","shareCopied":"Resultat og lenke kopiert"},"pl":{"shareResult":"Udostępnij wynik","shareCopied":"Skopiowano wynik i link"},"ar":{"shareResult":"مشاركة النتيجة","shareCopied":"تم نسخ النتيجة والرابط"},"hi":{"shareResult":"परिणाम साझा करें","shareCopied":"परिणाम और लिंक कॉपी किए गए"},"id":{"shareResult":"Bagikan Hasil","shareCopied":"Hasil & tautan disalin"},"ms":{"shareResult":"Kongsi Hasil","shareCopied":"Hasil & pautan disalin"},"th":{"shareResult":"แชร์ผลลัพธ์","shareCopied":"คัดลอกผลลัพธ์และลิงก์แล้ว"},"vi":{"shareResult":"Chia sẻ kết quả","shareCopied":"Đã sao chép kết quả và liên kết"},"fil":{"shareResult":"Ibahagi ang Resulta","shareCopied":"Nakopya ang resulta at link"},"tl":{"shareResult":"Ibahagi ang Resulta","shareCopied":"Nakopya ang resulta at link"},"ru":{"shareResult":"Поделиться","shareCopied":"Результат и ссылка скопированы"},"tr":{"shareResult":"Sonucu Paylaş","shareCopied":"Sonuç ve bağlantı kopyalandı"},"bn":{"shareResult":"ফলাফল শেয়ার করুন","shareCopied":"ফলাফল ও লিঙ্ক কপি হয়েছে"}};
  if (typeof messages === 'object' && messages) {
    for (var _k in messages) {
      if (!Object.prototype.hasOwnProperty.call(messages, _k)) continue;
      var _src = _sr[_k] || _sr[_k.split('-')[0]] || _sr.en;
      var _o = messages[_k];
      if (!_o || typeof _o !== 'object') continue;
      var _add = {};
      if (!_o.shareResult) _add.shareResult = _src.shareResult;
      if (!_o.shareCopied) _add.shareCopied = _src.shareCopied;
      if (Object.keys(_add).length) {
        if (Object.isExtensible(_o)) Object.assign(_o, _add);
        else if (Object.isExtensible(messages)) messages[_k] = Object.freeze(Object.assign({}, _o, _add));
      }
    }
  }
})();

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { messages };
}
