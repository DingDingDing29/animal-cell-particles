// 內容資料：胞器名稱、說明、蛋白質運送路徑。畫面上的字都從這裡注入。
// 生物學內容為一般教科書知識，交件前請 Erin 或內容負責人核對 desc。
window.DATA = {
  title: { zh: '動物細胞', en: 'Animal Cell' },
  subtitle: '蛋白質靠「訊號序列」被送往各個胞器',
  organelles: [
    { id: 'membrane',  zh: '細胞膜',     en: 'Cell membrane',      desc: '包住整個細胞的脂質雙層，控制物質進出；分泌囊泡在這裡與膜融合，把蛋白質送出細胞。', paths: ['secretory'] },
    { id: 'nucleus',   zh: '細胞核',     en: 'Nucleus',            desc: '由雙層核膜包住，存放 DNA。核膜上有核孔，帶有核定位訊號的蛋白質經核孔進入。', paths: ['toNucleus'] },
    { id: 'nucleolus', zh: '核仁',       en: 'Nucleolus',          desc: '細胞核內製造核糖體 RNA、組裝核糖體次單元的區域。' },
    { id: 'rer',       zh: '粗糙內質網', en: 'Rough ER',           desc: '表面附著核糖體的膜狀囊。帶有 ER 訊號序列的蛋白質一邊合成一邊進入內質網，之後送往高基氏體。', paths: ['secretory'] },
    { id: 'ser',       zh: '平滑內質網', en: 'Smooth ER',          desc: '沒有核糖體的管狀膜網，負責合成脂質、儲存鈣離子。' },
    { id: 'golgi',     zh: '高基氏體',   en: 'Golgi apparatus',    desc: '一疊扁平膜囊，修飾、分類來自內質網的蛋白質，再分裝成囊泡送往細胞膜或溶體。', paths: ['secretory', 'toLyso'] },
    { id: 'vesicle',   zh: '分泌囊泡',   en: 'Secretory vesicle',  desc: '從高基氏體出芽的小囊，載著蛋白質移到細胞膜，融合後把內容物分泌到細胞外。', paths: ['secretory'] },
    { id: 'lyso',      zh: '溶體',       en: 'Lysosome',           desc: '含消化酵素的小囊，分解老舊胞器與大分子；酵素經高基氏體分類後送達。', paths: ['toLyso'] },
    { id: 'mito',      zh: '粒線體',     en: 'Mitochondrion',      desc: '雙層膜，內膜摺成嵴，進行細胞呼吸、產生 ATP。帶粒線體訊號序列的蛋白質從細胞質直接送入。', paths: ['toMito'] },
    { id: 'perox',     zh: '過氧化體',   en: 'Peroxisome',         desc: '單層膜小囊，分解脂肪酸與過氧化氫；帶過氧化體訊號的蛋白質從細胞質直接送入。', paths: ['toPerox'] },
    { id: 'centro',    zh: '中心體',     en: 'Centrosome',         desc: '由一對互相垂直的中心粒組成，是動物細胞組織微管的中心。' },
    { id: 'ribo',      zh: '核糖體',     en: 'Ribosome',           desc: '合成蛋白質的分子機器。游離在細胞質的核糖體做出的蛋白質，依訊號序列送往細胞核、粒線體或過氧化體。', paths: ['toNucleus', 'toMito', 'toPerox', 'secretory'] }
  ],
  paths: [
    { id: 'toNucleus', zh: '→ 細胞核', en: 'Nuclear import', organelles: ['ribo', 'nucleus'],
      desc: '游離核糖體做出的蛋白質，帶著核定位訊號，經核孔進入細胞核。' },
    { id: 'toMito', zh: '→ 粒線體', en: 'Mitochondrial import', organelles: ['ribo', 'mito'],
      desc: '帶粒線體訊號序列的蛋白質在細胞質合成後，經粒線體外膜與內膜上的轉運蛋白送入。' },
    { id: 'toPerox', zh: '→ 過氧化體', en: 'Peroxisomal import', organelles: ['ribo', 'perox'],
      desc: '帶過氧化體訊號的蛋白質在細胞質合成後，直接送入過氧化體。' },
    { id: 'secretory', zh: '內質網 → 高基氏體 → 分泌', en: 'Secretory pathway', organelles: ['ribo', 'rer', 'golgi', 'vesicle', 'membrane'],
      desc: '帶 ER 訊號序列的蛋白質一邊合成一邊進入粗糙內質網，經高基氏體修飾分類，再由分泌囊泡送到細胞膜、釋出細胞外。' },
    { id: 'toLyso', zh: '高基氏體 → 溶體', en: 'Lysosomal sorting', organelles: ['golgi', 'lyso'],
      desc: '溶體酵素在高基氏體被加上甘露糖-6-磷酸標記，分裝成囊泡送往溶體。' }
  ],
  ui: { hint: '拖曳旋轉 · 滾輪縮放 · 點胞器或標籤看說明 · Esc 回總覽', hintTouch: '單指旋轉 · 兩指縮放 · 點胞器看說明', related: '相關路徑', showPaths: '顯示路徑', hidePaths: '隱藏路徑' },
  legend: { path: '蛋白質運送路徑', pathEn: 'Protein targeting', signal: '訊號序列', signalEn: 'Signal sequence' }
};
