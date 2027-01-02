/* ekranlar uchun umumiy qismlar: soʻralganda bir marta bajariladi */
(function () {
var F = {};
var M = {};
window.__qoU = function (h) { if (!M[h]) M[h] = F[h](); return M[h]; };
F["b0bb713a94"] = function () {
/*qo-db:begin v2 — umumiy maʼlumot: mahsulotlar, filiallar, rasmlar, hodisalar. Kanvasda localStorage, kompyuter ilovasida diskda.*/
const QDB = (function () {
  const W = typeof window !== 'undefined' ? window : {};
  const KEY = 'qo-db-v1', IMG = 'qo-img-v1-', PICK = 'qo-card-v1';
  const SEED = {"pr": [["P001", "VVG 3×6 mm² kabel", 0, "m", 38000, 200, 270, 34, 4, 400, 400, 75, 65, 20, 20, 18, 14, 0], ["P002", "VVG 3×2,5 mm² kabel", 0, "m", 19500, 325, 175, 0, 0, 550, 450, 80, 65, 22, 18, 18, 14.68, 0], ["P003", "VVG 3×1,5 mm² kabel", 0, "m", 12500, 275, 500, 0, 0, 550, 800, 80, 55, 22, 15, 18, 12.37, 0], ["P004", "VVG 2×2,5 mm² kabel", 0, "m", 13500, 150, 250, 0, 0, 400, 400, 50, 40, 14, 10, 12, 8.53, 0], ["P005", "VVG 2×1,5 mm² kabel", 0, "m", 9000, 425, 325, 0, 0, 700, 550, 50, 40, 14, 11, 12, 9.18, 0], ["P006", "VVG 3×4 mm² kabel", 0, "m", 27000, 75, 75, 0, 0, 250, 150, 30, 20, 8, 5, 7, 4.23, 0], ["P007", "PVS 3×2,5 sim", 0, "m", 17500, 425, 250, 0, 0, 700, 400, 50, 45, 14, 12, 12, 9.93, 0], ["P008", "PVS 3×1,5 sim", 0, "m", 11500, 475, 125, 0, 0, 800, 450, 80, 60, 22, 16, 18, 13.59, 0], ["P009", "PVS 2×1,5 sim", 0, "m", 8000, 225, 100, 0, 0, 400, 300, 50, 40, 14, 10, 12, 8.73, 0], ["P010", "PVS 2×0,75 sim", 0, "m", 4500, 175, 250, 0, 0, 300, 400, 30, 30, 8, 8, 7, 6.37, 0], ["P011", "ShVVP 2×0,75 sim", 0, "m", 3800, 50, 36, 0, 0, 250, 150, 30, 20, 8, 5, 7, 4.5, 0], ["P012", "PV-1 2,5 mm² sim", 0, "m", 5000, 475, 100, 0, 0, 800, 250, 50, 35, 14, 9, 12, 7.22, 0], ["P013", "Antenna kabeli RG-6", 0, "m", 3500, 45, 75, 0, 0, 100, 150, 15, 10, 4, 2, 3, 1.87, 0], ["P014", "Internet kabeli UTP 5e", 0, "m", 3000, 75, 200, 0, 0, 250, 350, 30, 20, 8, 5, 7, 4.43, 0], ["P015", "Tashqi rozetka 16A IP44", 1, "dona", 35000, 14, 7, 0, 0, 30, 30, 10, 10, 4, 4, 2, 1, 0], ["P016", "Taqsimlash qutisi 80×80 mm", 1, "dona", 11500, 16, 12, 0, 0, 60, 40, 20, 15, 6, 6, 4, 3, 0], ["P017", "Klemma WAGO 3 simli", 1, "dona", 7600, 400, 250, 0, 0, 600, 400, 100, 80, 40, 40, 20, 12, 0], ["P018", "Ichki rozetka, 1 oʻrinli", 1, "dona", 18000, 450, 155, 0, 0, 720, 320, 65, 45, 18, 13, 15, 10.45, 0], ["P019", "Ichki rozetka, 2 oʻrinli", 1, "dona", 32000, 32, 61, 0, 0, 120, 101, 20, 15, 5, 4, 4, 3.39, 0], ["P020", "Viklyuchatel, 1 klavishli", 1, "dona", 16000, 675, 125, 0, 0, 1080, 320, 65, 45, 18, 13, 15, 10.55, 0], ["P021", "Viklyuchatel, 2 klavishli", 1, "dona", 22000, 140, 40, 0, 0, 230, 90, 20, 15, 5, 3, 4, 2.82, 0], ["P022", "Uzaytirgich 3 m, 4 rozetka", 1, "dona", 65000, 30, 56, 0, 0, 60, 89, 10, 10, 2, 2, 2, 1.39, 0], ["P023", "Vilka 16A", 1, "dona", 9000, 180, 60, 0, 0, 290, 100, 20, 15, 5, 3, 4, 2.73, 0], ["P024", "Podrozetnik Ø68", 1, "dona", 1500, 600, 355, 0, 0, 960, 570, 65, 45, 18, 12, 15, 10.2, 0], ["P025", "Gofra truba 20 mm", 1, "m", 1500, 550, 450, 0, 0, 900, 750, 80, 50, 22, 14, 18, 11.4, 0], ["P026", "Kabel kanal 25×16, 2 m", 1, "dona", 6500, 240, 85, 0, 0, 390, 170, 35, 25, 10, 7, 8, 5.68, 0], ["P027", "Izolenta PVX 19 mm", 1, "dona", 5000, 270, 235, 0, 0, 450, 400, 65, 60, 18, 16, 15, 13.17, 0], ["P028", "Klemma WAGO 2 simli", 1, "dona", 5500, 95, 60, 0, 0, 240, 150, 35, 25, 10, 6, 8, 4.85, 0], ["P029", "Klemma WAGO 5 simli", 1, "dona", 11000, 70, 35, 0, 0, 120, 100, 20, 15, 5, 4, 4, 3.04, 0], ["P030", "Kabel styajka 200 mm, 100 dona", 1, "paket", 18000, 80, 38, 0, 0, 128, 60, 10, 10, 2, 2, 2, 1.73, 0], ["P031", "Avtomat 1P 16A", 2, "dona", 38000, 270, 125, 0, 0, 432, 200, 25, 20, 7, 5, 6, 4.15, 0], ["P032", "Avtomat 1P 25A", 2, "dona", 40000, 180, 61, 0, 0, 288, 101, 20, 15, 5, 4, 4, 3.38, 0], ["P033", "Avtomat 2P 32A", 2, "dona", 95000, 16, 22, 0, 0, 60, 55, 10, 10, 2, 2, 2, 1.85, 0], ["P034", "Avtomat 3P 40A", 2, "dona", 160000, 7, 0, 0, 0, 11, 19, 2, 2, 1, 1, 0.3, 0.26, 0], ["P035", "UZO 2P 40A 30 mA", 2, "dona", 220000, 3, 3, 0, 0, 9, 8, 2, 2, 1, 1, 0.3, 0.28, 0], ["P036", "Difavtomat 1P+N 16A", 2, "dona", 210000, 12, 2, 0, 0, 19, 6, 2, 2, 1, 1, 0.3, 0.2, 0], ["P037", "Shchit 12 modulli, ichki", 2, "dona", 180000, 5, 3, 0, 0, 9, 7, 2, 2, 1, 1, 0.3, 0.26, 0], ["P038", "Shchit 6 modulli, tashqi", 2, "dona", 75000, 44, 42, 0, 0, 70, 67, 10, 10, 2, 2, 2, 1.63, 0], ["P039", "Elektr hisoblagich, 1 fazali", 2, "dona", 320000, 6, 2, 0, 0, 9, 4, 1, 1, 1, 1, 0, 0, 71], ["P040", "Kuchlanish relesi 40A", 2, "dona", 260000, 8, 3, 0, 0, 12, 5, 2, 2, 1, 1, 0.3, 0.19, 0], ["P041", "LED lampa E27 12W", 3, "dona", 12000, 32, 90, 0, 0, 200, 200, 40, 35, 15, 15, 8, 6, 0], ["P042", "LED lampa E27 9W", 3, "dona", 9500, 150, 140, 0, 0, 450, 430, 65, 60, 18, 17, 15, 14.12, 0], ["P043", "LED lampa E27 15W", 3, "dona", 14500, 175, 155, 0, 0, 280, 250, 35, 35, 10, 9, 8, 7.15, 0], ["P044", "LED lampa E27 20W", 3, "dona", 19000, 40, 50, 0, 0, 120, 90, 20, 15, 5, 3, 4, 2.74, 0], ["P045", "LED lampa E14 7W, sham", 3, "dona", 11000, 160, 25, 0, 0, 260, 80, 20, 15, 5, 3, 4, 2.6, 0], ["P046", "LED panel 60×60, 40W", 3, "dona", 165000, 3, 5, 0, 0, 9, 8, 2, 2, 1, 1, 0.3, 0.27, 0], ["P047", "LED panel dumaloq 18W", 3, "dona", 48000, 52, 11, 0, 0, 83, 41, 10, 10, 2, 2, 2, 1.38, 0], ["P048", "LED projektor 50W", 3, "dona", 120000, 7, 4, 0, 0, 18, 14, 3, 3, 1, 1, 0.6, 0.48, 0], ["P049", "LED projektor 100W", 3, "dona", 220000, 14, 2, 0, 0, 22, 5, 2, 2, 1, 1, 0.3, 0.18, 0], ["P050", "LED lenta 5 m", 3, "dona", 85000, 8, 9, 0, 0, 30, 18, 5, 3, 1, 1, 1, 0.62, 0], ["P051", "Patron E27", 3, "dona", 6000, 210, 90, 0, 0, 340, 220, 35, 35, 10, 9, 8, 7.36, 0], ["P052", "Chiroq IP65, choʻzinchoq", 3, "dona", 95000, 35, 11, 0, 0, 56, 18, 5, 3, 1, 1, 1, 0.6, 0], ["P053", "LED trubka T8 18W", 3, "dona", 28000, 60, 15, 0, 0, 100, 50, 10, 10, 2, 2, 2, 1.65, 0], ["P054", "Datchikli chiroq", 3, "dona", 45000, 35, 8, 0, 0, 56, 25, 5, 5, 1, 1, 1, 0.85, 0], ["P055", "PPR truba Ø20 PN20", 4, "m", 10000, 320, 180, 0, 0, 400, 300, 115, 95, 30, 30, 12, 9, 0], ["P056", "PPR truba Ø25 PN20", 4, "m", 14500, 150, 350, 0, 0, 400, 600, 100, 65, 14, 9, 12, 7.52, 0], ["P057", "PPR truba Ø32 PN20", 4, "m", 22000, 175, 75, 0, 0, 300, 150, 60, 40, 8, 6, 7, 4.63, 0], ["P058", "PPR mufta Ø20", 4, "dona", 1500, 150, 220, 0, 0, 450, 360, 125, 85, 18, 12, 15, 9.99, 0], ["P059", "PPR burchak 90° Ø20", 4, "dona", 2000, 150, 155, 0, 0, 450, 390, 125, 105, 18, 15, 15, 12.82, 0], ["P060", "PPR troynik Ø20", 4, "dona", 2500, 390, 240, 0, 0, 630, 410, 125, 110, 18, 16, 15, 13.39, 0], ["P061", "PPR amerikanka Ø20", 4, "dona", 28000, 20, 25, 0, 0, 60, 40, 20, 15, 2, 2, 2, 1.3, 0], ["P062", "PPR sharli kran Ø20", 4, "dona", 45000, 120, 107, 0, 0, 192, 171, 35, 30, 5, 4, 4, 3.06, 0], ["P063", "PPR rezbali burchak Ø20×1/2", 4, "dona", 12000, 240, 195, 0, 0, 390, 320, 70, 40, 10, 6, 8, 4.84, 0], ["P064", "PPR mufta Ø25", 4, "dona", 2200, 240, 105, 0, 0, 390, 170, 70, 40, 10, 6, 8, 4.82, 0], ["P065", "PPR burchak 90° Ø25", 4, "dona", 3000, 175, 245, 0, 0, 280, 400, 70, 55, 10, 7, 8, 6.18, 0], ["P066", "PPR troynik Ø25", 4, "dona", 3800, 40, 100, 0, 0, 120, 160, 35, 30, 5, 4, 4, 3.38, 0], ["P067", "PPR sharli kran Ø25", 4, "dona", 62000, 20, 46, 0, 0, 60, 73, 20, 15, 2, 2, 2, 1.76, 0], ["P068", "PPR zaglushka Ø20", 4, "dona", 1200, 70, 70, 0, 0, 120, 120, 35, 30, 5, 4, 4, 3.16, 0], ["P069", "PPR aylanma (obvod) Ø20", 4, "dona", 6500, 160, 165, 0, 0, 260, 270, 35, 30, 5, 4, 4, 3.65, 0], ["P070", "PPR qisqich Ø20", 4, "dona", 800, 95, 140, 0, 0, 240, 230, 70, 50, 10, 7, 8, 5.47, 0], ["P071", "Smesitel rakovina uchun", 5, "dona", 200000, 9, 6, 0, 0, 12, 8, 2, 2, 1, 1, 0, 0, 64], ["P072", "Smesitel oshxona uchun", 5, "dona", 320000, 3, 2, 0, 0, 9, 5, 5, 3, 1, 1, 0.3, 0.18, 0], ["P073", "Smesitel vanna uchun, dush bilan", 5, "dona", 450000, 2, 2, 0, 0, 4, 4, 1, 1, 1, 1, 0, 0, 96], ["P074", "Sharli kran 1/2\"", 5, "dona", 38000, 32, 27, 0, 0, 120, 80, 35, 25, 5, 3, 4, 2.68, 0], ["P075", "Sharli kran 3/4\"", 5, "dona", 55000, 30, 76, 0, 0, 60, 121, 20, 20, 2, 2, 2, 1.89, 0], ["P076", "Egiluvchan shlang 60 sm", 5, "dona", 25000, 160, 125, 0, 0, 260, 200, 35, 30, 5, 4, 4, 3.18, 0], ["P077", "Sifon rakovina uchun", 5, "dona", 45000, 70, 54, 0, 0, 112, 86, 20, 15, 2, 2, 2, 1.54, 0], ["P078", "Sifon vanna uchun", 5, "dona", 85000, 35, 17, 0, 0, 56, 28, 10, 10, 1, 1, 1, 0.95, 0], ["P079", "Dush shlangi 1,5 m", 5, "dona", 40000, 80, 16, 0, 0, 128, 40, 20, 15, 2, 2, 2, 1.34, 0], ["P080", "Unitaz bachok armaturasi", 5, "dona", 120000, 3, 4, 0, 0, 9, 6, 5, 3, 1, 1, 0.3, 0.18, 0], ["P081", "FUM lenta", 5, "dona", 4000, 450, 300, 0, 0, 720, 480, 125, 115, 18, 16, 15, 13.57, 0], ["P082", "Zigʻir tola (paket)", 5, "dona", 8000, 70, 105, 0, 0, 120, 170, 35, 30, 5, 4, 4, 3.47, 0], ["P083", "Kanalizatsiya trubasi Ø50, 1 m", 6, "dona", 18000, 240, 120, 0, 0, 390, 200, 70, 55, 10, 8, 8, 6.61, 0], ["P084", "Kanalizatsiya trubasi Ø110, 2 m", 6, "dona", 85000, 80, 50, 0, 0, 128, 80, 20, 15, 2, 2, 2, 1.25, 0], ["P085", "Kanalizatsiya trubasi Ø50, 2 m", 6, "dona", 32000, 52, 32, 0, 0, 83, 51, 20, 10, 2, 1, 2, 1.23, 0], ["P086", "Burchak Ø50, 45°", 6, "dona", 6000, 240, 290, 0, 0, 390, 470, 70, 55, 10, 8, 8, 6.39, 0], ["P087", "Burchak Ø110, 90°", 6, "dona", 22000, 45, 30, 0, 0, 80, 60, 20, 15, 2, 2, 2, 1.74, 0], ["P088", "Troynik Ø50", 6, "dona", 9000, 60, 95, 0, 0, 120, 160, 35, 30, 5, 4, 4, 3.15, 0], ["P089", "Troynik Ø110", 6, "dona", 30000, 10, 8, 0, 0, 30, 22, 10, 10, 1, 1, 1, 0.76, 0], ["P090", "Reviziya Ø110", 6, "dona", 35000, 15, 14, 0, 0, 30, 23, 10, 10, 1, 1, 1, 0.79, 0], ["P091", "Unitaz gofrasi", 6, "dona", 38000, 36, 43, 0, 0, 60, 68, 20, 10, 2, 1, 2, 1.22, 0], ["P092", "Dush trapi", 6, "dona", 95000, 12, 20, 0, 0, 30, 32, 10, 10, 1, 1, 1, 0.78, 0], ["P093", "Samorez 3.5×35 qora", 7, "kg", 30000, 16, 3, 0, 0, 40, 40, 15, 10, 4, 4, 2, 1, 0], ["P094", "Samorez 3.5×25 qora", 7, "kg", 30000, 25, 20, 0, 0, 80, 60, 20, 15, 3, 2, 2.5, 1.75, 0], ["P095", "Samorez 3.5×51 qora", 7, "kg", 30000, 60, 45, 0, 0, 100, 80, 10, 10, 2, 2, 1.5, 1.27, 0], ["P096", "Tom samorezi 4.8×35", 7, "kg", 42000, 50, 25, 0, 0, 80, 40, 10, 10, 2, 1, 1.5, 1.22, 0], ["P097", "Metall samorez 4.2×13 (klop)", 7, "kg", 36000, 15, 7, 0, 0, 50, 30, 10, 10, 2, 1, 1.5, 0.93, 0], ["P098", "Dyubel 6×40, 100 dona", 7, "paket", 12000, 108, 71, 0, 0, 180, 141, 40, 30, 7, 6, 6, 4.72, 0], ["P099", "Dyubel 8×50, 100 dona", 7, "paket", 18000, 140, 39, 0, 0, 224, 98, 25, 25, 5, 4, 4, 3.27, 0], ["P100", "Dyubel-mix 6×40, 100 dona", 7, "paket", 25000, 210, 80, 0, 0, 336, 133, 40, 30, 7, 5, 6, 4.44, 0], ["P101", "Dyubel-mix 8×60, 100 dona", 7, "paket", 38000, 40, 37, 0, 0, 120, 92, 25, 20, 5, 4, 4, 3.07, 0], ["P102", "Mix 50 mm", 7, "kg", 18000, 50, 50, 0, 0, 80, 80, 10, 10, 2, 2, 1.5, 1.31, 0], ["P103", "Mix 100 mm", 7, "kg", 17000, 50, 9, 0, 0, 80, 30, 10, 10, 2, 1, 1.5, 0.91, 0], ["P104", "Anker bolt M10×100", 7, "dona", 6500, 160, 90, 0, 0, 260, 150, 25, 25, 5, 4, 4, 3.47, 0], ["P105", "Bolt M10×50 gayka bilan", 7, "dona", 2500, 40, 75, 0, 0, 120, 120, 25, 25, 5, 4, 4, 3.4, 0], ["P106", "Shpilka M10, 1 m", 7, "dona", 12000, 50, 15, 0, 0, 80, 60, 15, 15, 2, 2, 2, 1.86, 0], ["P107", "Kimyoviy anker 300 ml", 7, "dona", 95000, 7, 2, 0, 0, 12, 7, 3, 3, 1, 1, 0.4, 0.26, 0], ["P108", "Perforirlangan burchak 40×40", 7, "dona", 3500, 105, 30, 0, 0, 170, 80, 25, 20, 5, 3, 4, 2.49, 0], ["P109", "Bolgʻa 500 g", 8, "dona", 55000, 35, 18, 0, 0, 56, 28, 10, 5, 1, 1, 1, 0.7, 0], ["P110", "Ruletka 5 m", 8, "dona", 35000, 104, 98, 0, 0, 166, 156, 25, 25, 5, 4, 4, 3.25, 0], ["P111", "Ruletka 7,5 m", 8, "dona", 48000, 70, 40, 0, 0, 112, 64, 15, 15, 2, 2, 2, 1.84, 0], ["P112", "Daraja (uroven) 60 sm", 8, "dona", 65000, 8, 30, 0, 0, 30, 48, 10, 10, 1, 1, 1, 0.87, 0], ["P113", "Otvertka toʻplami, 6 dona", 8, "dona", 75000, 12, 36, 0, 0, 30, 57, 10, 10, 1, 1, 1, 0.81, 0], ["P114", "Passatij 200 mm", 8, "dona", 55000, 36, 66, 0, 0, 60, 105, 15, 15, 2, 2, 2, 1.65, 0], ["P115", "Kusachka 160 mm", 8, "dona", 45000, 45, 16, 0, 0, 72, 25, 10, 5, 1, 1, 1, 0.71, 0], ["P116", "Qurilish pichogʻi", 8, "dona", 15000, 95, 90, 0, 0, 240, 230, 50, 50, 10, 9, 8, 7.5, 0], ["P117", "Shpatel 100 mm", 8, "dona", 18000, 30, 25, 0, 0, 120, 100, 25, 20, 5, 4, 4, 3.1, 0], ["P118", "Shpatel 350 mm", 8, "dona", 35000, 20, 22, 0, 0, 60, 55, 15, 15, 2, 2, 2, 1.86, 0], ["P119", "Kelma (mastarka)", 8, "dona", 28000, 35, 40, 0, 0, 60, 70, 15, 10, 2, 1, 2, 1.21, 0], ["P120", "Kalit toʻplami 8–19", 8, "dona", 120000, 3, 2, 0, 0, 4, 4, 1, 1, 1, 1, 0, 0, 58], ["P121", "Indikator otvertka", 8, "dona", 12000, 120, 90, 0, 0, 240, 190, 50, 40, 10, 7, 8, 6.1, 0], ["P122", "Gaz kaliti №2", 8, "dona", 65000, 40, 10, 0, 0, 64, 20, 10, 5, 1, 1, 1, 0.67, 0], ["P123", "Kesish diski 125 mm, metall", 9, "dona", 9000, 150, 285, 0, 0, 450, 460, 95, 85, 18, 16, 15, 12.99, 0], ["P124", "Kesish diski 230 mm, metall", 9, "dona", 18000, 70, 25, 0, 0, 120, 100, 25, 25, 5, 4, 4, 3.28, 0], ["P125", "Olmos disk 125 mm, beton", 9, "dona", 55000, 0, 45, 0, 0, 70, 72, 15, 15, 2, 2, 2, 1.72, 0], ["P126", "Jilvir diski 125 mm, P40", 9, "dona", 6000, 30, 100, 0, 0, 120, 160, 25, 25, 5, 5, 4, 3.78, 0], ["P127", "Burgʻu uchi SDS 6 mm", 9, "dona", 18000, 175, 185, 0, 0, 280, 300, 50, 45, 10, 9, 8, 7.13, 0], ["P128", "Burgʻu uchi SDS 8 mm", 9, "dona", 22000, 60, 65, 0, 0, 120, 110, 25, 20, 5, 4, 4, 3.01, 0], ["P129", "Metall parmasi 6 mm", 9, "dona", 9000, 70, 125, 0, 0, 120, 200, 25, 20, 5, 3, 4, 2.76, 0], ["P130", "Koronka 68 mm", 9, "dona", 65000, 8, 21, 0, 0, 30, 33, 10, 5, 1, 1, 1, 0.79, 0], ["P131", "Bita PH2, 10 dona", 9, "dona", 25000, 25, 15, 0, 0, 60, 50, 15, 10, 2, 2, 2, 1.42, 0], ["P132", "Mikser nasadkasi", 9, "dona", 45000, 10, 7, 0, 0, 30, 21, 10, 5, 1, 1, 1, 0.71, 0], ["P133", "Suv emulsiyasi oq, 25 kg", 10, "dona", 260000, 16, 11, 0, 0, 25, 17, 5, 5, 1, 1, 0.6, 0.52, 0], ["P134", "Suv emulsiyasi oq, 10 kg", 10, "dona", 120000, 18, 23, 0, 0, 36, 36, 10, 5, 1, 1, 1.2, 0.78, 0], ["P135", "Fasad boʻyogʻi, 15 kg", 10, "dona", 340000, 7, 4, 0, 0, 11, 6, 3, 2, 1, 1, 0.3, 0.22, 0], ["P136", "Emal PF-115 oq, 2,7 kg", 10, "dona", 85000, 36, 68, 0, 0, 60, 108, 10, 10, 2, 2, 2, 1.69, 0], ["P137", "Emal PF-115 jigarrang, 2,7 kg", 10, "dona", 85000, 8, 18, 0, 0, 30, 28, 5, 5, 1, 1, 1, 0.68, 0], ["P138", "Parket laki, 2,5 l", 10, "dona", 120000, 4, 4, 0, 0, 6, 6, 2, 2, 1, 1, 0.15, 0.14, 0], ["P139", "Gruntovka chuqur, 10 l", 10, "dona", 85000, 48, 169, 0, 0, 120, 270, 25, 20, 5, 4, 4, 3.75, 0], ["P140", "Betonokontakt, 20 kg", 10, "dona", 180000, 8, 2, 0, 0, 12, 6, 3, 2, 1, 1, 0.3, 0.23, 0], ["P141", "Kolor (pigment) 100 ml", 10, "dona", 15000, 120, 140, 0, 0, 200, 230, 25, 20, 5, 4, 4, 3.51, 0], ["P142", "Erituvchi 646, 1 l", 10, "dona", 25000, 20, 20, 0, 0, 60, 50, 10, 10, 2, 2, 2, 1.49, 0], ["P143", "Valik 250 mm", 10, "dona", 35000, 24, 51, 0, 0, 60, 81, 10, 10, 2, 2, 2, 1.71, 0], ["P144", "Moʻyqalam 50 mm", 10, "dona", 12000, 65, 155, 0, 0, 240, 250, 45, 35, 10, 7, 8, 5.94, 0], ["P145", "Malyar lentasi 48 mm", 10, "dona", 15000, 240, 255, 0, 0, 390, 410, 45, 40, 10, 9, 8, 7.25, 0], ["P146", "Aerozol boʻyoq", 10, "dona", 30000, 22, 10, 0, 0, 35, 24, 5, 5, 1, 1, 1, 0.82, 0], ["P147", "Sement M400, 50 kg", 11, "qop", 65000, 36, 81, 0, 0, 180, 162, 25, 25, 7, 7, 6, 5.42, 0], ["P148", "Sement M500, 50 kg", 11, "qop", 75000, 32, 39, 0, 0, 120, 77, 20, 15, 5, 3, 4, 2.58, 0], ["P149", "Kafel kleyi, 25 kg", 11, "qop", 55000, 60, 58, 0, 0, 180, 145, 25, 25, 7, 6, 6, 4.84, 0], ["P150", "Shpaklyovka start, 25 kg", 11, "qop", 60000, 60, 31, 0, 0, 120, 78, 20, 15, 5, 3, 4, 2.6, 0], ["P151", "Shpaklyovka finish, 20 kg", 11, "qop", 75000, 48, 32, 0, 0, 120, 81, 20, 15, 5, 3, 4, 2.7, 0], ["P152", "Gips suvoq, 30 kg", 11, "qop", 70000, 24, 27, 0, 0, 120, 100, 20, 15, 5, 4, 4, 3.36, 0], ["P153", "Alebastr, 25 kg", 11, "qop", 40000, 30, 15, 0, 0, 60, 37, 10, 10, 2, 2, 2, 1.25, 0], ["P154", "Qum-sement aralashmasi, 40 kg", 11, "qop", 35000, 20, 24, 0, 0, 60, 47, 10, 10, 2, 2, 2, 1.59, 0], ["P155", "Quyma pol, 25 kg", 11, "qop", 95000, 10, 13, 0, 0, 30, 25, 5, 5, 1, 1, 1, 0.85, 0], ["P156", "Fuga (zatirka), 2 kg", 11, "dona", 25000, 45, 75, 0, 0, 80, 120, 10, 10, 2, 2, 2, 1.69, 0], ["P157", "Gipsokarton kleyi, 30 kg", 11, "qop", 85000, 12, 7, 0, 0, 30, 27, 5, 5, 1, 1, 1, 0.92, 0], ["P158", "Ohak, 25 kg", 11, "qop", 30000, 6, 11, 0, 0, 30, 26, 5, 5, 1, 1, 1, 0.89, 0], ["P159", "Montaj koʻpigi 750 ml", 12, "dona", 55000, 72, 56, 0, 0, 180, 112, 35, 25, 7, 5, 6, 3.76, 0], ["P160", "Montaj koʻpigi, pistoletli 750 ml", 12, "dona", 65000, 140, 57, 0, 0, 224, 113, 25, 25, 5, 5, 4, 3.78, 0], ["P161", "Silikon germetik, shaffof 280 ml", 12, "dona", 28000, 180, 165, 0, 0, 290, 270, 35, 30, 7, 7, 6, 5.45, 0], ["P162", "Silikon germetik, oq 280 ml", 12, "dona", 28000, 140, 30, 0, 0, 230, 100, 25, 20, 5, 4, 4, 3.25, 0], ["P163", "Akril germetik 280 ml", 12, "dona", 20000, 30, 50, 0, 0, 60, 80, 10, 10, 2, 2, 2, 1.83, 0], ["P164", "Suyuq mix 400 g", 12, "dona", 35000, 24, 54, 0, 0, 60, 86, 10, 10, 2, 2, 2, 1.79, 0], ["P165", "PVA kley 1 kg", 12, "dona", 18000, 70, 75, 0, 0, 120, 120, 25, 20, 5, 4, 4, 3.31, 0], ["P166", "Universal kley 125 ml", 12, "dona", 25000, 70, 55, 0, 0, 120, 90, 10, 10, 2, 2, 2, 1.86, 0], ["P167", "Germetik pistoleti", 12, "dona", 30000, 24, 37, 0, 0, 60, 59, 10, 10, 2, 2, 2, 1.43, 0], ["P168", "Koʻpik tozalagich 500 ml", 12, "dona", 35000, 22, 17, 0, 0, 35, 27, 5, 5, 1, 1, 1, 0.77, 0], ["P169", "Gipsokarton 12,5 mm", 13, "list", 75000, 40, 34, 0, 0, 150, 102, 25, 15, 6, 4, 5, 3.43, 0], ["P170", "Gipsokarton namga chidamli", 13, "list", 95000, 12, 26, 0, 0, 60, 51, 10, 10, 2, 2, 2, 1.72, 0], ["P171", "Profil CD 60, 3 m", 13, "dona", 32000, 132, 117, 0, 0, 211, 187, 25, 20, 7, 5, 6, 4.49, 0], ["P172", "Profil UD 27, 3 m", 13, "dona", 24000, 240, 95, 0, 0, 390, 160, 25, 20, 7, 5, 6, 4.21, 0], ["P173", "Profil CW 50, 3 m", 13, "dona", 38000, 70, 47, 0, 0, 112, 75, 10, 10, 2, 2, 2, 1.58, 0], ["P174", "Profil UW 50, 3 m", 13, "dona", 30000, 44, 47, 0, 0, 70, 75, 10, 10, 2, 2, 2, 1.35, 0], ["P175", "Toʻgʻri osma", 13, "dona", 2500, 320, 105, 0, 0, 520, 220, 35, 35, 10, 9, 8, 7.09, 0], ["P176", "Krab birikma", 13, "dona", 3500, 30, 115, 0, 0, 120, 190, 20, 15, 5, 3, 4, 2.61, 0], ["P177", "Serpyanka 50 mm, 45 m", 13, "dona", 22000, 120, 150, 0, 0, 200, 240, 20, 20, 5, 4, 4, 3.69, 0], ["P178", "Burchak profil 3 m", 13, "dona", 12000, 360, 60, 0, 0, 580, 230, 35, 35, 10, 9, 8, 7.55, 0], ["P179", "Penoplast 50 mm", 14, "list", 28000, 16, 16, 0, 0, 60, 40, 10, 10, 2, 2, 2, 1.36, 0], ["P180", "Penoplast 100 mm", 14, "list", 55000, 10, 10, 0, 0, 30, 19, 5, 3, 1, 1, 1, 0.66, 0], ["P181", "Mineral paxta 50 mm, rulon", 14, "rulon", 280000, 2, 1, 0, 0, 6, 5, 2, 2, 1, 1, 0.2, 0.18, 0], ["P182", "Penofol 5 mm", 14, "m²", 9000, 320, 60, 0, 0, 520, 160, 35, 25, 10, 6, 8, 5.14, 0], ["P183", "Gidroizolyatsiya mastikasi, 20 kg", 14, "dona", 320000, 3, 2, 0, 0, 4, 4, 2, 2, 1, 1, 0.15, 0.14, 0], ["P184", "Rubiroid", 14, "rulon", 120000, 5, 2, 0, 0, 12, 11, 3, 3, 1, 1, 0.4, 0.37, 0], ["P185", "Bugʻ izolyatsiya plyonkasi", 14, "m²", 5000, 140, 140, 0, 0, 230, 230, 20, 15, 5, 4, 4, 3.15, 0], ["P186", "Truba izolyatsiyasi Ø22, 2 m", 14, "dona", 6000, 105, 130, 0, 0, 170, 210, 20, 15, 5, 4, 4, 3.65, 0], ["P187", "Qoʻlqop paxta", 15, "juft", 4000, 138, 126, 0, 0, 420, 324, 90, 70, 17, 13, 14, 10.48, 0], ["P188", "Qoʻlqop rezinali", 15, "juft", 9000, 90, 216, 0, 0, 180, 348, 40, 35, 7, 7, 6, 5.44, 0], ["P189", "Himoya koʻzoynagi", 15, "dona", 25000, 35, 35, 0, 0, 60, 60, 10, 10, 1, 1, 1, 0.91, 0], ["P190", "Respirator", 15, "dona", 15000, 120, 90, 0, 0, 200, 150, 25, 20, 5, 4, 4, 2.92, 0], ["P191", "Kaska", 15, "dona", 45000, 5, 11, 0, 0, 12, 17, 3, 3, 1, 1, 0.4, 0.37, 0], ["P192", "Signal jilet", 15, "dona", 30000, 12, 4, 0, 0, 19, 9, 3, 3, 1, 1, 0.4, 0.3, 0], ["P193", "Chelak 12 l", 16, "dona", 25000, 15, 50, 0, 0, 60, 80, 10, 10, 2, 2, 2, 1.31, 0], ["P194", "Qurilish togʻorasi 40 l", 16, "dona", 65000, 26, 6, 0, 0, 41, 24, 5, 5, 1, 1, 1, 0.81, 0], ["P195", "Plyonka 200 mkm", 16, "m", 6000, 125, 100, 0, 0, 250, 200, 30, 25, 8, 7, 7, 5.6, 0], ["P196", "Qop (meshok)", 16, "dona", 3000, 320, 245, 0, 0, 520, 400, 35, 30, 10, 8, 8, 7.05, 0], ["P197", "Supurgi", 16, "dona", 25000, 10, 6, 0, 0, 30, 30, 5, 5, 1, 1, 1, 0.7, 0], ["P198", "Sugʻorish shlangi 1/2\"", 16, "m", 6500, 150, 200, 0, 0, 250, 350, 30, 30, 8, 8, 7, 6.29, 0], ["P199", "Qurilish arqoni, 100 m", 16, "dona", 45000, 9, 5, 0, 0, 14, 8, 3, 2, 1, 1, 0.4, 0.28, 0], ["P200", "Zambil (qurilish aravasi)", 16, "dona", 650000, 3, 3, 0, 0, 4, 4, 1, 1, 1, 1, 0, 0, 112]], "ca": [["Elektr kabel", "#E8F1FF", "#2A5DBF", "M20 5V4c0-.55-.45-1-1-1h-2c-.55 0-1 .45-1 1v1h-1v4c0 .55.45 1 1 1h1v7c0 1.1-.9 2-2 2s-2-.9-2-2V7c0-2.21-1.79-4-4-4S5 4.79 5 7v7H4c-.55 0-1 .45-1 1v4h1v1c0 .55.45 1 1 1h2c.55 0 1-.45 1-1v-1h1v-4c0-.55-.45-1-1-1H7V7c0-1.1.9-2 2-2s2 .9 2 2v10c0 2.21 1.79 4 4 4s4-1.79 4-4v-7h1c.55 0 1-.45 1-1V5h-1z"], ["Elektr armatura", "#FFF1E0", "#C2620A", "M16.01 7 16 3h-2v4h-4V3H8v4h-.01C7 6.99 6 7.99 6 8.99v5.49L9.5 18v3h5v-3l3.5-3.51v-5.5c0-1-1-2-1.99-1.99z"], ["Avtomatika", "#FFF7D6", "#A87A00", "M7 2v11h3v9l7-12h-4l4-8z"], ["Yoritish", "#FFFBE0", "#B08A00", "M9 21c0 .55.45 1 1 1h4c.55 0 1-.45 1-1v-1H9v1zm3-19C8.14 2 5 5.14 5 9c0 2.38 1.19 4.47 3 5.74V17c0 .55.45 1 1 1h6c.55 0 1-.45 1-1v-2.26c1.81-1.27 3-3.36 3-5.74 0-3.86-3.14-7-7-7z"], ["PPR santexnika", "#E3F6F7", "#0F7C86", "M2 9h3V7h3v2h8V7h3v2h3v6h-3v2h-3v-2H8v2H5v-2H2z"], ["Santexnika armatura", "#E6F2FF", "#1F6FC0", "M9 3h6v2h-2v2h5a3 3 0 0 1 3 3v3h-3v-2a1 1 0 0 0-1-1H4V7h7V5H9zM19.5 15c0 1.4 1.5 2.4 1.5 3.5a1.5 1.5 0 0 1-3 0c0-1.1 1.5-2.1 1.5-3.5z"], ["Kanalizatsiya", "#EEF1F4", "#526070", "M3 3h6v8a2 2 0 0 0 2 2h10v6H11a8 8 0 0 1-8-8z"], ["Mahkamlash", "#F1EEFB", "#6146C9", "M7 2h10v3H7zM10 6h4v10l-2 6-2-6zM9 8.5h6v1.5H9zm0 3.5h6v1.5H9z"], ["Qoʻl asboblari", "#FDECEC", "#B4332B", "M22.7 19l-9.1-9.1c.9-2.3.4-5-1.5-6.9-2-2-5-2.4-7.4-1.3L9 6 6 9 1.6 4.7C.4 7.1.9 10.1 2.9 12.1c1.9 1.9 4.6 2.4 6.9 1.5l9.1 9.1c.4.4 1 .4 1.4 0l2.3-2.3c.5-.4.5-1.1.1-1.4z"], ["Asbob sarfi", "#F3EFEA", "#7A5A3A", "M12 2a10 10 0 1 0 0 20a10 10 0 1 0 0-20zm0 7.5a2.5 2.5 0 1 1 0 5a2.5 2.5 0 0 1 0-5z"], ["Boʻyoq va lak", "#FDEEF6", "#B0337F", "M18 4V3c0-.55-.45-1-1-1H5c-.55 0-1 .45-1 1v4c0 .55.45 1 1 1h12c.55 0 1-.45 1-1V6h1v4H9v11c0 .55.45 1 1 1h2c.55 0 1-.45 1-1v-9h8V4h-3z"], ["Quruq aralashmalar", "#F4F1EA", "#7C6A4A", "M7 3h10l-1.5 3c2.5 1.5 4.5 5 4.5 9a6 6 0 0 1-6 6h-4a6 6 0 0 1-6-6c0-4 2-7.5 4.5-9z"], ["Germetik va kley", "#E9F7EF", "#167F55", "M2 8h12v8H2zM14 9.5l6 2.5-6 2.5zM20 11.25h3v1.5h-3z"], ["Gipsokarton va profil", "#EEF2F7", "#46607E", "M11.99 18.54l-7.37-5.73L3 14.07l9 7 9-7-1.63-1.27-7.38 5.74zM12 16l7.36-5.73L21 9l-9-7-9 7 1.63 1.27L12 16z"], ["Izolyatsiya", "#FFF0E6", "#B5541C", "M3 5h18v5H3zM3 14h18v5H3zM5 10.5h2v3H5zm6 0h2v3h-2zm6 0h2v3h-2z"], ["Himoya vositalari", "#FFF8E1", "#9A6B00", "M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z"], ["Xoʻjalik mollari", "#ECF6E9", "#3F7A2A", "M3 6h18l-2.2 14.2A2 2 0 0 1 16.8 22H7.2a2 2 0 0 1-2-1.8zM7 6a5 5 0 0 1 10 0h-2a3 3 0 0 0-6 0z"], ["Dorixona", "#FDECEC", "#B4332B", "M10 3h4v7h7v4h-7v7h-4v-7H3v-4h7z"], ["Oziq-ovqat", "#FFF8E1", "#9A6B00", "M3 9h18v2H3zM5 12h14l-1.5 8.2a1 1 0 0 1-1 .8H7.5a1 1 0 0 1-1-.8zM8.5 9 12 3l3.5 6h-2.2L12 5.9 10.7 9z"], ["Kiyim va poyabzal", "#F1EEFB", "#6146C9", "M9 3a3 3 0 0 0 6 0l5 3.5-2.5 3.5L16 9.5V21H8V9.5L6.5 10 4 6.5z"], ["Elektronika", "#E6F2FF", "#1F6FC0", "M11 2 3 14h7l-1 8 9-12h-7z"], ["Avto ehtiyot qismlar", "#EEF1F4", "#526070", "M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.21.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 16c-.83 0-1.5-.67-1.5-1.5S5.67 13 6.5 13s1.5.67 1.5 1.5S7.33 16 6.5 16zm11 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM5 11l1.5-4.5h11L19 11H5z"], ["Kosmetika", "#FDEEF6", "#B0337F", "M9 2h6v2h-1v2.1c1.7.5 3 2.1 3 4V20a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2v-9.9c0-1.9 1.3-3.5 3-4V4H9z"], ["Kanstovar", "#FFF1E0", "#C2620A", "M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"], ["Boshqa mahsulotlar", "#F4F1EA", "#7C6A4A", "M20 3H4a1 1 0 0 0-1 1v4h18V4a1 1 0 0 0-1-1zM3 9v11a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1V9H3zm6 3h6v2H9z"]], "cu": [{"id": "BZ", "name": "Bekzod zavod", "typ": "Korxona", "st": "vaqtida", "debt": 2400000, "limit": 15000000}, {"id": "AX", "name": "Akmal xon", "typ": "Elektrik usta", "st": "naqd", "debt": 0, "limit": 3000000}, {"id": "DA", "name": "Dilshod aka", "typ": "Santexnik usta", "st": "kech", "debt": 1240000, "limit": 2000000}, {"id": "SQ", "name": "Sardor qurilish MChJ", "typ": "Qurilish firmasi", "st": "qarz", "debt": 3650000, "limit": 10000000}, {"id": "YU", "name": "Yangi Uy TJM", "typ": "Turar joy mulkdorlari", "st": "kech", "debt": 4100000, "limit": 8000000}, {"id": "JS", "name": "Jasur", "typ": "Elektrik usta", "st": "vaqtida", "debt": 650000, "limit": 3000000}, {"id": "UP", "name": "Ulugʻbek prorab", "typ": "Prorab", "st": "naqd", "debt": 0, "limit": 5000000}, {"id": "NO", "name": "Nodira opa", "typ": "Xonadon taʼmiri", "st": "yangi", "debt": 0, "limit": 500000}]};
  const CA = SEED.ca;
  const CU = SEED.cu;
  const PFX = ['EK', 'EA', 'AV', 'YO', 'PP', 'SA', 'KN', 'MH', 'QA', 'AS', 'BL', 'QR', 'GK', 'GP', 'IZ', 'HV', 'XM', 'DR', 'OZ', 'KY', 'EL', 'AT', 'KO', 'KS', 'BM'];
  const SUP = { QK: ['Qurilish kompaniyasi', 3], AP: ['Aqua Plast', 7], MT: ['Metall Taʼminot', 5], KP: ['Kimyo Plus', 4] };
  const SUP0 = Object.assign({}, SUP), CAT_SUP = ['QK', 'QK', 'QK', 'QK', 'AP', 'AP', 'AP', 'MT', 'MT', 'MT', 'KP', 'KP', 'KP', 'MT', 'KP', 'MT', 'MT', 'MT', 'MT', 'MT', 'MT', 'MT', 'MT', 'MT', 'MT'];
  const CAT_SUP0 = CAT_SUP.slice();
  const TPL = [
    [['Tomirlar soni', ''], ['Kesim', 'mm²'], ['Material', ''], ['Kuchlanish', 'kV'], ['Izolyatsiya', ''], ['Standart', '']],
    [['Turi', ''], ['Tok', 'A'], ['Rangi', ''], ['Oʻrnatish', '']],
    [['Tok', 'A'], ['Qutblar soni', ''], ['Tavsif', ''], ['Uzish qobiliyati', 'kA']],
    [['Quvvat', 'W'], ['Rang harorati', 'K'], ['Tsokol', ''], ['Yorugʻlik oqimi', 'lm']],
    [['Diametr', 'mm'], ['Bosim', 'PN'], ['Rangi', '']],
    [['Diametr', 'dyuym'], ['Material', ''], ['Ulanish', '']],
    [['Diametr', 'mm'], ['Uzunlik', 'm'], ['Material', '']],
    [['Oʻlcham', 'mm'], ['Material', ''], ['Qoplama', ''], ['Qadoqda', 'dona']],
    [['Oʻlcham', ''], ['Material', ''], ['Dasta', '']],
    [['Diametr', 'mm'], ['Material', ''], ['Teshik', 'mm']],
    [['Hajm / ogʻirlik', ''], ['Rangi', ''], ['Qoplama', ''], ['Sarfi', 'm²/l']],
    [['Ogʻirligi', 'kg'], ['Markasi', ''], ['Qurish vaqti', 'soat']],
    [['Hajm', 'ml'], ['Rangi', ''], ['Turi', '']],
    [['Oʻlcham', 'mm'], ['Qalinligi', 'mm'], ['Turi', '']],
    [['Qalinligi', 'mm'], ['Zichligi', 'kg/m³'], ['Oʻlcham', '']],
    [['Oʻlcham', ''], ['Material', ''], ['Standart', '']],
    [['Oʻlcham', ''], ['Material', ''], ['Rangi', '']],
    [], [], [], [], [], [], [], []
  ];
  const VIL = [['1703', 'Andijon viloyati'], ['1706', 'Buxoro viloyati'], ['1708', 'Jizzax viloyati'], ['1710', 'Qashqadaryo viloyati'], ['1712', 'Navoiy viloyati'],
    ['1714', 'Namangan viloyati'], ['1718', 'Samarqand viloyati'], ['1722', 'Surxondaryo viloyati'], ['1724', 'Sirdaryo viloyati'], ['1726', 'Toshkent shahri'],
    ['1727', 'Toshkent viloyati'], ['1730', 'Fargʻona viloyati'], ['1733', 'Xorazm viloyati'], ['1735', 'Qoraqalpogʻiston Respublikasi']];
  const MADE = [['UZ', 'Oʻzbekiston'], ['CN', 'Xitoy'], ['TR', 'Turkiya'], ['RU', 'Rossiya'], ['KZ', 'Qozogʻiston'], ['IR', 'Eron'], ['DE', 'Germaniya'], ['PL', 'Polsha'], ['XX', 'Boshqa']];
  const UNITS = ['dona', 'm', 'kg', 'qop', 'paket', 'list', 'rulon', 'm²', 'juft', 'litr', 'quti'];
  const BCOL = ['#3D6BF5', '#7C5CF6', '#0F7C86', '#E08A00', '#B0337F', '#46607E', '#167F55', '#B4332B'];
  const KINDS = ['Doʻkon + ombor', 'Doʻkon', 'Ombor', 'Konteyner doʻkon'];
  const MON = ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avgust', 'sentabr', 'oktabr', 'noyabr', 'dekabr'];
  const DAY = 864e5;

  const fmt = (n) => Math.round(+n || 0).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  const num = (v) => { const x = parseFloat(String(v == null ? '' : v).replace(/\s/g, '').replace(',', '.')); return isFinite(x) ? x : 0; };
  const norm = (s) => String(s || '').toLowerCase().replace(/[ʻʼ'`‘’]/g, '').replace(/×/g, 'x').replace(/ø/g, '').replace(/\s+/g, ' ').trim();
  const dec = (x) => { const r = Math.round(x * 10) / 10; return String(r).replace('.', ','); };
  const rq = (x) => { if (!(x > 0)) return 0; if (x < 10) return Math.max(1, Math.round(x)); if (x < 100) return Math.ceil(x / 5) * 5; return Math.ceil(x / 10) * 10; };
  const pad = (n, k) => String(n).padStart(k, '0');
  // sinxron moduli (qo-sync.js) ulangan boʻlsa: yangi yozuvlar qurilmalar orasida takrorlanmaydi, vaqt server soati boʻyicha
  const qs = () => { const q = W.QSync; return q && q.ulangan && q.ulangan() ? q : null; };
  const qno = () => { const q = qs(); return q ? q.no() : 0; };
  const now = () => { const q = qs(); return q ? q.soat() : Date.now(); };
  const day = (t) => { const d = new Date(t); return d.getDate() + '-' + MON[d.getMonth()]; };
  const hm = (t) => { const d = new Date(t); return pad(d.getHours(), 2) + ':' + pad(d.getMinutes(), 2); };
  const when = (t) => {
    if (!t) return '';
    const d = new Date(t), n = new Date();
    const same = (a, b) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
    if (same(d, n)) return 'bugun ' + hm(t);
    if (same(d, new Date(n.getTime() - DAY))) return 'kecha ' + hm(t);
    return day(t) + (d.getFullYear() !== n.getFullYear() ? ' ' + d.getFullYear() : '') + ', ' + hm(t);
  };
  const ean = (body) => { let s = 0; for (let i = 0; i < 12; i++) s += (+body[i]) * (i % 2 ? 3 : 1); return body + ((10 - (s % 10)) % 10); };
  const eanOk = (c) => /^\d{13}$/.test(c) && ean(c.slice(0, 12)) === c;

  // ---------------------------------------------------------------- saqlash (kompyuter ilovasida disk, boshqa joyda localStorage)
  const io = {
    get(k) { try { if (W.qoDisk) return W.qoDisk.read(k); return W.localStorage ? W.localStorage.getItem(k) : null; } catch (e) { return null; } },
    set(k, v) { try { if (W.qoDisk) return !!W.qoDisk.write(k, v); W.localStorage.setItem(k, v); return true; } catch (e) { return false; } },
    del(k) { try { if (W.qoDisk) W.qoDisk.remove(k); else W.localStorage.removeItem(k); } catch (e) {} }
  };

  // ---------------------------------------------------------------- haqiqiy doʻkon (1.3): ilovada namuna koʻrinmaydi, yangi doʻkon boʻsh boshlanadi
  // W.QO_HAQ ni yigʻuvchi qoʻyadi (ulash/umumiy.py toplam). Kanvasda va «qo-namuna-v1» = 1 boʻlgan sinovda namuna maʼlumot turadi.
  const HAQ = !!W.QO_HAQ && io.get('qo-namuna-v1') !== '1';
  const ulan = () => !!(W.QSync && W.QSync.ulangan && W.QSync.ulangan()), haq = () => HAQ || ulan();
  if (HAQ) { Object.keys(SUP).forEach((k) => { if (k !== 'QK') delete SUP[k]; }); SUP.QK = ['Taʼminotchi tanlanmagan', 5]; CAT_SUP.fill('QK'); }
  function bosh() {
    const t = now();
    return { v: 1, haq: 1, rev: 0, at: t, me: 'Egasi', dk: { nom: '', at: 0 }, seq: { day: '', n: 0, art: PFX.map(() => 0), rcn: 0, g: 0, ev: 0 }, cfg: { haq: 1 },
      br: [{ id: 'or', code: 'A', name: 'Asosiy doʻkon', kind: KINDS[0], area: 0, vil: '1726', tum: '', soato: '1726', addr: '', boss: '', tel: '', col: BCOL[0], at: t }],
      ids: [], p: {}, grp: {}, ev: [], ok: {} };
  }
  /* savdo izlari: har tovar va joyda oxirgi 30 kunda sotilgani (s), kirim boʻlgani (k) va umuman harakati (b) */
  let IZ = null;
  function izlar() {
    const db = load(), E = db.ev || [], u = E.length ? E[E.length - 1] : 0, t = now(), h = Math.floor(t / 36e5);
    if (IZ && IZ.E === E && IZ.r === db.rev && IZ.n === E.length && IZ.u === u && IZ.h === h) return IZ;
    const z = { E, r: db.rev, n: E.length, u, h, s: {}, k: {}, b: {}, at: t };
    E.forEach((e) => {
      if (!e || e.demo || !e.p) return;
      const x = e.p + '|' + e.b, q = +e.q || 0; if (e.at < z.at) z.at = e.at;
      if (e.t === 'in') z.k[x] = 1;
      if (/^(sale|ret|in|out|tr)$/.test(e.t)) z.b[x] = 1;
      if ((e.t === 'sale' || e.t === 'ret') && e.at > t - 30 * 864e5) z.s[x] = (z.s[x] || 0) + (e.t === 'sale' ? q : -q);
    });
    return (IZ = z);
  }
  /* kunlik oʻrtacha sotuv haqiqiy doʻkonda yozilgan savdodan chiqadi: oxirgi 30 kun; doʻkon yoki tovar yangi boʻlsa, kamida 7 kunga boʻlinadi. Namunada tayyor son turadi (s.d).
     Ulangan doʻkonda uni server har kuni hisoblab, s.d ga yozadi: boshqalarning savdosini koʻrmaydigan omborchida ham buyurtma roʻyxati bir xil chiqadi */
  function kunlik(p, bid) {
    const d = +bs(p, bid).d || 0;
    if (!haq() || (d && ulan())) return d;
    const z = izlar(), q = z.s[p.id + '|' + bid] || 0;
    return q > 0 ? Math.round(100 * q / Math.min(30, Math.max(7, (now() - Math.max(z.at, +p.at || 0)) / 864e5))) / 100 : 0;
  }
  /* Qoldigʻi hali hech yozilmagan tovar (p.nq): sotuv uni kamaytirmaydi, «tugagan» deyilmaydi, kassada ogohlantirish chiqmaydi.
     Birinchi kirim, sanoq yoki kartochkaga yozilgan son bilan hisob boshlanadi: s.bh = 1. Keyin tovar tugasa ham belgi turadi (hodisalar roʻyxati eskilarini tashlab yuborsa ham).
     Ulangan doʻkonda bh ni server ham qoʻyadi, ilova uni yubormaydi */
  function hisobsiz(p, bid) { const s = (p && p.s && p.s[bid]) || {}; return !!(p && p.nq) && haq() && !+s.q && !(+s.band > 0) && !s.sn && !s.bh && !izlar().k[p.id + '|' + bid]; }
  function harakat(p, bid) { const s = p.s[bid]; return !!s && (+s.q !== 0 || +s.band > 0 || (!hisobsiz(p, bid) && (+s.way > 0 || !!s.sn || !!s.bh || !!izlar().b[p.id + '|' + bid]))); }
  // har saqlashda: soni bor tovar hisobga oʻtadi; kartochkadan yoki Exceldan yozilganida nq ham olinadi (buni katalog huquqi bor odam qiladi)
  function hisobga(db, what) {
    const yoz = /^(prod|new|copy|import)$/.test(what || '');
    db.ids.forEach((id) => {
      const p = db.p[id]; let bor = 0;
      if (!p || !p.s) return;
      for (const b in p.s) { const s = p.s[b]; if (s && +s.q) bor = s.bh = 1; }
      if (yoz && bor && p.nq) p.nq = 0;
    });
  }
  /* Yangi doʻkon ochildi: nomi, egasi va birinchi joyi. o: {nom, egasi, tel, vil, joy, kind} */
  function ochil(o) {
    const db = load(), t = now(), b = db.br[0], nom = String(o.nom || '').trim().slice(0, 60), ism = String(o.egasi || '').trim().slice(0, 60);
    db.haq = db.haq || 1; db.dk = { nom, at: t };
    // 1.3.6 dan: pilot kodisiz doʻkon uch kundan keyin roʻyxatdan oʻtadi (mijoz/qo-bulut.js). Yangi doʻkonda uch kun ochilgan paytdan sanaladi va bu egasiga shu yerning oʻzida aytiladi;
    // oldingi versiyada ochilgan doʻkonda bu yozuv yoʻq: unga ogohlantirish birinchi koʻrsatilgan paytdan sanaladi
    db.cfg = db.cfg || {}; if (!db.cfg.royxat) db.cfg.royxat = { bosh: t };
    if (ism) { db.me = ism; const st = db.staff && db.staff.ega; if (st) { st.name = ism; st.up = t; if (o.tel) st.phone = o.tel; } if (b) b.boss = ism; }
    if (b) {
      b.name = String(o.joy || '').trim().slice(0, 40) || nom || b.name; b.code = (norm(b.name).replace(/[^a-z0-9]/g, '').slice(0, 2) || 'a').toUpperCase();
      if (o.vil) { b.vil = o.vil; b.soato = o.vil; } if (o.kind) b.kind = o.kind; if (o.tel) b.tel = o.tel; b.at = t;
    }
    save(db, 'dokon');
    return db;
  }
  /* doʻkonning nomi va aloqasi. Oʻzgartirilgani cfg.dk da turadi, shuning uchun boshqa qurilmalarga ham boradi */
  function dokon(db) {
    db = db || load(); const s = (db.cfg && db.cfg.dk) || {}, Q = W.QSync, h = (Q && Q.ulangan && Q.ulangan() && Q.holat().dokon) || {}, b = db.br[0] || {};
    return { nom: s.nom || h.nom || (db.dk && db.dk.nom) || b.name || 'Doʻkonim', tel: s.tel !== undefined ? s.tel : b.tel || '', manzil: s.manzil !== undefined ? s.manzil : b.addr || '' };
  }
  function dokonYoz(o) {
    return upd((db) => {
      const oldin = dokon(db), b = db.br[0]; db.cfg = db.cfg || {}; db.cfg.dk = { nom: o.nom, tel: o.tel || '', manzil: o.manzil || '' };
      if (db.dk) db.dk.nom = o.nom;
      if (b && db.br.length === 1 && b.name === oldin.nom.slice(0, 40)) b.name = o.nom.slice(0, 40);          // bitta joyli doʻkonda joyning nomi ham doʻkonniki
    }, 'dokon');
  }
  /* 1.2 va undan oldingi baza: tegilmagan namuna mahsulotlar yopiladi (del: 2, qaytarsa boʻladi), namuna savdo, xodim va mijozlar olinadi. Egasi kiritgan, oʻzgartirgan yoki sotgan narsa qoladi */
  const KART = ['name', 'cat', 'unit', 'pack', 'bc', 'mxik', 'brand', 'made', 'sup', 'price', 'cost', 'floor', 'wq', 'wp', 'cp', 'props', 'tags', 'img', 'grp'];
  const QOLD = ['q', 'band', 'way', 'cap', 'safeK', 'safe', 'ropK', 'rop', 'place'];
  const bir = (a, b) => a === b || JSON.stringify(a === undefined || a === null ? '' : a) === JSON.stringify(b === undefined || b === null ? '' : b) || (!a && !b);
  function tegilgan(db) {
    const S = seed(1), T = {}, bor = {};
    db.ev.forEach((e) => { if (!e.demo) { bor[e.p] = 1; if (e.alt) bor[e.alt] = 1; } });
    ['list', 'buy', 'kochir'].forEach((c) => { const m = db[c] || {}, j = JSON.stringify(Array.isArray(m) ? m : Object.keys(m).map((k) => m[k])); (j.match(/"P\d{3}"/g) || []).forEach((x) => { bor[x.slice(1, -1)] = 1; }); });
    S.ids.forEach((id) => {
      const a = S.p[id], p = db.p[id];
      if (!p || p.del) return;
      let t = !!bor[id] || (p.hist || []).length > 0 || KART.some((k) => !bir(p[k], a[k]));
      if (!t) t = Object.keys(p.s || {}).some((b) => { const x = p.s[b] || {}, y = a.s[b]; return y ? QOLD.some((k) => !bir(x[k], y[k])) : +x.q > 0 || +x.band > 0 || +x.way > 0; });
      T[id] = t;
    });
    return T;
  }
  function haqqa(db) {
    const T = tegilgan(db), t = now(); let yop = 0, qol = 0;
    Object.keys(T).forEach((id) => { if (T[id]) qol++; else { db.p[id].del = 2; yop++; } });
    // qolganlarining namunadagi sotuv tezligi va «sekin sotiladi» belgisi olinadi (ulangan doʻkonda bularni server oʻzi hisoblaydi)
    if (!ulan()) Object.keys(T).forEach((id) => { const p = db.p[id]; if (T[id]) { p.idle = 0; Object.keys(p.s || {}).forEach((b) => { p.s[b].d = 0; }); } });
    db.ev = db.ev.filter((e) => !e.demo);
    const nam = (i) => !!(db.staff && db.staff[i] && db.staff[i].demo);
    ['asg', 'shift', 'inv'].forEach((c) => Object.keys(db[c] || {}).forEach((i) => { const x = db[c][i]; if (x && (x.demo || nam(x.staff))) delete db[c][i]; }));
    if (db.jur) db.jur = db.jur.filter((x) => !nam(x.staff));
    Object.keys(db.staff || {}).forEach((i) => { if (nam(i)) delete db.staff[i]; });
    // haqiqiy sotuvda tanlangan namuna mijoz va qolgan mahsulotning taʼminotchisi yozuvga aylanadi
    const kerak = {}; db.ev.forEach((e) => { if (e.cust) kerak[e.cust] = 1; }); Object.keys(db.list || {}).forEach((i) => { if (db.list[i] && db.list[i].cust) kerak[db.list[i].cust] = 1; });
    db.cu = db.cu || {}; CU.forEach((c) => { if (kerak[c.id] && !db.cu[c.id]) db.cu[c.id] = { id: c.id, name: c.name, typ: c.typ || '', tel: '', at: t }; });
    db.cfg = db.cfg || {}; db.ids.forEach((id) => { const p = db.p[id], x = p && !p.del && SUP0[p.sup]; if (x && !db.cfg['sup:' + p.sup]) db.cfg['sup:' + p.sup] = { nom: x[0], kun: x[1], tel: '' }; });
    db.haq = { at: t, yop, qol };
    if (!db.dk) db.dk = { nom: '', at: t };
    return db.haq;
  }
  /* yopilgan namunaga keyinroq savdo yoki kirim yozuvi kelsa (yangilash paytida aloqasiz turgan telefondan), u haqiqiy mahsulot ekan: qayta ochiladi.
     Egasi oʻzi yopganida p.up yangilanadi, shuning uchun eski savdosi uni qayta ochib yubormaydi */
  function qaytsin(db) { let n = 0; db.ev.forEach((e) => { const p = !e.demo && db.p[e.p]; if (p && p.del === 2 && e.at > (p.up || 0)) { p.del = 0; n++; } }); return n; }
  // yopilgan namunalarni qaytarish yoki qolganlarini ham yopish
  function namunalar(db) { db = db || load(); const y = [], q = []; SEED.pr.forEach((r) => { const p = db.p[r[0]]; if (!p) return; if (p.del === 2) y.push(p.id); else if (!p.del) q.push(p.id); }); return { yop: y, qol: q }; }

  // ---------------------------------------------------------------- boshlangʻich (demo) maʼlumot
  function seedProduct(r, brs) {
    const cat = r[2], sup = CAT_SUP0[cat] || 'QK', lead = SUP0[sup][1];
    const s = {};
    brs.forEach((b, i) => {
      const d = i < 2 ? r[15 + i] : 0;
      const st = { q: i < 2 ? r[5 + i] : 0, band: i < 2 ? r[7 + i] : 0, way: 0, cap: i < 2 ? r[9 + i] : 0, safeK: 'd1', safe: 0, ropK: 'auto', rop: 0, d: d, place: '' };
      st.safe = Math.max(1, rq(d));
      st.rop = rq(lead * d + st.safe);
      s[b.id] = st;
    });
    return {
      id: r[0], art: '', name: r[1], cat: cat, unit: r[3], pack: '', bc: '', mxik: '', brand: '', made: 'UZ', sup: sup,
      price: r[4], cost: Math.round(r[4] * 0.87 / 100) * 100, floor: 0, wq: 0, wp: 0, cp: {},
      props: TPL[cat] ? TPL[cat].map((t) => [t[0], '', t[1]]) : [], tags: [], img: 0, grp: '', del: 0,
      s: s, idle: r[17] || 0, at: 0, up: 0, by: '', hist: []
    };
  }
  function seed(asl) {
    if (HAQ && !asl) return bosh();
    const t = now();
    const br = [
      { id: 'or', code: 'OR', name: 'Oʻrikzor', kind: 'Doʻkon + ombor', area: 36, vil: '1726', tum: '', soato: '1726', addr: '', boss: 'Azizbek', tel: '', col: BCOL[0], at: t },
      { id: 'jm', code: 'JM', name: 'Jomiy bozori', kind: 'Konteyner doʻkon', area: 28, vil: '1726', tum: '', soato: '1726', addr: '', boss: 'Sherzod', tel: '', col: BCOL[1], at: t }
    ];
    const db = { v: 1, rev: 0, at: t, me: 'Azizbek', seq: { day: '', n: 0, art: PFX.map(() => 0), rcn: 0, g: 0, ev: 0 }, br: br, ids: [], p: {}, grp: {}, ev: [], ok: {} };
    SEED.pr.forEach((r) => {
      const p = seedProduct(r, br);
      p.art = PFX[p.cat] + '-' + pad(db.seq.art[p.cat] = (db.seq.art[p.cat] || 0) + 1, 4);
      p.at = t - 40 * DAY; p.up = t - 3 * DAY; p.by = 'Azizbek';
      db.p[p.id] = p; db.ids.push(p.id);
    });
    const p1 = db.p.P001;
    if (p1) {
      Object.assign(p1, { pack: 'baraban 200 m', bc: '4780012300164', brand: 'Andijon kabel', made: 'UZ', sup: 'QK', cost: 33000, wq: 100, wp: 36500, tags: ['baraban', 'oltilik 3x6'] });
      p1.props = [['Tomirlar soni', '3', ''], ['Kesim', '6', 'mm²'], ['Material', 'mis', ''], ['Kuchlanish', '0,66', 'kV'], ['Izolyatsiya', 'PVX', ''], ['Standart', 'GOST 31996', '']];
      p1.s.or.place = 'Oʻrikzor ombori, 2-raf, pastki qavat.'; p1.s.jm.place = 'Jomiy konteyneri, chap tokcha.';
      p1.up = t - 2 * 3600e3;
    }
    // demo hodisalar: tizim nimani payqashini koʻrsatish uchun (oxirgi kunlarda)
    const ev = (o, ago) => { o.id = ++db.seq.ev; o.at = t - ago; o.demo = 1; db.ev.push(o); };
    [[5.2, 'sx'], [3.1, 'sx'], [1.4, 'sx'], [0.6, 'wr']].forEach(([a, k]) => ev({ t: k, p: 'P002', b: 'or', alt: 'P003', by: 'Dilshod', note: k === 'wr' ? 'Skanerda 3×2,5 chiqdi, aslida 3×1,5 edi' : '' }, a * DAY));
    [[4.3, 'P042'], [2.2, 'P042'], [1.1, 'P043'], [0.3, 'P042']].forEach(([a, alt]) => ev({ t: 'qx', p: 'P041', b: 'jm', alt: alt, by: 'Sardor', q: 'lampa 12' }, a * DAY));
    [[9, 'Dilshod', 62000, 'raqobat', 2], [7, 'Sardor', 60000, 'raqobat', 1], [5, 'Azizbek', 62000, 'raqobat', 3], [3, 'Dilshod', 61000, 'boshqa', 2], [1, 'Sardor', 60000, 'raqobat', 4]]
      .forEach(([a, by, to, why, q]) => ev({ t: 'pd', p: 'P147', b: 'or', from: 65000, to: to, why: why, by: by, cust: '', q: q }, a * DAY));
    [[12, 15000], [8, 14500], [6, 15000], [2, 14500]].forEach(([a, to]) => ev({ t: 'pd', p: 'P020', b: 'jm', from: 16000, to: to, why: 'usta', by: 'Sardor', cust: 'AX', q: 10 }, a * DAY));
    return db;
  }

  // ---------------------------------------------------------------- yuklash / saqlash / xabar berish
  function cache() { return W.__qoDB || null; }
  function load() {
    const c = cache();
    if (c && c.db) return c.db;
    let db = null;
    const raw = io.get(KEY);
    if (raw) { try { db = JSON.parse(raw); } catch (e) { db = null; } }
    if (!db || db.v !== 1 || !db.p || !db.br) { db = seed(); io.set(KEY, JSON.stringify(db)); }
    W.__qoDB = { db: db };
    return db;
  }
  function emit(what) {
    try { if (W.dispatchEvent && typeof CustomEvent === 'function') W.dispatchEvent(new CustomEvent('qo-db', { detail: { what: what || '' } })); } catch (e) {}
  }
  function save(db, what) {
    if (what === 'import' && qs()) return false;
    if (haq()) hisobga(db, what);
    db.rev = (db.rev || 0) + 1;
    if (db.ev.length > 3000) db.ev = db.ev.slice(-3000);
    W.__qoDB = { db: db };
    try { const q = qs(); if (q) q.saqlash(db, what); } catch (e) { try { console.error('[sinx]', e); } catch (x) {} }      // avval navbat, keyin baza
    const ok = io.set(KEY, JSON.stringify(db));
    emit(what);
    return ok;
  }
  function upd(fn, what) { const db = load(); const r = fn(db); save(db, what); return r; }
  function on(cb) {
    const a = () => cb();
    const b = (e) => { if (!e || e.key === KEY || e.key === null) { W.__qoDB = null; cb(); } else if (e.key && e.key.indexOf(IMG) === 0) { W.__qoImg = {}; cb(); } };
    try { W.addEventListener('qo-db', a); W.addEventListener('storage', b); } catch (e) {}
    return () => { try { W.removeEventListener('qo-db', a); W.removeEventListener('storage', b); } catch (e) {} };
  }
  function reset() { if (qs()) return load(); io.del(KEY); W.__qoDB = null; const db = load(); emit('reset'); return db; }

  // ---------------------------------------------------------------- rasm
  // kesh hamma ekranlar uchun bitta (kompyuter ilovasida kartochka va katalog bitta oynada)
  function imgCache() { return W.__qoImg || (W.__qoImg = {}); }
  function img(id) {
    if (!id) return '';
    const c = imgCache();
    if (c[id] !== undefined) return c[id];
    const v = io.get(IMG + id) || '';
    c[id] = v;
    return v;
  }
  function setImg(id, data) {
    imgCache()[id] = data || '';
    const ok = data ? io.set(IMG + id, data) : (io.del(IMG + id), true);
    try { const q = qs(); if (q && ok) q.rasm(id); } catch (e) {}
    return ok;
  }
  // fayldan rasmni oʻqib, kichraytirib JPEG qiladi (kompyuterda 720 px, telefonda 480 px)
  function readImage(file, max, cb) {
    try {
      if (!file || !/^image\//.test(file.type || '')) { cb(null, 'Bu rasm fayli emas'); return; }
      const fr = new FileReader();
      fr.onerror = () => cb(null, 'Faylni oʻqib boʻlmadi');
      fr.onload = () => {
        const im = new Image();
        im.onerror = () => cb(null, 'Rasm ochilmadi');
        im.onload = () => {
          const k = Math.min(1, max / Math.max(im.naturalWidth || 1, im.naturalHeight || 1));
          const w = Math.max(1, Math.round((im.naturalWidth || 1) * k)), h = Math.max(1, Math.round((im.naturalHeight || 1) * k));
          const c = document.createElement('canvas');
          c.width = w; c.height = h;
          const g = c.getContext('2d');
          g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, w, h);
          g.drawImage(im, 0, 0, w, h);
          cb(c.toDataURL('image/jpeg', 0.8), '');
        };
        im.src = fr.result;
      };
      fr.readAsDataURL(file);
    } catch (e) { cb(null, 'Rasmni oʻqib boʻlmadi'); }
  }

  // ---------------------------------------------------------------- hisob-kitob
  const branches = (db) => (db || load()).br;
  const bname = (db, id) => { const b = (db || load()).br.find((x) => x.id === id); return b ? b.name : id; };
  const list = (db) => { db = db || load(); return db.ids.map((id) => db.p[id]).filter((p) => p && !p.del); };
  const prod = (id, db) => { db = db || load(); const p = db.p[id]; return p && !p.del ? p : null; };
  const lead = (p) => (SUP[p.sup] || SUP.QK)[1];
  function bs(p, bid) {
    let s = p.s[bid];
    if (!s) s = { q: 0, band: 0, way: 0, cap: 0, safeK: 'd1', safe: 0, ropK: 'auto', rop: 0, d: 0, place: '' };
    return s;
  }
  function calc(p, bid) {
    const s = bs(p, bid);
    const d = kunlik(p, bid);
    const safe = s.safeK === 'man' ? Math.max(0, num(s.safe)) : Math.max(1, rq(d * (s.safeK === 'd2' ? 2 : 1)));
    const L = lead(p);
    const sum = L * d + safe;
    const rop = s.ropK === 'man' ? Math.max(0, num(s.rop)) : rq(sum);
    const q = +s.q || 0, band = +s.band || 0, free = q - band, cap = Math.max(0, num(s.cap));
    const days = d > 0 ? free / d : 0;
    const whenDays = d > 0 ? Math.max(0, Math.floor((free - rop) / d)) : -1;
    return { q, band, free, way: +s.way || 0, cap, d, safe, rop, lead: L, sum, days, whenDays, safeK: s.safeK || 'd1', ropK: s.ropK || 'auto', place: s.place || '', s1: Math.max(1, rq(d)), s2: Math.max(1, rq(2 * d)) };
  }
  // 'none' — bu filialda umuman yoʻq (qoldiq ham, savdo ham boʻlmagan): «tugagan» hisoblanmaydi
  function carried(p, bid) { const s = p.s[bid]; if (haq()) return harakat(p, bid); return !!s && (+s.q > 0 || +s.d > 0 || +s.band > 0 || +s.way > 0); }
  function state(p, bid) {
    if (!carried(p, bid)) return 'none';
    if (p.idle) return p.idle >= 90 ? 'olik' : 'sekin';
    const c = calc(p, bid);
    if (c.free <= 0) return 'tugagan';
    if (c.free <= c.safe) return 'ehtiyot';
    if (c.free < c.rop) return 'kam';
    return 'ok';
  }
  const SEV = { tugagan: 5, ehtiyot: 4, kam: 3, olik: 2, sekin: 1, ok: 0, none: -1 };
  function worst(p, db) { let w = 'none'; (db || load()).br.forEach((b) => { const x = state(p, b.id); if (SEV[x] > SEV[w]) w = x; }); return w; }

  // ---------------------------------------------------------------- yangi yozuvlar
  function newId(db) {
    const d = new Date(), k = String(d.getFullYear()).slice(2) + pad(d.getMonth() + 1, 2) + pad(d.getDate(), 2);
    if (db.seq.day !== k) { db.seq.day = k; db.seq.n = 0; }
    let id;
    const no = qno();
    do { id = 'Q' + k + '-' + (no ? no.toString(36) + '-' : '') + pad(++db.seq.n, 3); } while (db.p[id]);
    return id;
  }
  function artikul(db, cat) {
    let a;
    const used = {};
    db.ids.forEach((id) => { const p = db.p[id]; if (p) used[p.art] = 1; });
    do { a = (PFX[cat] || 'QO') + '-' + pad(db.seq.art[cat] = (db.seq.art[cat] || 0) + 1, 4); } while (used[a]);
    return a;
  }
  // ichki shtrix-kod: 20 + qurilma raqami (3) + tartib (7)
  function rcn(db) { db.seq.rcn = (db.seq.rcn || 0) + 1; return ean('20' + pad(qno() % 1000, 3) + pad(db.seq.rcn, 7)); }
  function findBarcode(db, code, except) { if (!code) return null; const id = db.ids.find((i) => i !== except && db.p[i] && !db.p[i].del && db.p[i].bc === code); return id ? db.p[id] : null; }
  function blankStock(p0) { return { q: 0, band: 0, way: 0, cap: p0 ? p0.cap : 0, safeK: p0 ? p0.safeK : 'd1', safe: p0 ? p0.safe : 0, ropK: p0 ? p0.ropK : 'auto', rop: p0 ? p0.rop : 0, d: 0, place: '' }; }
  function hist(p, by, text) { p.hist = (p.hist || []).concat([[now(), by || 'Siz', text]]).slice(-40); }
  function create(db, f, bid) {
    const id = newId(db), cat = f.cat || 0;
    const p = {
      id: id, art: artikul(db, cat), name: String(f.name || '').trim() || 'Yangi mahsulot', cat: cat, unit: f.unit || 'dona', pack: f.pack || '', bc: f.bc || '', mxik: f.mxik || '',
      brand: f.brand || '', made: f.made || 'UZ', sup: f.sup || CAT_SUP[cat] || 'QK', price: num(f.price), cost: num(f.cost), floor: 0, wq: 0, wp: 0, cp: {},
      props: f.props || (TPL[cat] || []).map((t) => [t[0], '', t[1]]), tags: f.tags || [], img: 0, grp: f.grp || '', del: 0, s: {}, idle: 0,
      at: now(), up: now(), by: db.me || 'Siz', hist: [], origin: bid || (db.br[0] && db.br[0].id) || ''
    };
    db.br.forEach((b) => { p.s[b.id] = blankStock(f.s && f.s[b.id]); });
    if (bid && f.qty) p.s[bid].q = num(f.qty);
    if (haq() && (f.qty === undefined || f.qty === null || f.qty === '')) p.nq = 1;          // qoldigʻi yozilmagan
    hist(p, db.me, 'Yaratildi' + (bid ? ' · ' + bname(db, bid) : ''));
    db.p[id] = p; db.ids.push(id);
    return p;
  }
  // nusxa: bir xil mahsulot, boshqa brend va narx. rows: [{brand, name, price, cost, bc}]; keep: {props, sup, rules, img, pack, tags}
  function copy(db, srcId, rows, keep, link) {
    const src = db.p[srcId];
    if (!src) return [];
    let g = src.grp;
    if (link && !g) {
      const no = qno();
      do { g = 'G' + (no ? no.toString(36) + '-' : '') + (++db.seq.g); } while (db.grp[g]);
      db.grp[g] = { id: g, name: src.name, ids: [src.id], at: now() };
      src.grp = g;
    }
    const out = [];
    rows.forEach((r) => {
      const st = {};
      db.br.forEach((b) => { const s0 = src.s[b.id]; st[b.id] = keep.rules && s0 ? { cap: s0.cap, safeK: s0.safeK, safe: s0.safe, ropK: s0.ropK, rop: s0.rop } : null; });
      const p = create(db, {
        name: r.name || (src.name + (r.brand ? ' · ' + r.brand : '')), cat: src.cat, unit: src.unit, pack: keep.pack ? src.pack : '', bc: r.bc || '', brand: r.brand || '',
        made: src.made, sup: keep.sup ? src.sup : (CAT_SUP[src.cat] || 'QK'), price: r.price, cost: r.cost,
        props: keep.props ? src.props.map((x) => x.slice()) : (TPL[src.cat] || []).map((t) => [t[0], '', t[1]]), tags: keep.tags ? src.tags.slice() : [], grp: link ? g : '', s: st
      });
      p.hist = []; hist(p, db.me, 'Nusxa olindi: ' + src.art + ' · ' + src.name);
      if (keep.img && src.img) { const im = img(src.id); if (im && setImg(p.id, im)) p.img = 1; }
      if (link) db.grp[g].ids.push(p.id);
      out.push(p);
    });
    hist(src, db.me, out.length + ' ta nusxa olindi' + (link ? ' (bir xil mahsulot)' : ''));
    return out;
  }
  function group(db, p) {
    if (!p || !p.grp || !db.grp[p.grp]) return [];
    return db.grp[p.grp].ids.map((id) => db.p[id]).filter((x) => x && !x.del);
  }
  function ungroup(db, p) {
    const g = p.grp && db.grp[p.grp];
    p.grp = '';
    if (!g) return;
    g.ids = g.ids.filter((i) => i !== p.id);
    if (g.ids.length < 2) { g.ids.forEach((i) => { if (db.p[i]) db.p[i].grp = ''; }); delete db.grp[g.id]; }
  }
  function addBranch(db, f) {
    const used = {};
    db.br.forEach((b) => { used[b.id] = 1; });
    let base = norm(f.code || f.name).replace(/[^a-z0-9]/g, '').slice(0, 3) || 'fl', id = base, i = 2;
    const no = qno();
    if (no > 1) { base += no.toString(36); id = base; }
    while (used[id]) id = base + (i++);
    const b = { id: id, code: String(f.code || base).toUpperCase().slice(0, 3), name: String(f.name).trim(), kind: f.kind || KINDS[0], area: num(f.area), vil: f.vil || '1726',
      tum: f.tum || '', soato: f.soato || f.vil || '1726', addr: f.addr || '', boss: f.boss || '', tel: f.tel || '', col: BCOL[db.br.length % BCOL.length], at: now() };
    db.br.push(b);
    db.ids.forEach((pid) => {
      const p = db.p[pid];
      if (!p) return;
      const from = f.from && p.s[f.from];
      p.s[id] = blankStock(from ? { cap: from.cap, safeK: from.safeK, safe: from.safe, ropK: from.ropK, rop: from.rop } : null);
    });
    return b;
  }
  function ev(db, o) {
    const q = qs();
    o.id = q ? q.id('e') : ++db.seq.ev; o.at = o.at || now();
    db.ev.push(o);
    return o;
  }

  // ---------------------------------------------------------------- tahlil: shubhali mahsulot (xato kiritilgan boʻlishi mumkin) va arzonlashtirish
  function insights(db) {
    db = db || load();
    const t = now(), out = [];
    const byP = {};
    db.ev.forEach((e) => { if (!db.p[e.p] || db.p[e.p].del) return; (byP[e.p] = byP[e.p] || []).push(e); });
    Object.keys(byP).forEach((pid) => {
      const p = db.p[pid], E = byP[pid];
      // 5) shubha: skanerdan chiqib olib tashlangan, qidiruvda ochilib boshqasi tanlangan, «xato tovar» tugmasi — oxirgi 7 kun
      const S = E.filter((e) => (e.t === 'sx' || e.t === 'qx' || e.t === 'wr') && t - e.at <= 7 * DAY);
      const score = S.reduce((a, e) => a + (e.t === 'wr' ? 2 : 1), 0);
      const key = 'sus:' + pid;
      if (score >= 3 && !(db.ok[key] && db.ok[key] > Math.max.apply(null, S.map((e) => e.at)))) {
        const alts = {};
        S.forEach((e) => { if (e.alt) alts[e.alt] = (alts[e.alt] || 0) + 1; });
        const top = Object.keys(alts).sort((a, b) => alts[b] - alts[a])[0];
        const ap = top && db.p[top];
        const nS = S.filter((e) => e.t === 'sx').length, nQ = S.filter((e) => e.t === 'qx').length, nW = S.filter((e) => e.t === 'wr').length;
        const why = [];
        if (nS) why.push('skanerdan chiqib ' + nS + ' marta savatdan olib tashlandi');
        if (nQ) why.push('qidiruvda ' + nQ + ' marta ochilib, boshqasi tanlandi');
        if (nW) why.push('«Xato tovar» ' + nW + ' marta bosildi');
        let fix, act;
        if (nS >= nQ && p.bc) { fix = 'Shtrix-kod ' + p.bc + ' notoʻgʻri biriktirilgan boʻlishi mumkin' + (ap ? ' — koʻpincha «' + ap.name + '» sotilgan. Qadoqdagi kodni tekshiring.' : '.'); act = 'bc'; }
        else if (nS >= nQ) { fix = 'Skanerlangan kod boshqa mahsulotniki boʻlishi mumkin' + (ap ? ' — koʻpincha «' + ap.name + '».' : '.'); act = 'bc'; }
        else { fix = 'Nomi, rasmi yoki narxi chalkash boʻlishi mumkin' + (ap ? ' — xaridor koʻpincha «' + ap.name + '» ni tanlagan. Nomini aniqlashtiring yoki rasm qoʻying.' : '.'); act = 'name'; }
        const notes = S.filter((e) => e.note).map((e) => e.note);
        out.push({ key: key, kind: 'sus', pid: pid, alt: top || '', sev: score >= 5 ? 2 : 1, at: Math.max.apply(null, S.map((e) => e.at)),
          title: p.name, head: 'Maʼlumot xatosi gumoni', text: why.join(', ') + ' (7 kunda).', fix: fix + (notes.length ? ' Sotuvchi izohi: «' + notes[notes.length - 1] + '».' : ''), act: act, n: S.length, demo: S.some((e) => e.demo) });
      }
      // 6) arzonlashtirish: oxirgi 30 kunda narx savatda tushirilgan
      const D = E.filter((e) => e.t === 'pd' && t - e.at <= 30 * DAY);
      const dkey = 'disc:' + pid;
      if (D.length >= 3 && !(db.ok[dkey] && db.ok[dkey] > Math.max.apply(null, D.map((e) => e.at)))) {
        const avgTo = D.reduce((a, e) => a + e.to, 0) / D.length;
        const avgFrom = D.reduce((a, e) => a + e.from, 0) / D.length;
        const pct = Math.round(100 * (1 - avgTo / Math.max(1, avgFrom)));
        const sellers = {}, custs = {}, whys = {};
        D.forEach((e) => { sellers[e.by] = (sellers[e.by] || 0) + 1; if (e.cust) custs[e.cust] = (custs[e.cust] || 0) + 1; whys[e.why || 'boshqa'] = (whys[e.why || 'boshqa'] || 0) + 1; });
        const topS = Object.keys(sellers).sort((a, b) => sellers[b] - sellers[a])[0];
        const topC = Object.keys(custs).sort((a, b) => custs[b] - custs[a])[0];
        const below = D.filter((e) => p.cost && e.to < p.cost).length;
        const qAvg = D.reduce((a, e) => a + (+e.q || 1), 0) / D.length;
        const med = D.map((e) => e.to).sort((a, b) => a - b)[Math.floor(D.length / 2)];
        let cause, fix, act, val = 0;
        const cu = topC ? CU.find((c) => c.id === topC) : null;
        if (below) { cause = below + ' marta tannarxdan (' + fmt(p.cost) + ') past sotilgan'; fix = 'Minimal narx qoʻying: sotuvchi undan pastga tushirolmaydi, faqat egasi ruxsat beradi.'; act = 'floor'; val = Math.ceil(p.cost * 1.03 / 100) * 100; }
        else if (topC && custs[topC] / D.length >= 0.6) { cause = 'asosan bitta mijoz uchun: ' + (cu ? cu.name + ' (' + cu.typ.toLowerCase() + ')' : topC); fix = 'Shu mijozga alohida «usta narxi» belgilang — narx har safar qoʻlda tushirilmaydi, hisobotda ham koʻrinadi.'; act = 'cust'; val = Math.round(avgTo / 100) * 100; }
        else if (qAvg >= 10 || (whys.ulgurji || 0) / D.length >= 0.5) { cause = 'koʻp miqdorda olinganda (oʻrtacha ' + dec(qAvg) + ' ' + p.unit + ')'; fix = 'Ulgurji narx kiriting: masalan ' + Math.max(5, Math.round(qAvg)) + ' ' + p.unit + ' dan — ' + fmt(med) + ' soʻm.'; act = 'whole'; val = med; }
        else if (Object.keys(sellers).length >= 2) { cause = Object.keys(sellers).length + ' xil sotuvchi tushirgan — narx bozordan baland boʻlishi mumkin'; fix = 'Narxni ' + fmt(Math.round(med / 100) * 100) + ' soʻm atrofiga tushirishni koʻrib chiqing yoki taʼminotchidan arzonroq oling.'; act = 'price'; val = Math.round(med / 100) * 100; }
        else if (p.idle >= 30) { cause = 'mahsulot sekin sotiladi (' + p.idle + ' kun harakatsiz)'; fix = 'Rejali aksiya qiling: narxni bir marta tushirib, qoldiqni tezroq sotish yaxshiroq.'; act = 'price'; val = Math.round(med / 100) * 100; }
        else { cause = 'asosan ' + topS + ' tushirgan (' + sellers[topS] + ' marta)'; fix = topS + ' uchun chegirma chegarasini belgilang (masalan 3%), kattasi egasi tasdigʻi bilan.'; act = 'limit'; val = 3; }
        out.push({ key: dkey, kind: 'disc', pid: pid, sev: below ? 2 : 1, at: Math.max.apply(null, D.map((e) => e.at)), title: p.name, head: 'Koʻp arzonlashtirilmoqda',
          text: '30 kunda ' + D.length + ' marta narxi tushirib sotildi, oʻrtacha −' + pct + '% (' + fmt(avgFrom) + ' → ' + fmt(avgTo) + '). Sabab: ' + cause + '.', fix: fix, act: act, val: val, cust: topC || '', seller: topS, n: D.length, demo: D.some((e) => e.demo) });
      }
    });
    out.sort((a, b) => b.sev - a.sev || b.at - a.at);
    return out;
  }
  function dismiss(db, key) { db.ok[key] = now(); }

  // ---------------------------------------------------------------- qaysi kartochka ochiladi
  function pick(id, from) { io.set(PICK, JSON.stringify({ id: id, from: from || '' })); }
  const bir0 = () => (HAQ ? (list()[0] || { id: '' }).id : 'P001');
  function picked() { try { const o = JSON.parse(io.get(PICK) || 'null'); return o && o.id ? o : { id: bir0(), from: '' }; } catch (e) { return { id: bir0(), from: '' }; } }

  const API = {
    KEY, CA, CU, PFX, SUP, TPL, VIL, MADE, UNITS, KINDS, BCOL, SEV, MON, DAY,
    fmt, num, norm, dec, rq, pad, day, hm, when, ean, eanOk,
    load, save, upd, on, reset, emit, img, setImg, readImage,
    bcol: (db, bid) => { const i = (db || load()).br.findIndex((b) => b.id === bid); return BCOL[(i < 0 ? 0 : i) % BCOL.length]; },
    branches, bname, list, prod, lead, bs, calc, carried, state, worst, create, copy, group, ungroup, addBranch, ev, hist, rcn, findBarcode, artikul,
    insights, dismiss, pick, picked, haq, HAQ, ochil, dokon, dokonYoz, hisobsiz, kunlik, haqqa, qaytsin, namunalar, tegilgan,
    vilName: (c) => { const v = VIL.find((x) => x[0] === String(c).slice(0, 4)); return v ? v[1] : ''; },
    madeName: (c) => { const v = MADE.find((x) => x[0] === c); return v ? v[1] : c || ''; }
  };
  if (W) { if (!W.qoDB) W.qoDB = API; (W.qoDBs = W.qoDBs || []).push(API); if (W.QOAmal && W.QOAmal.royxatlar) W.QOAmal.royxatlar(); }
  return API;
})();
/*qo-db:end*/
return { QDB };
};
F["d9481ada3d"] = function () {
/*qo-huquq:begin v1 — lavozimlar va huquqlar katalogi. Ilova oynalari, sinxron moduli va server bitta shu fayldan oʻqiydi.
  Xodim:    db.staff[id] = {id, name, phone, uid, col, st:'new'|'on'|'off', at, up}
  Tayinlov: db.asg[id]   = {id, staff, br:<filial id>|'*', role, perms, term, on:1|0, at, up, by}
            perms — faqat tavsiyadan farqi: {kalit: true|false|son}; vaqtinchalik boʻlsa {kalit: {v: qiymat, to: vaqt}}
            term  — {k:'always'} | {k:'until', from, to} | {k:'days', days:[1..7], from, to} (1 = dushanba) | {k:'shift'}
  Smena:    db.shift[id] = {id, staff, asg, br, from, to:0, dev}
  Smenasiz ishlash (1.3.10): filialga umumiy — db.br[i].smz = 1; xodimga alohida istisno — db.asg[id].smz = 1 (smenasiz) | 2 (smena bilan), yoʻq — filialdagidek.
            0 yozilmaydi: sinxronda «0» va «yoʻq» bir xil (yadro.js, teng)*/
const QH = (function () {
  // doʻkonga ulangan qurilmada vaqt server soati boʻyicha: telefon soati notoʻgʻri boʻlsa ham muddat va smena adashmaydi
  const hozir = () => { try { const q = typeof window !== 'undefined' && window.QSync; if (q && q.ulangan && q.ulangan()) return q.soat(); } catch (e) { /* yoʻq */ } return Date.now(); };
  const MAX = 1e12;           // «chegarasiz» son
  const TZ = 5 * 3600e3;      // Oʻzbekiston vaqti (UTC+5, yozgi vaqt yoʻq): server va qurilma bir xil kunni hisoblaydi

  const LAVOZIM = [
    { k: 'egasi', nom: 'Egasi', izoh: 'Hamma filial, hamma huquq', col: '#0F7C86' },
    { k: 'filial', nom: 'Filial boshqaruvchisi', izoh: 'Oʻz filialida savdo, ombor, xodimlar natijasi', col: '#1C4489' },
    { k: 'sotuvchi', nom: 'Sotuvchi', izoh: 'Roʻyxat tuzadi, sotadi, mijoz bilan ishlaydi', col: '#167F55' },
    { k: 'kassir', nom: 'Kassir', izoh: 'Tayyor roʻyxat boʻyicha pul oladi, chek beradi', col: '#B0337F' },
    { k: 'omborchi', nom: 'Omborchi', izoh: 'Qabul, berish, sanoq, kam qolgan tovarlar', col: '#7C6A4A' },
    { k: 'taminotchi', nom: 'Taʼminotchi', izoh: 'Buyurtma roʻyxati va yetkazib beruvchilar bilan ishlaydi', col: '#B45309' },
    { k: 'hisobchi', nom: 'Hisobchi', izoh: 'Hisobot, toʻlov va qarzlarni koʻradi, sotmaydi', col: '#45309A' },
    { k: 'yordamchi', nom: 'Yordamchi', izoh: 'Roʻyxatga yozadi, sanashda yordam beradi', col: '#46607E' }
  ];

  const GURUH = [
    ['savdo', 'Savdo va kassa'], ['narx', 'Narx va chegirma'], ['mijoz', 'Mijoz va nasiya'], ['ombor', 'Ombor'],
    ['xarid', 'Buyurtma va taʼminot'], ['katalog', 'Mahsulot kartochkasi'], ['hisobot', 'Hisobot'], ['boshqaruv', 'Boshqaruv']
  ];

  // tur: 'ha' — ha/yoʻq, 'son' — chegara (0 = yoʻq). joyida:1 — faqat smena ochilgan joyda (naqd pul, tovar qabul qilish va berish, sanoq).
  // qadam: huquq oynasida taklif qilinadigan chegaralar. qol: N — chegara qoʻlda ham yoziladi, koʻpi bilan N xonali butun son (dastur egasi, 28-dekabr 2026: chegirma chegarasi).
  // t: tavsiya, lavozimlar tartibida: egasi, filial, sotuvchi, kassir, omborchi, taminotchi, hisobchi, yordamchi.
  // xavf: shu huquq tavsiyada yoʻq lavozimga berilsa chiqadigan izoh. yum: shu lavozimga berish odatiy hol, izoh faqat eslatadi (jiddiy ogohlantirish emas).
  const HUQUQ = [
    { k: 'royxat', g: 'savdo', nom: 'Xaridor roʻyxatini tuzish', izoh: 'Bir yoki bir necha xaridor roʻyxatini yozadi va kassaga yuboradi', tur: 'ha', t: [1, 1, 1, 1, 1, 0, 0, 1], xavf: 'Bu lavozim odatda xaridor bilan ishlamaydi.' },
    { k: 'sotuv', g: 'savdo', nom: 'Sotish va chek', izoh: 'Toʻlovni oladi, chek beradi, qoldiq kamayadi', tur: 'ha', joyida: 1, t: [1, 1, 1, 1, 0, 0, 0, 0], xavf: 'Pul bilan ishlaydigan odam koʻpaysa, kamomadda kim javobgarligi noaniq qoladi.' },
    { k: 'kassa', g: 'savdo', nom: 'Kassani ochish va yopish', izoh: 'Smenadagi naqd pulni sanaydi va topshiradi', tur: 'ha', joyida: 1, t: [1, 1, 1, 1, 0, 0, 0, 0], xavf: 'Kassa bitta odamga biriktirilgani maʼqul.' },
    { k: 'qaytarish', g: 'savdo', nom: 'Tovarni qaytarib olish', izoh: 'Shu summagacha oʻzi qaytaradi, kattasi tasdiq bilan', tur: 'son', birlik: 'soʻm', qadam: [0, 100000, 200000, 500000, 1000000], joyida: 1, t: [MAX, 200000, 0, 0, 0, 0, 0, 0], xavf: 'Soxta qaytarish orqali kassadan pul chiqib ketishi mumkin.' },
    { k: 'bekor', g: 'savdo', nom: 'Chekni bekor qilish', izoh: 'Sotilgan chekni butunlay bekor qiladi', tur: 'ha', joyida: 1, t: [1, 1, 0, 0, 0, 0, 0, 0], xavf: 'Pul olinib, chek keyin bekor qilinsa, sotuv hisobotda koʻrinmaydi.' },
    { k: 'ijara', g: 'savdo', nom: 'Ijaraga berish va qaytarib olish', izoh: 'Asbob va lesani beradi, qaytarib oladi, ijara puli va garovni oladi', tur: 'ha', joyida: 1, t: [1, 1, 1, 1, 0, 0, 0, 0], xavf: 'Ijara puli va garov ham kassaga tushadi: kim olgani aniq boʻlsin.' },

    { k: 'chegirma', g: 'narx', nom: 'Chegirma berish', izoh: 'Shu foizgacha oʻzi tushiradi, kattasi tasdiq bilan', tur: 'son', birlik: '%', qadam: [0, 3, 5, 10, 15, 20], qol: 2, t: [100, 5, 3, 0, 0, 0, 0, 0], xavf: 'Bu lavozim odatda narx kelishmaydi.' },
    { k: 'minnarx', g: 'narx', nom: 'Minimal narxdan past sotish', izoh: 'Kartochkadagi minimal narx toʻsmaydi', tur: 'ha', t: [1, 0, 0, 0, 0, 0, 0, 0], xavf: 'Tovar tannarxidan past, zarariga sotilishi mumkin.' },
    { k: 'narx', g: 'narx', nom: 'Sotuv narxini oʻzgartirish', izoh: 'Kartochkadagi asosiy, ulgurji va minimal narx', tur: 'ha', t: [1, 0, 0, 0, 0, 0, 0, 0], xavf: 'Narx hamma filialda birdan oʻzgaradi.' },

    { k: 'mijoz', g: 'mijoz', nom: 'Mijozlar bilan ishlash', izoh: 'Mijozlarni koʻradi, yangisini qoʻshadi', tur: 'ha', t: [1, 1, 1, 1, 0, 0, 1, 0], xavf: 'Mijozlar telefon raqami va qarzi koʻrinadi.' },
    { k: 'nasiya', g: 'mijoz', nom: 'Nasiyaga sotish', izoh: 'Shu summagacha oʻzi beradi, kattasi tasdiq bilan', tur: 'son', birlik: 'soʻm', qadam: [0, 500000, 1000000, 2000000, 5000000], t: [MAX, 2000000, 500000, 0, 0, 0, 0, 0], xavf: 'Qaytmagan qarz uchun kim javob berishi noaniq qoladi.' },
    { k: 'qarz', g: 'mijoz', nom: 'Qarz toʻlovini olish', izoh: 'Mijoz qaytargan pulni qabul qiladi', tur: 'ha', joyida: 1, t: [1, 1, 1, 1, 0, 0, 0, 0], xavf: 'Olingan pul yozilmay qolishi mumkin.' },
    { k: 'limit', g: 'mijoz', nom: 'Mijoz limitini oʻzgartirish', izoh: 'Kimga qancha nasiya mumkinligini belgilaydi', tur: 'ha', t: [1, 0, 0, 0, 0, 0, 0, 0], xavf: 'Limit oshsa, qarz ham oshadi.' },

    { k: 'qoldiq', g: 'ombor', nom: 'Qoldiqni koʻrish', izoh: 'Oʻz filialida nima va qancha borligi', tur: 'ha', t: [1, 1, 1, 1, 1, 1, 1, 1], xavf: '' },
    { k: 'qoldiq2', g: 'ombor', nom: 'Boshqa filial qoldigʻini koʻrish', izoh: 'Mijozga «boshqa filialda bor» deyish uchun', tur: 'ha', t: [1, 1, 1, 0, 1, 1, 1, 0], xavf: 'Hamma filialdagi zaxira hajmi koʻrinadi.' },
    { k: 'qabul', g: 'ombor', nom: 'Tovarni qabul qilish', izoh: 'Kelgan tovarni sanab, kirim qiladi', tur: 'ha', joyida: 1, t: [1, 1, 0, 0, 1, 0, 0, 0], xavf: 'Kelmagan tovar qabul qilingan deb yozilishi mumkin.' },
    { k: 'berish', g: 'ombor', nom: 'Tovarni berish va joʻnatish', izoh: 'Ombordan chiqaradi, boshqa filialga joʻnatadi', tur: 'ha', joyida: 1, t: [1, 1, 0, 0, 1, 0, 0, 0], xavf: 'Tovar cheksiz chiqib ketishi mumkin.' },
    { k: 'kochirish', g: 'ombor', nom: 'Koʻchirishni soʻrash', izoh: 'Boshqa filialdan tovar soʻraydi, masofadan ham mumkin', tur: 'ha', t: [1, 1, 1, 0, 1, 1, 0, 0], xavf: '' },
    { k: 'sanoq', g: 'ombor', nom: 'Sanoq oʻtkazish', izoh: 'Tovarni sanab, haqiqiy qoldiqni yozadi', tur: 'ha', joyida: 1, t: [1, 1, 0, 0, 1, 0, 0, 1], xavf: 'Sanoqni tovar bilan ishlamaydigan odam oʻtkazsa, xato koʻp boʻladi.' },
    { k: 'sanoqok', g: 'ombor', nom: 'Sanoq farqini tasdiqlash', izoh: 'Kam yoki ortiq chiqqan tovarni hisobga oladi', tur: 'ha', t: [1, 0, 0, 0, 0, 0, 0, 0], xavf: 'Kamomadni egasi bilmay qolishi mumkin.' },
    { k: 'hisobdan', g: 'ombor', nom: 'Hisobdan chiqarish', izoh: 'Singan, yaroqsiz tovarni qoldiqdan oladi', tur: 'ha', joyida: 1, t: [1, 0, 0, 0, 0, 0, 0, 0], xavf: 'Yaxshi tovar «yaroqsiz» deb chiqarilishi mumkin.' },
    { k: 'qoida', g: 'ombor', nom: 'Zaxira qoidalari', izoh: 'Ehtiyot zaxira, buyurtma chegarasi, tovar joyi', tur: 'ha', t: [1, 1, 0, 0, 1, 1, 0, 0], xavf: 'Chegara xato qoʻyilsa, tovar tugab qoladi yoki ortiqcha olinadi.' },

    { k: 'buyurtma', g: 'xarid', nom: 'Buyurtma roʻyxatini tuzish', izoh: 'Yetishmayotgan tovarlarni yozadi, masofadan ham mumkin', tur: 'ha', t: [1, 1, 1, 0, 1, 1, 0, 1], xavf: '' },
    { k: 'buyurtmaok', g: 'xarid', nom: 'Buyurtmani tasdiqlash', izoh: 'Shu summagacha oʻzi yuboradi, kattasi egasiga', tur: 'son', birlik: 'soʻm', qadam: [0, 3000000, 5000000, 10000000, 30000000], t: [MAX, 3000000, 0, 0, 0, 10000000, 0, 0], xavf: 'Kerak boʻlmagan tovarga pul ketishi mumkin.' },
    { k: 'taminot', g: 'xarid', nom: 'Taʼminotchilar va ularning narxi', izoh: 'Kimdan qancha narxda olinishi', tur: 'ha', t: [1, 0, 0, 0, 0, 1, 1, 0], xavf: 'Xarid narxi raqobatchiga yetib borishi mumkin.' },
    { k: 'tolov', g: 'xarid', nom: 'Taʼminotchiga toʻlash', izoh: 'Toʻlovni oʻtkazadi va yozadi', tur: 'ha', t: [1, 0, 0, 0, 0, 0, 1, 0], xavf: 'Pul chiqimi bitta odamga bogʻlanib qoladi.' },

    { k: 'yangi', g: 'katalog', nom: 'Yangi mahsulot qoʻshish', izoh: 'Kelgan yangi tovarga kartochka ochadi', tur: 'ha', t: [1, 1, 0, 0, 1, 1, 0, 0], xavf: 'Bir tovar ikki marta kiritilishi mumkin.' },
    { k: 'katalog', g: 'katalog', nom: 'Kartochkani tahrirlash', izoh: 'Nomi, rasmi, xususiyatlari, shtrix-kodi', tur: 'ha', t: [1, 0, 0, 0, 0, 0, 0, 0], xavf: 'Nom yoki shtrix-kod xato oʻzgarsa, kassada boshqa tovar chiqadi.' },
    { k: 'ochirish', g: 'katalog', nom: 'Mahsulotni oʻchirish', izoh: 'Katalogdan olib tashlaydi, keyin tiklasa boʻladi', tur: 'ha', t: [1, 0, 0, 0, 0, 0, 0, 0], xavf: 'Tovar sotuvda koʻrinmay qoladi.' },

    { k: 'tannarx', g: 'hisobot', nom: 'Tannarx va foydani koʻrish', izoh: 'Kelish narxi, ustama, sof foyda', tur: 'ha', t: [1, 0, 0, 0, 0, 1, 1, 0], xavf: 'Foydangiz va kelish narxi xodimga, u orqali boshqalarga maʼlum boʻladi.' },
    { k: 'hisobot', g: 'hisobot', nom: 'Hisobotni koʻrish', izoh: 'Filialning savdosi va qoldigʻi boʻyicha', tur: 'ha', t: [1, 1, 0, 0, 0, 0, 1, 0], xavf: 'Doʻkonning kunlik tushumi koʻrinadi.' },
    { k: 'natija', g: 'hisobot', nom: 'Xodimlar natijasini koʻrish', izoh: 'Kim qancha sotgani, ish vaqti', tur: 'ha', t: [1, 1, 0, 0, 0, 0, 1, 0], xavf: 'Hamkasblarining ishi va ish haqi koʻrinadi.' },
    { k: 'eksport', g: 'hisobot', nom: 'Maʼlumotni faylga chiqarish', izoh: 'Excel yoki zaxira nusxa', tur: 'ha', t: [1, 0, 0, 0, 0, 0, 1, 0], xavf: 'Butun baza (narxlar, mijozlar) bitta faylda chiqib ketishi mumkin.' },

    { k: 'tasdiq', g: 'boshqaruv', nom: 'Soʻrovlarni tasdiqlash', izoh: 'Chegirma, nasiya, qaytarish soʻroviga oʻz chegarasida javob beradi', tur: 'ha', t: [1, 1, 0, 0, 0, 0, 0, 0], xavf: 'Oʻzining soʻrovini oʻzi tasdiqlashi mumkin.' },
    { k: 'xodim', g: 'boshqaruv', nom: 'Xodim qoʻshish va huquq berish', izoh: 'Faqat oʻzida bor huquqni bera oladi', tur: 'ha', t: [1, 0, 0, 0, 0, 0, 0, 0], xavf: 'Bu odam boshqalarga doʻkoningizga kirish ochib bera oladi.' },
    { k: 'smenasizok', g: 'boshqaruv', nom: 'Smenasiz ishlashga ruxsat berish', izoh: 'Filialda yoki bitta xodimga smena ochmasdan ishlashni yoqadi va oʻchiradi', tur: 'ha', t: [1, 0, 0, 0, 0, 0, 0, 0], yum: 'filial', xavf: 'Smena ochilmasa, kun oxirida kassadagi pulni sanash va topshirish shart boʻlmaydi.' },
    { k: 'sozlama', g: 'boshqaruv', nom: 'Doʻkon sozlamalari', izoh: 'Filiallar, toʻlov turlari, chek, bildirishnoma', tur: 'ha', t: [1, 0, 0, 0, 0, 0, 0, 0], xavf: 'Sozlama hamma qurilmada oʻzgaradi.' },
    { k: 'masofadan', g: 'boshqaruv', nom: 'Istisno: joyidagi ishni masofadan qilish', izoh: 'Naqd pul, qabul, berish va sanoqni smenasiz, boshqa joydan ham bajaradi', tur: 'ha', t: [1, 0, 0, 0, 0, 0, 0, 0], xavf: 'Pul yoki tovarni koʻrmasdan tasdiqlash xato va suiisteʼmolga yoʻl ochadi.' }
  ];

  // bitta joyda bitta odamda birga boʻlsa xavfli juftliklar; ikkinchi element — son boʻlsa, shundan kattasi xavfli
  const JUFT = [
    ['qabul', 'sanoqok', 'Tovarni oʻzi qabul qiladi va sanoq farqini oʻzi tasdiqlaydi: kamomad bilinmay qoladi.', 'Farqni tasdiqlashni boshqa odamga qoldiring.'],
    ['sanoq', 'sanoqok', 'Oʻzi sanaydi va farqni oʻzi tasdiqlaydi: xato yoki kamomad tekshirilmaydi.', 'Sanash va tasdiqlashni ikki kishiga boʻling.'],
    ['sotuv', 'hisobdan', 'Tovarni sotib, qoldiqdan «yaroqsiz» deb chiqarishi mumkin.', 'Hisobdan chiqarishni egasi yoki omborchiga bering.'],
    ['berish', 'hisobdan', 'Tovarni chiqarib, izini hisobdan chiqarish bilan yopishi mumkin.', 'Hisobdan chiqarishni egasida qoldiring.'],
    ['buyurtmaok', 'qabul', 'Oʻzi buyurtma beradi, oʻzi qabul qiladi: kelmagan tovarga pul toʻlanishi mumkin.', 'Qabulni boshqa xodimga bering yoki buyurtma chegarasini kamaytiring.', 5000000],
    ['buyurtmaok', 'tolov', 'Oʻzi buyurtma beradi va oʻzi toʻlaydi.', 'Toʻlovni hisobchi yoki egasi qilsin.', 0],
    ['nasiya', 'limit', 'Nasiya beradi va limitni oʻzi oshiradi: qarz nazoratsiz koʻpayishi mumkin.', 'Limitni faqat egasi oʻzgartirsin.', 0],
    ['sotuv', 'qaytarish', 'Oʻzi sotadi va katta summani oʻzi qaytaradi: soxta qaytarish xavfi bor.', 'Qaytarish chegarasini 200 000 soʻmgacha tushiring.', 0, 500000],
    ['sotuv', 'bekor', 'Pulni olib, chekni oʻzi bekor qilishi mumkin.', 'Bekor qilishni boshqaruvchi yoki egasiga qoldiring.'],
    ['tannarx', 'eksport', 'Tannarx va butun bazani faylda olib chiqishi mumkin.', 'Faylga chiqarishni oʻchirib qoʻying.']
  ];
  // bir huquq ikkinchisisiz ishlamaydi
  const KERAK = [
    ['chegirma', ['sotuv', 'royxat'], 'Chegirma berish uchun roʻyxat tuzish yoki sotish huquqi ham kerak.'],
    ['minnarx', ['sotuv', 'royxat'], 'Minimal narxdan past sotish uchun sotish huquqi ham kerak.'],
    ['nasiya', ['sotuv'], 'Nasiyaga sotish uchun sotish huquqi ham kerak.'],
    ['nasiya', ['mijoz'], 'Nasiya mijozga yoziladi: «Mijozlar bilan ishlash» ham yoqilsin.'],
    ['qaytarish', ['sotuv'], 'Qaytarib olish uchun sotish huquqi ham kerak.'],
    ['bekor', ['sotuv'], 'Chekni bekor qilish uchun sotish huquqi ham kerak.'],
    ['buyurtmaok', ['buyurtma'], 'Buyurtmani tasdiqlash uchun buyurtma tuzish huquqi ham kerak.'],
    ['sanoqok', ['qoldiq'], 'Sanoq farqini koʻrish uchun qoldiqni koʻrish huquqi kerak.']
  ];
  // lavozimning oʻzagi: shusiz lavozim maʼnosini yoʻqotadi → boshqa lavozim taklif qilinadi
  const OZAK = { filial: ['sotuv', 'yordamchi'], sotuvchi: ['sotuv', 'yordamchi'], kassir: ['sotuv', 'yordamchi'], omborchi: ['qabul', 'yordamchi'], taminotchi: ['buyurtma', 'yordamchi'], hisobchi: ['hisobot', 'yordamchi'], yordamchi: ['royxat', ''] };

  const LI = {}, HI = {};
  LAVOZIM.forEach((x, i) => { LI[x.k] = i; });
  HUQUQ.forEach((h) => { HI[h.k] = h; if (!h.joyida) h.joyida = 0; });
  const fmt = (n) => Math.round(+n || 0).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  const rol = (k) => (k === 'yakka' ? 'egasi' : k);
  const lavozim = (k) => LAVOZIM[LI[rol(k)]] || null;
  const huquq = (k) => HI[k] || null;
  const egami = (a) => !!a && rol(a.role) === 'egasi';
  const bor = (v) => v === true || (typeof v === 'number' && v > 0);

  // ---------------------------------------------------------------- tavsiya va farq
  function tavsiya(role) {
    const i = LI[rol(role)], out = {};
    HUQUQ.forEach((h) => { const v = i === undefined ? 0 : h.t[i]; out[h.k] = h.tur === 'son' ? v : !!v; });
    return out;
  }
  function toza(h, v) {      // qiymatni turiga keltiradi; notoʻgʻri boʻlsa undefined
    if (h.tur === 'son') { const n = v === true ? h.t[0] : +v; return isFinite(n) && n >= 0 ? Math.min(n, h.t[0]) : undefined; }
    return typeof v === 'boolean' ? v : (v === 1 || v === 0 ? !!v : undefined);
  }
  // tayinlovning amaldagi huquqlari: tavsiya + farq; muddati oʻtgan vaqtinchalik huquq hisobga olinmaydi
  function yigma(a, now) {
    const out = tavsiya(a && a.role);
    if (!a || egami(a)) return out;
    const t = now || hozir(), P = a.perms || {};
    Object.keys(P).forEach((k) => {
      const h = HI[k];
      if (!h) return;
      let v = P[k];
      if (v && typeof v === 'object') { if (v.to && v.to < t) return; v = v.v; }
      v = toza(h, v);
      if (v !== undefined) out[k] = v;
    });
    return out;
  }
  // toʻliq jadvaldan faqat farqni oladi (saqlash uchun)
  function farq(role, full) {
    const t = tavsiya(role), out = {};
    HUQUQ.forEach((h) => {
      let v = full ? full[h.k] : undefined;
      if (v === undefined || v === null) return;
      if (typeof v === 'object') { const z = toza(h, v.v); if (z !== undefined && (z !== t[h.k] || v.to)) out[h.k] = v.to ? { v: z, to: +v.to } : z; return; }
      v = toza(h, v);
      if (v !== undefined && v !== t[h.k]) out[h.k] = v;
    });
    return out;
  }

  // ---------------------------------------------------------------- muddat
  const kun = (now) => ((new Date(now + TZ).getUTCDay() + 6) % 7) + 1;   // 1 = dushanba … 7 = yakshanba
  // tayinlov hozir amaldami: {ok, why}
  function amalda(a, now, smena) {
    const t = now || hozir();
    if (!a) return { ok: false, why: 'yoq' };
    if (!a.on) return { ok: false, why: 'ochiq' };        // qoʻlda oʻchirilgan
    const m = a.term || { k: 'always' };
    if (m.from && t < m.from) return { ok: false, why: 'erta' };
    if (m.to && t > m.to) return { ok: false, why: 'tugagan' };
    if (m.k === 'days' && (m.days || []).indexOf(kun(t)) < 0) return { ok: false, why: 'kun' };
    if (m.k === 'shift' && +a.smz !== 1 && !(smena && !smena.to && (a.br === '*' || smena.br === a.br))) return { ok: false, why: 'smena' };          // smz: 1 — shu xodimga smenasiz ishlash alohida yoqilgan
    return { ok: true, why: '' };
  }
  const KUNLAR = ['', 'dushanba', 'seshanba', 'chorshanba', 'payshanba', 'juma', 'shanba', 'yakshanba'];
  const OY = ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avgust', 'sentabr', 'oktabr', 'noyabr', 'dekabr'];
  const sana = (t) => { const d = new Date(t + TZ); return d.getUTCDate() + '-' + OY[d.getUTCMonth()]; };
  function muddat(m) {
    if (!m || m.k === 'always') return 'doimiy';
    if (m.k === 'shift') return 'faqat smena vaqtida';
    if (m.k === 'days') { const d = (m.days || []).slice().sort(); return (d.length === 7 ? 'har kuni' : 'faqat ' + d.map((x) => KUNLAR[x]).join(', ')) + (m.to ? ', ' + sana(m.to) + 'gacha' : ''); }
    return m.to ? sana(m.to) + 'gacha' : 'doimiy';
  }

  // ---------------------------------------------------------------- tekshiruv
  const list = (o) => (o ? Object.keys(o).map((k) => o[k]).filter(Boolean) : []);
  const tayinlov = (db, staffId) => list(db && db.asg).filter((a) => a.staff === staffId);
  // xodimning ochiq smenasi (bitta boʻladi)
  function smena(db, staffId) { return list(db && db.shift).filter((s) => s.staff === staffId && !s.to).sort((a, b) => b.from - a.from)[0] || null; }
  const filial = (db, br) => (br && db && db.br && db.br.find ? db.br.find((x) => x.id === br) : null) || null;
  const joy = (db, br) => { const b = filial(db, br); return b ? b.name : 'bu filial'; };

  // ---------------------------------------------------------------- smenasiz ishlash
  const SMZ = 139;            // shu raqamli serverdan boshlab asosiy qurilma smenasiz ishni qabul qiladi (sinxron.js, SRV)
  // asosiy qurilmadagi dastur eski boʻlsa, smenasiz sotuvni u rad etardi: ilova ham eskicha, smena bilan ishlaydi. Serverning oʻz koʻrinishida (view) mahsulotlar yoʻq: u har doim biladi
  const smzBiladi = (db) => { try { const q = typeof window !== 'undefined' && window.QSync; return !(db && db.p && q && q.ulangan && q.ulangan()) || +(db.cfg || {}).srv >= SMZ; } catch (e) { return true; } };
  const smzFilial = (db, br) => { const b = filial(db, br); return !!b && +b.smz === 1 && smzBiladi(db); };          // filialga umumiy
  /* Xodim shu joyda smena ochmasdan ishlaydimi. Tartib: 1) shu filialdagi tayinlovining istisnosi, 2) hamma filialdagi tayinlovining istisnosi, 3) filialning umumiy rejimi.
     Muddati «Smena vaqtida» boʻlgan tayinlov — shaxsiy shart: unga filialning umumiy rejimi taʼsir qilmaydi. br boʻsh — tayinlovi bor joylarning birortasida */
  function smenasiz(db, staffId, br, now) {
    const t = now || hozir(), A = tayinlov(db, staffId).filter((a) => a.on && (!br || a.br === '*' || a.br === br));
    if (!A.length) return false;
    if (!br) return ((db && db.br) || []).some((b) => smenasiz(db, staffId, b.id, t));
    const ish = A.filter((a) => { const w = amalda(a, t, null); return w.ok || w.why === 'smena'; });
    for (const L of [ish.filter((a) => a.br !== '*'), ish.filter((a) => a.br === '*')]) {
      if (L.some((a) => +a.smz === 1)) return smzBiladi(db);
      if (L.some((a) => +a.smz === 2 || (a.term && a.term.k === 'shift'))) return false;
    }
    return ish.length > 0 && smzFilial(db, br);
  }
  const WHY = {
    xodim: () => 'Xodim topilmadi yoki ishdan boʻshatilgan.',
    joy: (d, h, br) => joy(d, br) + ' uchun tayinlov yoʻq.',
    ochiq: () => 'Tayinlov vaqtincha oʻchirilgan.',
    erta: () => 'Tayinlov muddati hali boshlanmagan.',
    tugagan: () => 'Tayinlov muddati tugagan.',
    kun: () => 'Bugun bu joyda ish kuni emas.',
    smena: () => 'Bu tayinlov faqat smena ochiq paytda ishlaydi.',
    huquq: (d, h) => '«' + h.nom + '» huquqi berilmagan.',
    joyida: (d, h, br) => '«' + h.nom + '» faqat joyida: avval ' + joy(d, br) + 'da smena oching.',
    kop: (d, h, br, lim) => 'Chegarangiz ' + fmt(lim) + ' ' + h.birlik + '. Kattasi tasdiq bilan.'
  };
  /* can(db, staffId, kalit, {br, now, shift, val}) → {ok, lim, why, txt, asg}
     br — qaysi filialning ishi (berilmasa: istalgan joyda); shift — ochiq smena (berilmasa db.shift dan olinadi; null — smena yoʻq);
     val — son turidagi huquqda soʻralgan qiymat (masalan chegirma foizi). Bir joyda bir necha tayinlov boʻlsa, huquqlar birlashadi. */
  function can(db, staffId, key, o) {
    o = o || {};
    const h = HI[key], now = o.now || hozir(), br = o.br || '';
    const no = (why, lim) => ({ ok: false, lim: lim || 0, why, txt: WHY[why] ? WHY[why](db, h, br, lim || 0) : '', asg: '' });
    if (!h) return no('huquq');
    const st = db && db.staff && db.staff[staffId];
    if (!st || st.st === 'off') return no('xodim');
    const sm = o.shift !== undefined ? o.shift : smena(db, staffId);
    const mine = tayinlov(db, staffId);
    const near = mine.filter((a) => !br || a.br === '*' || a.br === br);
    if (!near.length) return no('joy');
    let why = '', best = null, far = false;
    near.forEach((a) => {
      const s = amalda(a, now, sm);
      if (!s.ok) { why = why || s.why; return; }
      const P = yigma(a, now), v = P[key];
      if (!bor(v)) return;
      if (h.joyida && !egami(a) && !P.masofadan) {
        const at = br || (a.br === '*' ? '' : a.br);
        if ((!sm || sm.to || (at && sm.br !== at)) && !smenasiz(db, staffId, at, now)) { far = true; return; }
      }
      const n = h.tur === 'son' ? v : 1;
      if (!best || n > best.n) best = { n, a };
    });
    if (!best) return no(far ? 'joyida' : (near.some((a) => amalda(a, now, sm).ok) ? 'huquq' : why || 'huquq'));
    const lim = h.tur === 'son' ? best.n : 0;
    if (h.tur === 'son' && o.val !== undefined && +o.val > lim) return no('kop', lim);
    return { ok: true, lim, why: '', txt: '', asg: best.a.id };
  }

  // ---------------------------------------------------------------- ogohlantirish
  const daraja = (h, v) => (h.tur === 'son' ? (v >= MAX ? 'chegarasiz' : fmt(v) + (h.birlik === '%' ? '%' : ' ' + h.birlik)) : (v ? 'ha' : 'yoʻq'));
  /* ogoh(role, perms, {br, boshqa}) → [{tur, k, sev, txt, fix}]
     perms — farq yoki toʻliq jadval; boshqa — shu xodimning boshqa tayinlovlari (shu joydagisi hisobga olinadi).
     tur: 'mos' — lavozimga mos emas, 'katta' — tavsiyadan ancha katta, 'juft' — xavfli juftlik, 'kerak' — ikkinchi huquq yetishmaydi, 'ozak' — lavozim oʻzagi oʻchirilgan. sev 2 — jiddiy. */
  function ogoh(role, perms, o) {
    o = o || {};
    const out = [], L = lavozim(role);
    if (!L || L.k === 'egasi') return out;
    const T = tavsiya(role), F = yigma({ role, perms: perms || {}, on: 1 }, o.now);
    HUQUQ.forEach((h) => {
      const v = F[h.k], t = T[h.k];
      if (!bor(v)) return;
      if (h.yum === L.k) { out.push({ tur: 'mos', k: h.k, sev: 1, txt: h.xavf, fix: 'Oʻchirish' }); return; }
      if (!bor(t)) { if (h.xavf) out.push({ tur: 'mos', k: h.k, sev: ['sanoqok', 'hisobdan', 'xodim', 'smenasizok', 'eksport', 'masofadan', 'minnarx', 'tannarx', 'narx', 'limit', 'bekor'].indexOf(h.k) >= 0 ? 2 : 1, txt: '«' + h.nom + '» odatda ' + L.nom.toLowerCase() + 'ga berilmaydi. ' + h.xavf, fix: 'Oʻchirish' }); }
      else if (h.tur === 'son' && v > t * 2) out.push({ tur: 'katta', k: h.k, sev: v > t * 4 ? 2 : 1, txt: '«' + h.nom + '»: ' + daraja(h, v) + '. Tavsiya ' + daraja(h, t) + '.', fix: daraja(h, t) + ' qilish' });
    });
    const oz = OZAK[L.k];
    if (oz && !bor(F[oz[0]])) out.push({ tur: 'ozak', k: oz[0], sev: 1, txt: '«' + HI[oz[0]].nom + '» huquqisiz ' + L.nom.toLowerCase() + ' oʻz ishini qila olmaydi.' + (oz[1] ? ' «' + lavozim(oz[1]).nom + '» lavozimi mosroq boʻlishi mumkin.' : ''), fix: 'Yoqish' });
    KERAK.forEach((x) => { if (bor(F[x[0]]) && !x[1].some((k) => bor(F[k])) && !(T[x[0]] === F[x[0]] && x[1].every((k) => T[k] === F[k]))) out.push({ tur: 'kerak', k: x[1][0], sev: 1, txt: x[2], fix: 'Yoqish' }); });
    // juftlik: shu joydagi boshqa tayinlovlar bilan birga
    const U = Object.assign({}, F), own = {};
    (o.boshqa || []).forEach((a) => {
      if (!a || !a.on || egami(a) || !(a.br === '*' || !o.br || o.br === '*' || a.br === o.br)) return;
      const P = yigma(a, o.now);
      HUQUQ.forEach((h) => { const v = P[h.k]; if (bor(v) && (!bor(U[h.k]) || v > U[h.k])) { U[h.k] = v; own[h.k] = a.role; } });
    });
    JUFT.forEach((j) => {
      const a = U[j[0]], b = U[j[1]];
      if (!bor(a) || !bor(b)) return;
      if (typeof a === 'number' && a <= (j[4] || 0)) return;
      if (typeof b === 'number' && b <= (j[5] || 0)) return;
      if (F[j[0]] === T[j[0]] && F[j[1]] === T[j[1]] && !own[j[0]] && !own[j[1]]) return;   // tavsiyaning oʻzi ogohlantirmaydi
      const by = own[j[0]] || own[j[1]];
      out.push({ tur: 'juft', k: own[j[1]] ? j[0] : j[1], sev: 2, txt: (by ? 'Shu joyda ' + lavozim(by).nom.toLowerCase() + ' lavozimi ham bor. ' : '') + j[2], fix: j[3] });
    });
    const seen = {};
    return out.filter((x) => { const id = x.tur + x.k + x.txt; if (seen[id]) return false; seen[id] = 1; return true; }).sort((a, b) => b.sev - a.sev);
  }

  // xodim hozir ishlay oladigan joylar: [{asg, br, role, ok, why}] — «Jomiy · Omborchi» almashtirgichi uchun
  function joylar(db, staffId, now) {
    const sm = smena(db, staffId);
    return tayinlov(db, staffId).map((a) => { const s = amalda(a, now, sm); return { asg: a, br: a.br, role: a.role, ok: s.ok, why: s.why }; });
  }
  // berayotgan odamda yoʻq huquqni berib boʻlmaydi: ortiqcha kalitlar roʻyxati
  function oshiq(db, giverId, a, now) {
    const G = {};
    tayinlov(db, giverId).forEach((x) => { if (!amalda(x, now, smena(db, giverId)).ok || !(x.br === '*' || x.br === a.br)) return; const P = yigma(x, now); HUQUQ.forEach((h) => { const v = P[h.k]; if (bor(v) && (!bor(G[h.k]) || v > G[h.k])) G[h.k] = v; }); });
    const F = yigma(a, now);
    return HUQUQ.filter((h) => bor(F[h.k]) && (!bor(G[h.k]) || (h.tur === 'son' && F[h.k] > G[h.k]))).map((h) => h.k);
  }

  return { v: 1, MAX, LAVOZIM, GURUH, HUQUQ, JUFT, KERAK, KUNLAR, SMZ, lavozim, huquq, tavsiya, yigma, farq, amalda, muddat, smena, smenasiz, smzFilial, smzBiladi, tayinlov, joylar, can, ogoh, oshiq, qiymat: (k, v) => (HI[k] ? daraja(HI[k], v) : ''), bor, kun };
})();
/*qo-huquq:end*/
return { QH };
};
F["5ff1af60b9"] = function () {
const { QDB } = __qoU("b0bb713a94"); const { QH } = __qoU("d9481ada3d"); /*qo-xodim:begin v1 — xodimlar, tayinlovlar (joy + lavozim + huquq + muddat), taklif (QR, havola, kod), PIN, smena, jurnal. QDB va QH ustida ishlaydi.
  Bazadagi yangi maydonlar (eski maʼlumotga faqat qoʻshiladi): db.staff, db.asg, db.shift, db.inv, db.jur.
  Qurilmada qoladi (nusxaga kirmaydi): qo-sess-v1 {staff, br, all} — kim va qaysi joy uchun ishlayapti; qo-pin-v1 — PIN (tuz + hesh); qo-lock-v1 — qulf; qo-joined-v1 {staff} — taklif bilan ulangan xodim qurilmasi.*/
const QX = (() => {
  const W = typeof window !== 'undefined' ? window : {};
  const EGA = 'ega', AEGA = 'a-ega', SESS = 'qo-sess-v1', PINS = 'qo-pin-v1', LOCK = 'qo-lock-v1', JOIN = 'qo-joined-v1', DAY = 864e5, TZ = 5 * 36e5;
  const COLS = ['#167F55', '#2A5DBF', '#B0337F', '#B45309', '#45309A', '#7C6A4A', '#1C4489', '#CC4C97', '#46607E', '#0F7C86'];
  const now = () => { const q = W.QSync; return q && q.ulangan && q.ulangan() ? q.soat() : Date.now(); };
  const rid = (p) => p + now().toString(36) + Math.random().toString(36).slice(2, 6);
  const ls = { get: (k) => { try { return JSON.parse(W.localStorage.getItem(k) || 'null'); } catch (e) { return null; } }, set: (k, v) => { try { if (v === null) W.localStorage.removeItem(k); else W.localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };
  const disk = { get: (k) => { try { return JSON.parse((W.qoDisk ? W.qoDisk.read(k) : W.localStorage.getItem(k)) || 'null'); } catch (e) { return null; } }, set: (k, v) => { try { const s = JSON.stringify(v); if (W.qoDisk) W.qoDisk.write(k, s); else W.localStorage.setItem(k, s); } catch (e) {} } };
  const ping = () => { try { W.dispatchEvent(new CustomEvent('qo-db', { detail: { what: 'sess' } })); } catch (e) {} };

  // ---------------------------------------------------------------- SHA-256 (PIN va tasdiq kodi uchun, internetsiz)
  const SK = (() => { const k = [], f = (x) => ((x - Math.floor(x)) * 4294967296) | 0; let n = 2; while (k.length < 64) { let ok = 1; for (let i = 2; i * i <= n; i++) if (n % i === 0) { ok = 0; break; } if (ok) k.push(f(Math.pow(n, 1 / 3))); n++; } return k; })();
  const SH = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19].map((x) => x | 0);
  function sha(str) {
    const b = []; for (const c of unescape(encodeURIComponent(str))) b.push(c.charCodeAt(0));
    const L = b.length * 8; b.push(0x80); while (b.length % 64 !== 56) b.push(0);
    for (let i = 7; i >= 0; i--) b.push(Math.floor(L / Math.pow(2, 8 * i)) & 255);
    const H = SH.slice(), w = new Array(64), rr = (x, n) => (x >>> n) | (x << (32 - n));
    for (let o = 0; o < b.length; o += 64) {
      for (let i = 0; i < 16; i++) w[i] = (b[o + 4 * i] << 24) | (b[o + 4 * i + 1] << 16) | (b[o + 4 * i + 2] << 8) | b[o + 4 * i + 3];
      for (let i = 16; i < 64; i++) { const x = w[i - 15], y = w[i - 2]; w[i] = (w[i - 16] + (rr(x, 7) ^ rr(x, 18) ^ (x >>> 3)) + w[i - 7] + (rr(y, 17) ^ rr(y, 19) ^ (y >>> 10))) | 0; }
      let [a, c, d, e, f, g, h, j] = [H[0], H[1], H[2], H[3], H[4], H[5], H[6], H[7]];
      for (let i = 0; i < 64; i++) {
        const t1 = (j + (rr(f, 6) ^ rr(f, 11) ^ rr(f, 25)) + ((f & g) ^ (~f & h)) + SK[i] + w[i]) | 0, t2 = ((rr(a, 2) ^ rr(a, 13) ^ rr(a, 22)) + ((a & c) ^ (a & d) ^ (c & d))) | 0;
        j = h; h = g; g = f; f = (e + t1) | 0; e = d; d = c; c = a; a = (t1 + t2) | 0;
      }
      [a, c, d, e, f, g, h, j].forEach((v, i) => { H[i] = (H[i] + v) | 0; });
    }
    return H.map((x) => (x >>> 0).toString(16).padStart(8, '0')).join('');
  }

  // ---------------------------------------------------------------- baza
  function ensure(db) {
    let ch = false;
    if (!db.staff) { db.staff = {}; ch = true; }
    if (!db.asg) { db.asg = {}; ch = true; }
    if (!db.shift) { db.shift = {}; ch = true; }
    if (!db.inv) { db.inv = {}; ch = true; }
    if (!db.jur) { db.jur = []; ch = true; }
    if (!db.staff[EGA]) {
      const t = now();
      db.staff[EGA] = { id: EGA, name: db.me || 'Egasi', phone: '', uid: '', col: '#0F7C86', st: 'on', at: t, up: t };
      db.asg[AEGA] = { id: AEGA, staff: EGA, br: '*', role: 'egasi', perms: {}, term: { k: 'always' }, on: 1, at: t, up: t, by: EGA };
      if (!dev() && !QDB.HAQ) demo(db, t);
      ch = true;
    }
    if (tick(db)) ch = true;
    return ch;
  }
  // namuna xodimlar: oyna boʻsh turmasin; bir bosishda oʻchiriladi, serverga yuborilmaydi
  function demo(db, t) {
    const b = db.br.map((x) => x.id), or = b.indexOf('or') >= 0 ? 'or' : b[0], jm = b.indexOf('jm') >= 0 ? 'jm' : b[1] || b[0];
    [['s-demo1', 'Elmurod', '#167F55', [[or, 'sotuvchi', { k: 'always' }, {}]]],
      ['s-demo2', 'Bobur', '#7C6A4A', [[jm, 'omborchi', { k: 'always' }, {}], [or, 'sotuvchi', { k: 'days', days: [6] }, {}]]],
      ['s-demo3', 'Sherzod', '#1C4489', [[jm, 'filial', { k: 'always' }, {}]]]].forEach(([id, name, col, A], i) => {
      db.staff[id] = { id, name, phone: '', uid: '', col, st: 'on', at: t - (40 - i) * DAY, up: t, demo: 1 };
      A.forEach(([br, role, term, perms], n) => { const a = 'a-demo' + (i + 1) + (n || ''); db.asg[a] = { id: a, staff: id, br, role, perms, term, on: 1, at: t - (40 - i) * DAY, up: t, by: EGA, demo: 1 }; });
    });
  }
  function dropDemo() {
    const db = get(); let n = 0;
    Object.keys(db.staff).forEach((k) => { if (db.staff[k].demo) { delete db.staff[k]; n++; } });
    ['asg', 'shift', 'inv'].forEach((m) => Object.keys(db[m]).forEach((k) => { if (db[m][k].demo || !db.staff[db[m][k].staff]) delete db[m][k]; }));
    QDB.save(db, 'xodim');
    return n;
  }
  // muddati tugagan tayinlov va vaqtinchalik huquqlar: oʻzi oʻchadi, jurnalga yoziladi
  function tick(db) {
    if (W.QSync && W.QSync.ulangan && W.QSync.ulangan()) return false;   // ulangan doʻkonda muddatni server yopadi va jurnalga oʻzi yozadi
    const t = now(); let ch = false;
    Object.keys(db.asg).forEach((k) => {
      const a = db.asg[k], st = db.staff[a.staff];
      if (!st) return;
      if (a.on && a.term && a.term.to && a.term.to < t && a.exp !== a.term.to) { a.exp = a.term.to; push(db, { t: 'muddat', at: a.term.to, by: '', staff: a.staff, asg: a.id, txt: st.name + ': ' + aName(db, a) + ' muddati tugadi, kirish oʻzi yopildi' }); ch = true; }
      Object.keys(a.perms || {}).forEach((h) => { const v = a.perms[h]; if (v && typeof v === 'object' && v.to && v.to < t) { push(db, { t: 'muddat', at: v.to, by: '', staff: a.staff, asg: a.id, txt: st.name + ': «' + (QH.huquq(h) || { nom: h }).nom + '» vaqtinchalik huquqi tugadi' }); delete a.perms[h]; a.up = t; ch = true; } });
    });
    return ch;
  }
  let busy = false;
  function get() {
    const db = QDB.load();
    if (ensure(db) && !busy) { busy = true; setTimeout(() => { busy = false; QDB.save(QDB.load(), 'xodim'); }, 0); }
    return db;
  }
  const act = (fn) => { const db = get(), r = fn(db); QDB.save(db, 'xodim'); return r; };
  const bn = (db, b) => (b === '*' ? 'Hamma filial' : QDB.bname(db, b) || '—');
  const bs = (db, b) => bn(db, b).replace(/ (bozori|bozor|doʻkoni|filiali)$/i, '');
  const rn = (r) => (QH.lavozim(r) || { nom: r }).nom;
  const rs = (r) => (r === 'filial' ? 'Boshqaruvchi' : rn(r));   // tor joylar uchun qisqa nom
  const aName = (db, a) => bs(db, a.br) + ' · ' + rn(a.role);
  // oʻrikzorga, jomiyga — joʻnalish qoʻshimchasi (k, q bilan tugasa -ka, -qa)
  const ga = (s) => s + (/[k]$/i.test(s) ? 'ka' : /[qgʻ]$/i.test(s) && /q$/i.test(s) ? 'qa' : 'ga');

  // ---------------------------------------------------------------- jurnal
  function push(db, o) { db.jur.push(Object.assign({ id: rid('j'), at: now(), by: '' }, o)); if (db.jur.length > 2000) db.jur = db.jur.slice(-2000); }
  const log = (db, t, staff, asg, txt) => push(db, { t, by: meId(db), staff: staff || '', asg: asg || '', txt });

  // ---------------------------------------------------------------- hozirgi foydalanuvchi va joy
  const sess = () => ls.get(SESS) || {};
  const setSess = (o) => { ls.set(SESS, Object.assign({}, sess(), o)); ping(); };
  // qurilma kimniki: sinxron ulangan boʻlsa server aytadi, boʻlmasa taklif bilan ulangan xodim; boʻsh — egasining qurilmasi
  function dev() { const q = W.QSync; try { if (q && q.ulangan && q.ulangan()) return q.holat().staff || ''; } catch (e) {} const j = ls.get(JOIN); return (j && j.staff) || ''; }
  // sessiya boʻlmasa qurilma egasi; ishdan olingan xodim qurilmasi hech qachon egasiga oʻtib ketmaydi
  function meId(db) { const id = sess().staff || dev() || EGA, st = db && db.staff && db.staff[id]; return id === EGA || (st && st.st !== 'off') ? id : ''; }
  const me = (db) => { db = db || get(); return db.staff[meId(db)] || { id: '', name: '—', col: '#667085', st: 'off' }; };
  const owner = (db) => { db = db || get(); const id = meId(db); return !!id && QH.tayinlov(db, id).some((a) => a.on && a.role === 'egasi' && QH.amalda(a).ok); };
  // xodim ishlaydigan joylar; bitta joydagi bir necha lavozim birlashadi
  function places(db, id) {
    const m = {};
    QH.joylar(db, id).forEach((j) => {
      (j.br === '*' ? db.br.map((b) => b.id) : [j.br]).forEach((b) => {
        const o = m[b] || (m[b] = { br: b, name: bn(db, b), short: bs(db, b), asg: [], roles: [], all: [], ok: false, why: '' });
        o.asg.push(j.asg); if (o.all.indexOf(j.role) < 0) o.all.push(j.role);
        if (j.ok) { o.ok = true; o.why = ''; if (o.roles.indexOf(j.role) < 0) o.roles.push(j.role); } else if (!o.ok) o.why = o.why || j.why;
      });
    });
    return db.br.map((b) => m[b.id]).filter(Boolean).map((o) => { const r = (o.roles.length ? o.roles : o.all).map(rs).join(', '); return Object.assign(o, { role: r, label: o.short + ' · ' + r, open: o.ok || o.why === 'smena' }); });
  }
  function here(db) {
    db = db || get();
    const s = sess(), id = meId(db), P = id ? places(db, id) : [];
    const p = P.find((x) => x.br === s.br && x.open) || P.find((x) => x.open) || P[0];
    return (p && db.br.find((b) => b.id === p.br)) || db.br[0] || { id: '', name: '—' };
  }
  const setPlace = (br, all) => { setSess({ br, all: all ? 1 : 0 }); if (W.QOSmenasiz && W.QOSmenasiz.oyna) W.QOSmenasiz.oyna.joyYoz(meId(get()), br); };
  function ctx(db) {
    db = db || get();
    const id = meId(db), st = me(db), h = here(db), P = id ? places(db, id) : [], p = P.find((x) => x.br === h.id), sh = id ? QH.smena(db, id) : null, own = owner(db);
    const smz = !!id && QH.smenasiz(db, id, h.id), far = !own && !smz && sh && sh.br !== h.id;
    return { id, name: st.name, col: st.col, ini: (st.name || '?')[0], owner: own, places: P, br: h.id, brName: h.name, short: bs(db, h.id), role: own ? 'Egasi' : p ? p.role : 'Tayinlov yoʻq', label: own ? 'Egasi' : p ? p.label : 'Tayinlov yoʻq', shift: sh, smz, shName: sh ? bn(db, sh.br) : '', far, onsite: !!sh && sh.br === h.id, all: !!sess().all && own,
      farTxt: far ? 'Siz ' + bs(db, sh.br) + 'dasiz, ' + bs(db, h.id) + ' uchun ishlayapsiz' : '' };
  }
  const can = (key, o) => { const db = get(); return QH.can(db, meId(db), key, Object.assign({ br: here(db).id }, o)); };
  // sahifani koʻrish uchun: smena ochiq-yopiqligidan qatʼi nazar huquq bormi
  const has = (key, br) => { const db = get(), b = br || here(db).id; return QH.can(db, meId(db), key, { br: b, shift: { br: b, from: 1, to: 0 } }).ok; };
  const NAV = { 'QO-Sotuv': ['royxat', 'sotuv', 'kassa'], 'QO-Ombor': ['qoldiq', 'sanoq', 'qabul', 'berish'], 'QO-Xarid': ['buyurtma', 'buyurtmaok', 'kochirish'], 'QO-Taminot': ['taminot', 'tolov'], 'QO-Mijozlar': ['mijoz', 'qarz', 'limit'], 'QO-MijozlarBosh': ['mijoz', 'qarz', 'limit'],
    'QO-Hisobot': ['hisobot'], 'QO-Aqlli': ['katalog', 'narx', 'qoida'], 'QO-Royxat': ['royxat', 'buyurtma'], 'QO-Xodimlar': ['xodim', 'natija'], 'QO-Filial': ['sozlama'], 'QO-Nusxa': ['katalog', 'yangi'], 'QO-Kategoriya': ['katalog'], 'QO-Upgrade': ['sozlama'] };
  const page = (n) => { const k = NAV[String(n).replace(/Tun$/, '')]; return !k || owner() || k.some((x) => has(x)); };

  // ---------------------------------------------------------------- xodim va tayinlov amallari
  const list = (db) => Object.keys(db.staff).map((k) => db.staff[k]).sort((a, b) => (a.id === EGA ? -1 : b.id === EGA ? 1 : a.at - b.at));
  const phone = (s) => { let d = String(s || '').replace(/\D/g, ''); if (d.length === 9) d = '998' + d; return d.length === 12 && d.indexOf('998') === 0 ? '+' + d : d ? '+' + d : ''; };
  const phoneF = (p) => { const d = String(p || '').replace(/\D/g, ''); return d.length === 12 ? '+' + d.slice(0, 3) + ' ' + d.slice(3, 5) + ' ' + d.slice(5, 8) + ' ' + d.slice(8, 10) + ' ' + d.slice(10) : p || ''; };
  const phoneOk = (p) => /^\+998\d{9}$/.test(phone(p));
  function addStaff(o) {
    return act((db) => {
      const id = rid('s'), t = now(), n = Object.keys(db.staff).length;
      db.staff[id] = { id, name: String(o.name).trim(), phone: phone(o.phone), uid: '', col: o.col || COLS[(n + 1) % COLS.length], st: 'new', at: t, up: t };
      log(db, 'xodim', id, '', db.staff[id].name + ' xodimlar roʻyxatiga qoʻshildi');
      return id;
    });
  }
  function addAsg(o) {
    return act((db) => {
      const id = rid('a'), t = now();
      const a = db.asg[id] = { id, staff: o.staff, br: o.br, role: o.role, perms: QH.farq(o.role, o.full || {}), term: o.term || { k: 'always' }, on: 1, at: t, up: t, by: meId(db) };
      const d = Object.keys(a.perms).length;
      log(db, 'tayinlov', o.staff, id, db.staff[o.staff].name + ': ' + aName(db, a) + ' tayinlandi, ' + QH.muddat(a.term) + (d ? ', huquqlarda ' + d + ' ta oʻzgarish' : ''));
      return id;
    });
  }
  function setAsg(id, patch, note) {
    return act((db) => {
      const a = db.asg[id], st = a && db.staff[a.staff];
      if (!a || !st) return false;
      const was = aName(db, a), b4 = JSON.stringify(a.perms || {});
      Object.assign(a, patch, { up: now() });
      let txt = note;
      if (!txt) {
        if ('on' in patch) txt = st.name + ': ' + was + (patch.on ? ' yoqildi' : ' oʻchirildi, boshqa joylari oʻz holicha qoldi');
        else if (patch.term) txt = st.name + ': ' + was + ' muddati: ' + QH.muddat(a.term);
        else if (patch.perms) { const c = diff(JSON.parse(b4), a.perms, a.role); txt = st.name + ' (' + was + '): ' + (c.length ? c.join('; ') : 'huquqlar qayta koʻrildi'); }
        else txt = st.name + ': ' + was + ' oʻzgartirildi → ' + aName(db, a);
      }
      log(db, 'huquq', a.staff, id, txt);
      return true;
    });
  }
  const vOf = (v) => (v && typeof v === 'object' ? v.v : v);
  function diff(b, c, role) {
    const T = QH.tavsiya(role), out = [];
    QH.HUQUQ.forEach((h) => { const x = b[h.k] === undefined ? T[h.k] : vOf(b[h.k]), y = c[h.k] === undefined ? T[h.k] : vOf(c[h.k]), to = c[h.k] && c[h.k].to; if (x !== y || (to && !(b[h.k] && b[h.k].to === to))) out.push('«' + h.nom + '» ' + (h.tur === 'son' ? QH.qiymat(h.k, y) : y ? 'yoqildi' : 'oʻchirildi') + (to ? ' (' + QH.muddat({ k: 'until', to }) + ')' : '')); });
    return out;
  }
  function delAsg(id) { return act((db) => { const a = db.asg[id]; if (!a) return false; log(db, 'tayinlov', a.staff, id, (db.staff[a.staff] || {}).name + ': ' + aName(db, a) + ' olib tashlandi'); delete db.asg[id]; return true; }); }
  function setStaff(id, patch) { return act((db) => { const s = db.staff[id]; if (!s) return false; if (patch.phone !== undefined) patch.phone = phone(patch.phone); if (patch.name) patch.name = String(patch.name).trim(); Object.assign(s, patch, { up: now() }); if (id === EGA && patch.name) db.me = s.name; log(db, 'xodim', id, '', s.name + ': maʼlumoti yangilandi'); return true; }); }
  // ishdan boʻshatish: bir bosishda hamma tayinlov, taklif, smena va PIN yopiladi
  function fire(id) {
    return act((db) => {
      const s = db.staff[id], t = now();
      if (!s || id === EGA) return false;
      s.st = 'off'; s.up = t; s.offAt = t;
      Object.keys(db.asg).forEach((k) => { const a = db.asg[k]; if (a.staff === id && a.on) { a.on = 0; a.up = t; a.off1 = 1; } });
      Object.keys(db.shift).forEach((k) => { const x = db.shift[k]; if (x.staff === id && !x.to) x.to = t; });
      Object.keys(db.inv).forEach((k) => { if (db.inv[k].staff === id && db.inv[k].st === 'kut') db.inv[k].st = 'bekor'; });
      const p = disk.get(PINS) || {}; if (p[id]) { delete p[id]; disk.set(PINS, p); }
      log(db, 'boshatish', id, '', s.name + ' ishdan boʻshatildi: hamma joydagi kirishi yopildi');
      return true;
    });
  }
  function rehire(id) { return act((db) => { const s = db.staff[id]; if (!s) return false; s.st = 'new'; s.up = now(); Object.keys(db.asg).forEach((k) => { const a = db.asg[k]; if (a.staff === id && a.off1) { a.on = 1; delete a.off1; a.up = now(); } }); log(db, 'xodim', id, '', s.name + ' ishga qaytarildi: yangi taklif yuboring'); return true; }); }
  const warn = (db, a) => QH.ogoh(a.role, a.perms, { br: a.br, boshqa: QH.tayinlov(db, a.staff).filter((x) => x.id !== a.id) });
  const warnAll = (db, id) => QH.tayinlov(db, id).filter((a) => a.on).reduce((n, a) => n + warn(db, a).filter((x) => x.sev === 2).length, 0);

  // ---------------------------------------------------------------- muddat
  const dayEnd = (t) => Math.floor((t + TZ) / DAY) * DAY + DAY - TZ - 1;
  const TERMS = [['always', 'Doimiy'], ['today', 'Faqat bugun'], ['week', '1 hafta'], ['date', 'Sanagacha'], ['days', 'Hafta kunlari'], ['shift', 'Smena vaqtida']];
  function term(k, o) {
    const t = now(); o = o || {};
    if (k === 'today') return { k: 'until', from: 0, to: dayEnd(t), p: 'today' };
    if (k === 'week') return { k: 'until', from: 0, to: dayEnd(t + 6 * DAY), p: 'week' };
    if (k === 'date') return { k: 'until', from: 0, to: o.date ? dayEnd(o.date) : dayEnd(t + 29 * DAY), p: 'date' };
    if (k === 'days') return { k: 'days', days: (o.days && o.days.length ? o.days : [6]).slice().sort() };
    if (k === 'shift') return { k: 'shift' };
    return { k: 'always' };
  }
  const termKey = (m) => (!m || m.k === 'always' ? 'always' : m.k === 'days' || m.k === 'shift' ? m.k : m.p || 'date');

  // ---------------------------------------------------------------- taklif: QR (5 daqiqa), havola (24 soat), 6 xonali kod
  const b64 = (s) => { const u = unescape(encodeURIComponent(s)); return (typeof btoa !== 'undefined' ? btoa(u) : Buffer.from(u, 'latin1').toString('base64')).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
  const unb = (s) => { const t = s.replace(/-/g, '+').replace(/_/g, '/'); const u = typeof atob !== 'undefined' ? atob(t) : Buffer.from(t, 'base64').toString('latin1'); return decodeURIComponent(escape(u)); };
  const conf = (n, id) => { const x = parseInt(sha(n + ':' + id + ':ok').slice(0, 8), 16) % 10000; return String(x).padStart(4, '0'); };
  function pack(db, v) {
    const s = db.staff[v.staff], A = QH.tayinlov(db, v.staff).filter((a) => a.on), brs = {};
    A.forEach((a) => (a.br === '*' ? db.br : db.br.filter((b) => b.id === a.br)).forEach((b) => { brs[b.id] = [b.id, b.code, b.name]; }));
    return 'RO1:' + b64(JSON.stringify({ v: 1, d: me(db).name, s: [s.id, s.name, s.col, s.phone ? sha(s.phone).slice(0, 10) : ''], a: A.map((a) => [a.id, a.br, a.role, Object.keys(a.perms).length ? a.perms : 0, a.term.k === 'always' ? 0 : a.term]), b: Object.keys(brs).map((k) => brs[k]), n: v.n, e: Math.floor(v.to / 1000), k: v.kind }));
  }
  function invite(staff, kind) {
    return act((db) => {
      const t = now(), s = db.staff[staff], id = rid('i');
      Object.keys(db.inv).forEach((k) => { const x = db.inv[k]; if (x.st === 'kut' && (x.to < t || (x.staff === staff && x.kind === kind))) x.st = x.to < t ? 'eski' : 'bekor'; });
      const v = db.inv[id] = { id, staff, kind, at: t, to: t + (kind === 'qr' ? 5 * 6e4 : DAY), n: Math.random().toString(36).slice(2, 10), st: 'kut', by: meId(db) };
      if (kind === 'kod') { do { v.code = String(100000 + Math.floor(Math.random() * 900000)); } while (Object.keys(db.inv).some((k) => k !== id && db.inv[k].code === v.code && db.inv[k].st === 'kut')); }
      log(db, 'taklif', staff, '', s.name + 'ga taklif: ' + ({ qr: 'QR kod (5 daqiqa)', havola: 'havola (24 soat)' + (s.phone ? ', faqat ' + phoneF(s.phone) + ' uchun' : ''), kod: '6 xonali kod (24 soat)' })[kind]);
      return id;
    });
  }
  const invOf = (db, id) => { const v = db.inv[id]; if (!v) return null; return Object.assign({}, v, { live: v.st === 'kut' && v.to > now(), left: Math.max(0, v.to - now()) }); };
  const invText = (db, id) => (db.inv[id] ? pack(db, db.inv[id]) : '');
  function invMsg(db, id, short) {
    const v = db.inv[id], s = db.staff[v.staff], A = QH.tayinlov(db, v.staff).filter((a) => a.on);
    // SMS uchun: maxsus harflarsiz, chunki ular xabarni ikki baravar qimmat qiladi
    if (short) return 'Raqamli ombor taklifi. Ilovada "Taklif bilan kirish", keyin "Matnni qoyish" ni bosing. ' + invText(db, id);
    return s.name + ', siz «Raqamli ombor» ilovasiga taklif qilindingiz.\n' + A.map((a) => '• ' + aName(db, a) + ' (' + QH.muddat(a.term) + ')').join('\n') + '\n\n1. Ilovani oching va «Taklif bilan kirish» ni bosing.\n2. «Taklif matnini qoʻyish» ga shu xabarni toʻliq nusxalab qoʻying.\n3. Chiqqan 4 xonali kodni ' + me(db).name + 'ga ayting.\n\nTaklif 24 soat ishlaydi' + (s.phone ? ', faqat ' + phoneF(s.phone) + ' raqami uchun' : '') + '.\n\n' + invText(db, id);
  }
  // egasi tomoni: xodim telefonida chiqqan 4 xonali kod (yoki qoʻlda tasdiqlash)
  function confirm(id, typed) {
    const db0 = get(), v = db0.inv[id];
    if (!v) return { ok: false, err: 'Taklif topilmadi' };
    if (typed !== true && String(typed).replace(/\D/g, '') !== conf(v.n, v.staff)) return { ok: false, err: 'Kod mos kelmadi. Xodim ekranidagi 4 xonani qayta oʻqing.' };
    act((db) => { const x = db.inv[id], s = db.staff[x.staff]; x.st = 'ok'; x.okAt = now(); s.st = 'on'; s.up = now(); log(db, 'taklif', x.staff, '', s.name + ' tasdiqlandi va ishga ulandi'); });
    return { ok: true };
  }
  // xodim tomoni: QR yoki xabar matnidan oʻqish
  function read(text) {
    const m = String(text || '').match(/RO1:([A-Za-z0-9_-]{20,})/);
    if (!m) return { ok: false, err: /RO2:|https?:/.test(String(text || '')) ? 'Bu yangi turdagi taklif. Ilovani yangilang.' : 'Bu Raqamli ombor taklifi emas.' };
    try {
      const o = JSON.parse(unb(m[1]));
      if (o.v !== 1 || !o.s || !o.a || !o.b) throw new Error('x');
      if (o.e * 1000 < now()) return { ok: false, err: 'Taklif muddati tugagan (' + (o.k === 'qr' ? '5 daqiqa' : '24 soat') + '). Egasidan yangisini soʻrang.' };
      const db = { br: o.b.map((b) => ({ id: b[0], code: b[1], name: b[2] })) };
      return { ok: true, raw: o, name: o.s[1], col: o.s[2], from: o.d, needPhone: !!o.s[3] && o.k !== 'qr', asg: o.a.map((a) => ({ br: a[1], role: a[2], label: bs2(db, a[1]) + ' · ' + rn(a[2]), term: QH.muddat(a[4] || { k: 'always' }), n: QH.HUQUQ.filter((h) => QH.bor(QH.yigma({ role: a[2], perms: a[3] || {} })[h.k])).length })) };
    } catch (e) { return { ok: false, err: 'Taklif matni toʻliq emas. Xabarni boshidan oxirigacha nusxalang.' }; }
  }
  const bs2 = (db, b) => { const x = db.br.find((q) => q.id === b); return b === '*' ? 'Hamma filial' : x ? x.name.replace(/ (bozori|bozor|doʻkoni|filiali)$/i, '') : '—'; };
  function accept(text, ph) {
    const r = read(text);
    if (!r.ok) return r;
    const o = r.raw;
    if (r.needPhone && sha(phone(ph)).slice(0, 10) !== o.s[3]) return { ok: false, err: 'Taklif boshqa telefon raqamiga yuborilgan. Egasi yozgan raqamni kiriting.' };
    act((db) => {
      const t = now(), id = o.s[0];
      o.b.forEach((b) => { if (!db.br.some((x) => x.id === b[0])) db.br.push({ id: b[0], code: b[1], name: b[2], kind: 'Doʻkon', area: 0, vil: '1726', tum: '', soato: '1726', addr: '', boss: '', tel: '', col: '#2A5DBF', at: t }); });
      Object.keys(db.staff).forEach((k) => { if (db.staff[k].demo) delete db.staff[k]; });
      Object.keys(db.asg).forEach((k) => { if (db.asg[k].staff === id || db.asg[k].demo) delete db.asg[k]; });
      db.staff[id] = { id, name: o.s[1], phone: phone(ph), uid: '', col: o.s[2], st: 'on', at: t, up: t };
      if (db.staff[EGA]) db.staff[EGA].name = o.d;
      o.a.forEach((a) => { db.asg[a[0]] = { id: a[0], staff: id, br: a[1], role: a[2], perms: a[3] || {}, term: a[4] || { k: 'always' }, on: 1, at: t, up: t, by: EGA }; });
      ls.set(JOIN, { staff: id });
      push(db, { t: 'taklif', by: id, staff: id, txt: o.s[1] + ' taklifni qabul qildi' });
    });
    ls.set(SESS, { staff: o.s[0], br: '' });
    ping();
    return { ok: true, staff: o.s[0], name: o.s[1], conf: conf(o.n, o.s[0]) };
  }
  function byCode(code) { const db = get(), c = String(code).replace(/\D/g, ''), k = Object.keys(db.inv).find((x) => db.inv[x].kind === 'kod' && db.inv[x].code === c && db.inv[x].st === 'kut' && db.inv[x].to > now()); return k ? { ok: true, inv: k, staff: db.inv[k].staff } : { ok: false, err: 'Kod topilmadi yoki muddati tugagan' }; }

  // ---------------------------------------------------------------- PIN (shu qurilmada)
  const pins = () => disk.get(PINS) || {};
  const hash = (salt, pin) => { let h = salt + ':' + pin; for (let i = 0; i < 400; i++) h = sha(salt + h); return h; };
  const pinHas = (id) => !!(pins()[id] && pins()[id].h);
  const pinLen = (id) => (pins()[id] ? pins()[id].n || 0 : 0);
  const pinAny = () => { const p = pins(); return Object.keys(p).some((k) => p[k].h); };
  function pinSet(id, pin) {
    if (!/^\d{4,6}$/.test(String(pin))) return { ok: false, err: 'PIN 4 tadan 6 tagacha raqam boʻlsin' };
    if (/^(\d)\1+$/.test(pin) || '0123456789'.indexOf(pin) >= 0 || '9876543210'.indexOf(pin) >= 0) return { ok: false, err: 'Juda oson PIN. 1111 yoki 1234 kabi raqamlarni olmang.' };
    const p = pins(), dup = Object.keys(p).find((k) => k !== id && p[k].h && p[k].h === hash(p[k].s, pin));
    if (dup) return { ok: false, err: 'Bu PIN band. Boshqasini tanlang.' };
    const s = Math.random().toString(36).slice(2, 12);
    p[id] = { s, h: hash(s, pin), n: String(pin).length, bad: 0, wait: 0 };
    disk.set(PINS, p);
    act((db) => { log(db, 'pin', id, '', (db.staff[id] || {}).name + ' uchun shu qurilmada PIN qoʻyildi'); });
    return { ok: true };
  }
  function pinDel(id) { const p = pins(); if (!p[id]) return; delete p[id]; disk.set(PINS, p); act((db) => { log(db, 'pin', id, '', (db.staff[id] || {}).name + ' PIN kodi olib tashlandi'); }); }
  function pinOk(id, pin) {
    const p = pins(), r = p[id], t = now();
    if (!r) return { ok: false, err: 'Bu xodimga PIN qoʻyilmagan' };
    if (r.wait > t) return { ok: false, wait: r.wait, err: 'Koʻp xato. ' + Math.ceil((r.wait - t) / 1000) + ' soniyadan keyin urinib koʻring.' };
    if (r.h === hash(r.s, pin)) { r.bad = 0; r.wait = 0; disk.set(PINS, p); return { ok: true }; }
    r.bad = (r.bad || 0) + 1; if (r.bad >= 5) { r.wait = t + 30e3; r.bad = 0; }
    disk.set(PINS, p);
    return { ok: false, err: r.wait > t ? 'Koʻp xato. 30 soniya kuting.' : 'PIN notoʻgʻri' };
  }
  const locked = () => pinAny() && ls.get(LOCK) === 1;
  const lock = (on) => { ls.set(LOCK, on ? 1 : null); ping(); };
  function login(id) {
    const db = get(), s = db.staff[id];
    if (!s || s.st === 'off') return false;
    ls.set(SESS, { staff: id === EGA ? '' : id, br: '' });
    const sh = QH.smena(db, id), P = places(db, id), jy = W.QOSmenasiz && W.QOSmenasiz.oyna ? W.QOSmenasiz.oyna.joyim(db, id, P) : '', p = (sh && P.find((x) => x.br === sh.br)) || (jy && P.find((x) => x.br === jy)) || P.find((x) => x.open) || P[0];
    ls.set(SESS, { staff: id === EGA ? '' : id, br: id === EGA ? '' : p ? p.br : '' });
    if (s.st === 'new') act((d) => { d.staff[id].st = 'on'; log(d, 'taklif', id, '', s.name + ' shu qurilmada birinchi marta kirdi'); });
    lock(false);
    return true;
  }
  // joyida ruxsat: tasdiqlash huquqi bor odam oʻz PIN kodini teradi
  function approver(pin, key, val, br) {
    const db = get(), p = pins();
    const id = Object.keys(p).find((k) => db.staff[k] && db.staff[k].st !== 'off' && p[k].h === hash(p[k].s, pin));
    if (!id) return { ok: false, err: 'PIN notoʻgʻri' };
    const sh = { br, from: 1, to: 0 };
    if (!QH.can(db, id, 'tasdiq', { br, shift: sh }).ok) return { ok: false, err: db.staff[id].name + 'da tasdiqlash huquqi yoʻq' };
    const c = QH.can(db, id, key, { br, shift: sh, val });
    if (!c.ok) return { ok: false, err: db.staff[id].name + ': ' + c.txt };
    return { ok: true, staff: id, name: db.staff[id].name };
  }

  // ---------------------------------------------------------------- smena: bir odamda bitta, jismonan turgan joyda
  function openShift(br, cash) {
    const r = act((db) => {
      const id = meId(db), t = now(), cur = QH.smena(db, id);
      if (!id) return { ok: false, err: 'Avval kiring' };
      if (cur) return { ok: false, err: 'Smena ' + bn(db, cur.br) + 'da ochiq. Avval uni yoping yoki «Shu yerga oʻtdim» ni bosing.' };
      const p = places(db, id).find((x) => x.br === br);
      if (!p || !p.open) return { ok: false, err: bn(db, br) + 'da hozir ish kuningiz emas' };
      const sid = rid('m'), a = p.asg.find((x) => QH.amalda(x, t, { br, to: 0 }).ok) || p.asg[0];
      db.shift[sid] = { id: sid, staff: id, asg: a.id, br, from: t, to: 0, dev: '', cash0: +cash || 0 };
      log(db, 'smena', id, a.id, db.staff[id].name + ' ' + bn(db, br) + 'da smenani ochdi' + (+cash ? ', kassada ' + QDB.fmt(cash) + ' soʻm' : ''));
      return { ok: true, id: sid };
    });
    if (r.ok) setSess({ br });
    return r;
  }
  const PAYN = { naqd: 'Naqd', karta: 'Karta', nasiya: 'Nasiya', aralash: 'Aralash' };
  // bekor qilingan chek hisobda sotuvning teskarisi: sotilgan vaqtda, sotgan odamning smenasida (vaqt yadro.js vaqti() dagidek; bu modul yadrosiz ham ishlaydi)
  const asl = (e) => Object.assign({}, e, { at: e.at0 || e.at, sh: e.sh0 || '', sid: e.ks || '' });
  /* sotuv yigʻindisi, qaytarilgan tovar puli ayirilgan. o: {from?, br?, sid?, sh?} — smenada qaytargan odamning kassasidan, xodim natijasida sotgan odamning savdosidan ayriladi */
  function sold(db, o) {
    const r = { n: 0, sum: 0, naqd: 0, karta: 0, nasiya: 0, ret: 0, pul: 0, ij: 0, ijg: 0, ijk: 0 }, ck = {}, kim = {};
    const yoq = {};
    if (o.sid) db.ev.forEach((e) => { if (e.t === 'sale' && e.chek) kim[e.chek] = (!o.kas && e.rs) || e.sid; });
    db.ev.forEach((e) => {
      if (e.t === 'pul' && !e.demo && e.pay !== 'karta' && (!o.from || e.at >= o.from) && (!o.br || e.b === o.br) && (!o.sh || e.sh === o.sh) && (!o.sid || e.sid === o.sid)) r.pul += +e.sum || 0;
      const s = e.t === 'sale' ? 1 : e.t === 'ret' ? -1 : 0;
      if (s < 0 && e.bk) e = asl(e);
      if (!s || e.demo || (o.from && e.at < o.from) || (o.br && e.b !== o.br) || (o.sh && e.sh !== o.sh) || (o.sid && (s > 0 ? (!o.kas && e.rs) || e.sid : kim[e.chek] || e.sid) !== o.sid)) return;
      const v = s * e.q * e.price;
      r.sum += v; if (e.bk) yoq[e.chek] = 1; else if (s > 0) ck[e.chek || e.id] = 1; else r.ret -= v;
      if (e.pay === 'aralash') { const z = e.nas === undefined ? v / 2 : s * e.nas; r.nasiya += z; r.naqd += v - z; } else r[e.pay === 'karta' || e.pay === 'nasiya' ? e.pay : 'naqd'] += v;
    });
    for (const k in db.ij || {}) { const j = db.ij[k]; if (!j || (o.br && j.br !== o.br)) continue; for (const f in j) { const t = f.slice(0, 2) === 't:' && j[f]; if (!t || (o.from && t.at < o.from) || (o.sh && t.sh !== o.sh) || (o.sid && t.sid !== o.sid)) continue; const h = (+t.haq || 0) + (+t.jar || 0), g = +t.gar || 0; if (t.pay === 'karta') r.ijk += h + g; else { r.ij += h; r.ijg += g; } } }
    r.n = Object.keys(ck).filter((k) => !yoq[k]).length;
    return r;
  }
  function shiftSum(db, sh) {
    const o = sold(db, { sh: sh.id }), z = {};
    o.ry = { n: 0, sum: 0 };         // shu smenada tuzgan roʻyxatlari boshqa odamning kassasida sotildi
    db.ev.forEach((e) => { if (e.t !== 'sale' || e.demo || e.rs !== sh.staff || e.at < sh.from || (sh.to && e.at > sh.to)) return; z[e.chek || e.id] = 1; o.ry.sum += e.q * e.price; });
    o.ry.n = Object.keys(z).length;
    o.need = (+sh.cash0 || 0) + o.naqd + o.pul + o.ij + o.ijg; o.ms = (sh.to || now()) - sh.from;
    if (o.ry) db.ev.forEach((e) => { if (!e.bk || e.demo || !z[e.chek]) return; if (z[e.chek] === 1) { z[e.chek] = 2; o.ry.n--; } o.ry.sum -= e.q * e.price; });          // bekor qilingani roʻyxat natijasidan ham chiqadi
    return o;
  }
  function closeShift(cash) {
    return act((db) => {
      const id = meId(db), sh = QH.smena(db, id);
      if (!sh) return { ok: false, err: 'Ochiq smena yoʻq' };
      const s = shiftSum(db, sh);
      sh.to = now(); sh.cash1 = cash === '' || cash === undefined ? null : +cash || 0; sh.n = s.n; sh.sum = s.sum; sh.need = s.need;
      const d = sh.cash1 === null ? 0 : sh.cash1 - s.need;
      log(db, 'smena', id, sh.asg, db.staff[id].name + ' ' + bn(db, sh.br) + 'dagi smenani yopdi: ' + dur(s.ms) + ', ' + s.n + ' chek' + (sh.cash1 === null ? '' : ', kassa ' + QDB.fmt(sh.cash1) + (d ? ' (farq ' + (d > 0 ? '+' : '−') + QDB.fmt(Math.abs(d)) + ')' : ', farq yoʻq')));
      return { ok: true, sum: s, diff: d };
    });
  }
  function moveShift(br, cash) { const r = closeShift(cash); if (!r.ok) return r; const o = openShift(br, 0); return Object.assign({}, r, o); }
  const dur = (ms) => { const m = Math.max(0, Math.round(ms / 6e4)), h = Math.floor(m / 60); return h ? h + ' soat' + (m % 60 ? ' ' + (m % 60) + ' daqiqa' : '') : m + ' daqiqa'; };
  // yozuvga qoʻshiladigan izlar: kim, qaysi lavozimda, qaysi smenada; boshqa joydan turib qilingan boʻlsa — qayerdan
  function stamp(db, key) {
    const id = meId(db), h = here(db), sh = QH.smena(db, id), c = QH.can(db, id, key || 'sotuv', { br: h.id, shift: { br: h.id, from: 1, to: 0 } }), a = c.asg && db.asg[c.asg];
    const o = { by: (db.staff[id] || {}).name || db.me, sid: id, role: a ? a.role : '' };
    if (sh && (sh.br === h.id || !QH.smenasiz(db, id, h.id))) { o.sh = sh.id; if (sh.br !== h.id) o.fr = sh.br; }
    return o;
  }
  const who = (db, e) => { const s = e.sid && db.staff[e.sid], n = s ? s.name : e.by || '—'; return n + (e.fr ? ', ' + bs(db, e.fr) + 'dan turib, ' + bs(db, e.b) + ' uchun' : ''); };
  // natija: kim, qayerda, qaysi lavozimda qancha sotgan va ishlagan
  function stats(db, from) {
    const m = {}, key = (s, b, r) => s + '|' + b + '|' + r, row = (s, b, r) => m[key(s, b, r)] || (m[key(s, b, r)] = { staff: s, br: b, role: r, n: 0, sum: 0, ms: 0, ck: {} });
    const ega = db.staff[EGA] ? db.staff[EGA].name : '';   // 1.1 dan oldingi cheklarda faqat ism bor: egasiniki deb olinadi
    db.ev.forEach((e) => { const sid = e.rs || e.sid || (e.by && e.by === ega ? EGA : ''); if (e.t !== 'sale' || !sid || e.demo || e.at < from) return; const x = row(sid, e.b, (e.rs ? e.rr : e.role) || (sid === EGA ? 'egasi' : 'sotuvchi')); x.sum += e.q * e.price; x.ck[e.chek || e.id] = 1; });
    // qaytarilgan tovar shu chekni sotgan xodimning natijasidan ayriladi
    const yoq = {};
    const ck = {}; db.ev.forEach((e) => { if (e.t === 'sale' && e.chek) ck[e.chek] = e; });
    db.ev.forEach((e) => { if (e.t !== 'ret' || e.demo) return; if (e.bk) { yoq[e.chek] = 1; e = asl(e); } if (e.at < from) return; const f = ck[e.chek] || e, sid = f.rs || f.sid || (f.by && f.by === ega ? EGA : ''); if (sid) row(sid, e.b, (f.rs ? f.rr : f.role) || (sid === EGA ? 'egasi' : 'sotuvchi')).sum -= e.q * e.price; });
    Object.keys(db.shift).forEach((k) => { const h = db.shift[k], a = db.asg[h.asg]; const t1 = h.to || now(); if (t1 < from) return; row(h.staff, h.br, a ? a.role : 'sotuvchi').ms += t1 - Math.max(h.from, from); });
    return Object.keys(m).map((k) => Object.assign(m[k], { n: Object.keys(m[k].ck).filter((c) => !yoq[c]).length })).sort((a, b) => b.sum - a.sum || b.ms - a.ms);
  }
  // boshlangʻich holat: shu qurilmadagi sessiya, PIN, qulf va saqlangan savatlar oʻchadi
  function wipe() {
    [SESS, LOCK, JOIN].forEach((k) => ls.set(k, null));
    try { if (W.qoDisk) W.qoDisk.remove(PINS); else W.localStorage.removeItem(PINS); Object.keys(W.localStorage).forEach((k) => { if (k.indexOf('qo-savat-v1-') === 0) W.localStorage.removeItem(k); }); } catch (e) {}
    ping();
  }
  const ago = (t) => { const d = now() - t; return d < 6e4 ? 'hozir' : d < 36e5 ? Math.floor(d / 6e4) + ' daqiqa oldin' : QDB.when(t); };
  return { EGA, AEGA, COLS, DAY, TERMS, get, act, dropDemo, sha, sess, setSess, dev, meId, me, owner, places, here, setPlace, ctx, can, has, page, NAV, list, phone, phoneF, phoneOk, addStaff, addAsg, setAsg, delAsg, setStaff, fire, rehire, warn, warnAll, term, termKey, dayEnd,
    invite, invOf, invText, invMsg, confirm, conf, read, accept, byCode, pinHas, pinLen, pinAny, pinSet, pinDel, pinOk, locked, lock, login, approver, openShift, closeShift, moveShift, sold, shiftSum, dur, stamp, who, stats, ago, jur: push, wipe, bn, bs, rn, ga, aName, vOf, PAYN,
    on: (cb) => QDB.on(cb), demoN: (db) => Object.keys(db.staff).filter((k) => db.staff[k].demo).length };
})();
/*qo-xodim:end*/
return { QX };
};
F["374315c6ad"] = function () {
/*qo-anim:begin v1 — ochilganda infografikalar chiziladi, raqamlar sanab chiqadi*/
function qoAnimInit() {
  try {
    if (typeof window === 'undefined' || typeof document === 'undefined' || !document.body) return;
    const W = window, D = document;
    if (W.__qoAnim) return;
    W.__qoAnim = 1;
    if (!Element.prototype.animate || typeof MutationObserver === 'undefined' || !D.createTreeWalker) return;
    if (W.matchMedia && W.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const root = () => D.getElementById('dc-root') || D.body;
    const inRoot = (n) => { const r = root(); return !!n && (n === r || r.contains(n)); };
    const EASE = 'cubic-bezier(.22,.8,.24,1)', SWEEP = 'cubic-bezier(.45,.05,.25,1)';
    const NUM_OFF = '[data-dc-editor-overlay],nav,button,select,option,textarea,input,[role="status"],[data-qa-off],:is([aria-label="Savatlar"],[data-uz-aria-label="Savatlar"]),[role="dialog"][aria-label]:not(.qo-pop2),[contenteditable="true"]';
    const BAR_OFF = '[data-dc-editor-overlay],nav,[data-qa-off],:is([aria-label="Savatlar"],[data-uz-aria-label="Savatlar"])';
    const GRP = 'section,figure,table,[role="img"],[role="dialog"],[role="tabpanel"],[role="list"],ul,ol,aside,article';
    const UNITS = new Set(['mln', 'mlrd', 'ming', 'soʻm', 'so‘m', "so'm", 'som', 'sum', 'm', 'm²', 'm³', 'mm', 'mm²', 'sm', 'km', 'kg', 'g', 't', 'l', 'dona', 'ta', 'kun', 'soat', 'daq', 'daqiqa', 'hafta', 'marta', 'x', 'qop', 'rulon', 'list', 'pachka', 'juft', 'chek', 'mijoz', 'mahsulot', 'pozitsiya', 'buyurtma', 'ball']);
    const SYM = /^[%+\-−–~≈]+$/;
    const RE = /(\d{1,3}(?:[   ]\d{3})+|\d+)(?:([.,])(\d+))?/g;
    const GSEP = /[   ]/;
    const WIPE = [{ clipPath: 'inset(-24px calc(100% + 24px) -24px -24px)' }, { clipPath: 'inset(-24px -24px -24px -24px)' }];
    const anims = new Set(), nums = new Map(), wrote = new WeakMap(), info = new WeakMap(), rowsDone = new WeakSet();
    let raf = 0;
    const isNum = (p) => typeof p === 'object';
    const typing = () => { const a = D.activeElement; return !!a && (a.tagName === 'TEXTAREA' || (a.tagName === 'INPUT' && !/^(checkbox|radio|button|submit|range)$/.test(a.type))); };
    const mk = () => ({ g: new Map(), sv: new Map(), end: 0, tend: 0, lineEnd: 0, pts: [], nodes: [] });
    const stag = (b, el, step, cap) => { const g = (el && el.closest && el.closest(GRP)) || root(); const n = b.g.get(g) || 0; b.g.set(g, n + 1); return Math.min(n * step, cap); };
    const xtra = (el) => (el && el.closest && el.closest('.qo-pop2') ? 200 : 0);
    const run = (el, kf, o) => {
      try {
        const a = el.animate(kf, Object.assign({ easing: EASE, fill: 'backwards' }, o));
        anims.add(a);
        const done = () => anims.delete(a);
        a.addEventListener('finish', done);
        a.addEventListener('cancel', done);
        return a;
      } catch (e) { return null; }
    };
    const painted = (cs) => { const c = cs.backgroundColor; return (!!c && c !== 'transparent' && !/^rgba\(.*,\s*0\)$/.test(c)) || (!!cs.backgroundImage && cs.backgroundImage !== 'none'); };

    /* ---- chiziqlar (bar) ---- */
    const barKind = (el) => {
      if (el.children.length || /^(INPUT|TEXTAREA|SELECT|BUTTON|IMG|VIDEO|CANVAS|IFRAME)$/.test(el.tagName) || (el.textContent || '').trim() || el.closest(BAR_OFF)) return '';
      const s = el.style, w = s.width, h = s.height, fl = s.flexGrow;
      if (s.transform || (!w && !h && !fl)) return '';
      const cs = getComputedStyle(el);
      if (!painted(cs) || cs.position === 'fixed') return '';
      const r = el.getBoundingClientRect();
      if (r.width < 2 || r.height < 2) return '';
      const p = el.parentElement;
      if (!p) return '';
      const pcs = getComputedStyle(p);
      const wp = /%$/.test(w), hp = /%$/.test(h);
      if (h && !wp && h !== '100%' && (hp || (/px$/.test(h) && /end$/.test(pcs.alignItems) && r.width <= 48))) return 'y';
      if (r.height > 30) return '';
      if (wp && parseFloat(w) < 100) return 'x';
      if (fl && parseFloat(fl) > 0 && r.height >= 4 && /flex/.test(pcs.display) && !/column/.test(pcs.flexDirection)) return 'x';
      if (/px$/.test(w) && r.width >= 4 && painted(pcs)) { const pr = p.getBoundingClientRect(); if (Math.abs(pr.height - r.height) <= 2 && pr.width > r.width + 2) return 'x'; }
      return '';
    };
    const bar = (b, el, k) => {
      info.set(el, { k: k, w: el.style.width, h: el.style.height, f: el.style.flexGrow });
      const d = stag(b, el, 45, 480) + xtra(el);
      run(el, k === 'x' ? [{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)' }] : [{ clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)' }], { duration: 850, delay: d });
      b.end = Math.max(b.end, d + 850);
    };

    /* ---- SVG: doira, yarim doira, chiziqli grafik, maydon, nuqta ---- */
    const svgW = (el) => { const s = el.ownerSVGElement; return s ? s.getBoundingClientRect().width : 0; };
    const svgDelay = (b, svg) => { if (!b.sv.has(svg)) b.sv.set(svg, 120 + xtra(svg) + stag(b, svg, 140, 420)); return b.sv.get(svg); };
    const dash = (el) => { const m = String(el.getAttribute('stroke-dasharray') || '').match(/^\s*([\d.]+)(?:px)?[\s,]+([\d.]+)(?:px)?\s*$/); return m ? [parseFloat(m[1]), parseFloat(m[2])] : null; };
    const isRing = (el) => {
      const t = el.tagName.toLowerCase();
      if (t !== 'circle' && !(t === 'path' && /[Aa]/.test(el.getAttribute('d') || ''))) return false;
      const p = dash(el);
      return !!p && p[0] > 0 && p[1] >= 20;
    };
    const rings = (b, list) => {
      const by = new Map();
      list.forEach((el) => { const s = el.ownerSVGElement || el; if (!by.has(s)) by.set(s, []); by.get(s).push(el); });
      by.forEach((arr, svg) => {
        const off = (el) => -(parseFloat(el.getAttribute('stroke-dashoffset')) || 0);
        arr.sort((a, c) => off(a) - off(c));
        const tot = arr.reduce((s, el) => s + dash(el)[0], 0) || 1, T = 1050, base = stag(b, svg, 90, 450) + xtra(svg);
        let acc = 0;
        arr.forEach((el) => {
          const p = dash(el), dur = Math.max(140, T * p[0] / tot), del = base + T * acc / tot;
          acc += p[0];
          info.set(el, { k: 'r' });
          run(el, [{ strokeDasharray: '0px ' + p[1] + 'px', opacity: 0 }, { opacity: 1, offset: 0.06 }, { strokeDasharray: p[0] + 'px ' + p[1] + 'px', opacity: 1 }], { duration: dur, delay: del, easing: arr.length > 1 ? 'linear' : EASE });
          b.end = Math.max(b.end, del + dur);
        });
      });
    };
    const isLine = (el) => {
      const t = el.tagName.toLowerCase();
      if ((t !== 'path' && t !== 'polyline') || svgW(el) < 100) return false;
      const cs = getComputedStyle(el);
      if (!cs.stroke || cs.stroke === 'none' || (cs.fill && cs.fill !== 'none')) return false;
      if (cs.strokeDasharray && cs.strokeDasharray !== 'none') return false;
      if (t === 'path') { const d = el.getAttribute('d') || ''; return /[LCQSTlcqst]/.test(d) && !/[Aa]/.test(d); }
      return (el.getAttribute('points') || '').trim().split(/\s+/).length >= 3;
    };
    const line = (b, el) => {
      info.set(el, { k: 'l' });
      const svg = el.ownerSVGElement, del = svgDelay(b, svg);
      const nse = el.getAttribute('vector-effect') === 'non-scaling-stroke' || /none/.test(svg.getAttribute('preserveAspectRatio') || '');
      let L = 0;
      if (!nse) { try { L = el.getTotalLength(); } catch (e) { L = 0; } }
      if (L > 0) run(el, [{ strokeDasharray: '0px ' + L + 'px', opacity: 0 }, { opacity: 1, offset: 0.04 }, { strokeDasharray: L + 'px 0px', opacity: 1 }], { duration: 1150, delay: del, easing: SWEEP });
      else run(el, WIPE, { duration: 1150, delay: del, easing: SWEEP });
      b.end = Math.max(b.end, del + 1150);
      b.lineEnd = Math.max(b.lineEnd, del + 1000);
    };
    const isArea = (el) => {
      const t = el.tagName.toLowerCase();
      if ((t !== 'path' && t !== 'polygon') || svgW(el) < 100) return false;
      const cs = getComputedStyle(el);
      if (!cs.fill || cs.fill === 'none') return false;
      return /url\(/.test(cs.fill) || parseFloat(cs.fillOpacity) < 1 || parseFloat(cs.opacity) < 1 || t === 'polygon';
    };
    const area = (b, el) => {
      info.set(el, { k: 'a' });
      const del = svgDelay(b, el.ownerSVGElement);
      run(el, [{ clipPath: WIPE[0].clipPath, opacity: 0.2 }, { clipPath: WIPE[1].clipPath, opacity: 1 }], { duration: 1150, delay: del, easing: SWEEP });
      b.end = Math.max(b.end, del + 1150);
    };
    const isSvgBar = (el) => { if (el.tagName.toLowerCase() !== 'rect' || svgW(el) < 100) return false; const cs = getComputedStyle(el); return !!cs.fill && cs.fill !== 'none'; };
    const svgBar = (b, el) => {
      info.set(el, { k: 's' });
      const svg = el.ownerSVGElement, vb = svg.viewBox && svg.viewBox.baseVal;
      const H = vb && vb.height ? vb.height : svg.getBoundingClientRect().height;
      const h = parseFloat(el.getAttribute('height')) || 0, del = svgDelay(b, svg) + stag(b, el, 40, 400);
      if (h >= H * 0.95) run(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 700, delay: del });
      else run(el, [{ clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)' }], { duration: 850, delay: del });
      b.end = Math.max(b.end, del + 850);
    };
    const isPoint = (el) => {
      if (el.tagName.toLowerCase() !== 'circle' || svgW(el) < 100) return false;
      const r = parseFloat(el.getAttribute('r')) || 0;
      if (r <= 0 || r > 7 || el.closest('.qo-pop')) return false;
      return getComputedStyle(el).animationName === 'none';
    };
    const points = (b) => {
      const cx = (el) => parseFloat(el.getAttribute('cx')) || 0;
      b.pts.sort((a, c) => cx(a) - cx(c));
      b.pts.forEach((el, i) => {
        info.set(el, { k: 'p' });
        try { el.style.transformBox = 'fill-box'; el.style.transformOrigin = 'center'; } catch (e) {}
        const del = (b.lineEnd || 300) + Math.min(i * 35, 500);
        run(el, [{ transform: 'scale(0)', opacity: 0 }, { transform: 'scale(1)', opacity: 1 }], { duration: 380, delay: del, easing: 'cubic-bezier(.3,1.5,.5,1)' });
        b.end = Math.max(b.end, del + 380);
      });
      b.pts = [];
    };

    /* ---- jadval qatorlari ---- */
    const rows = (b, el0) => {
      const list = [].slice.call(el0.querySelectorAll('tbody > tr, [role="row"]'));
      if (el0.matches && el0.matches('tbody > tr, [role="row"]')) list.unshift(el0);
      list.forEach((tr) => {
        if (rowsDone.has(tr) || tr.closest(BAR_OFF)) return;
        rowsDone.add(tr);
        const i = typeof tr.sectionRowIndex === 'number' && tr.sectionRowIndex >= 0 ? tr.sectionRowIndex : stag(b, tr, 1, 999);
        if (i > 60) return;
        const del = Math.min(i * 28, 520) + xtra(tr);
        run(tr, [{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 420, delay: del });
        b.end = Math.max(b.end, del + 420);
      });
    };

    /* ---- raqamlar 0 dan sanab chiqadi ---- */
    const parse = (s) => {
      if (!s || s.length > 48 || !/\d/.test(s)) return null;
      const parts = [];
      let last = 0, m, cnt = 0, any = false;
      RE.lastIndex = 0;
      while ((m = RE.exec(s))) {
        const g = m[1], sp = g.match(GSEP), dec = m[3] ? m[3].length : 0;
        if (!dec && !sp && /^(19|20)\d\d$/.test(g)) return null;
        if (++cnt > 2) return null;
        const iv = parseInt(g.replace(/[   ]/g, ''), 10);
        parts.push(s.slice(last, m.index));
        parts.push({ val: iv + (dec ? parseInt(m[3], 10) / Math.pow(10, dec) : 0), dec: dec, dch: m[2] || '', sep: sp ? sp[0] : '' });
        if (iv || (dec && parseInt(m[3], 10))) any = true;
        last = m.index + m[0].length;
      }
      parts.push(s.slice(last));
      if (!any) return null;
      const toks = parts.filter((p) => !isNum(p)).join(' ').toLowerCase().split(/[\s  /()]+/).filter(Boolean);
      for (let i = 0; i < toks.length; i++) if (!SYM.test(toks[i]) && !UNITS.has(toks[i])) return null;
      return parts;
    };
    const fmt = (v, p) => {
      const s = p.dec ? Math.abs(v).toFixed(p.dec) : String(Math.round(Math.abs(v)));
      const k = s.indexOf('.');
      let i = k >= 0 ? s.slice(0, k) : s;
      const f = k >= 0 ? s.slice(k + 1) : '';
      if (p.sep && i.length > 3) i = i.replace(/\B(?=(\d{3})+(?!\d))/g, p.sep);
      return (v < 0 ? '-' : '') + i + (f ? p.dch + f : '');
    };
    const render = (st, e) => { let k = 0; return st.parts.map((p) => { if (!isNum(p)) return p; const i = k++; return fmt(st.from[i] + (st.to[i] - st.from[i]) * e, p); }).join(''); };
    const write = (node, v) => { if (node.nodeValue !== v) node.nodeValue = v; wrote.set(node, v); };
    const fin = (node) => { const st = nums.get(node); if (!st) return; nums.delete(node); try { write(node, node.__x === undefined ? st.target : node.__x); } catch (e) {} };
    const tick = () => {
      raf = 0;
      const now = performance.now();
      let more = false;
      nums.forEach((st, node) => {
        if (!node.isConnected) { nums.delete(node); return; }
        if (node.__x !== undefined && node.__x !== st.target) { nums.delete(node); write(node, node.__x); return; }
        const p = (now - st.t0 - st.del) / st.dur;
        if (p >= 1) { fin(node); return; }
        more = true;
        if (p > 0) write(node, render(st, 1 - Math.pow(1 - p, 3)));
      });
      if (more) kick();
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(tick); };
    const regNum = (b, node, parts, from) => {
      const to = parts.filter(isNum).map((p) => p.val);
      const st = { parts: parts, from: from || to.map(() => 0), to: to, t0: performance.now(), del: (b ? stag(b, node.parentElement, 25, 360) : 0) + xtra(node.parentElement), dur: from ? 600 : 950, target: node.nodeValue, b: b };
      nums.set(node, st);
      if (b) { b.nodes.push(node); b.tend = Math.max(b.tend, st.del + st.dur); }
      else setTimeout(() => { if (nums.get(node) === st) fin(node); }, st.del + st.dur + 900);
      write(node, render(st, 0));
      kick();
    };
    const numOk = (n) => {
      const v = n.nodeValue;
      if (!v || !/\d/.test(v) || nums.has(n)) return null;
      const par = n.parentElement;
      if (!par || par.closest(NUM_OFF)) return null;
      const tr = par.closest('tr');
      if (tr && tr.sectionRowIndex > 60) return null;
      const parts = parse(v);
      if (!parts) return null;
      const fs = parseFloat(getComputedStyle(par).fontSize) || 0;
      if (fs < 12) return null;
      if (fs < 16 && parts.filter(isNum).every((p) => p.val < 10 && !p.dec)) return null;
      return parts;
    };
    const texts = (b, el0) => {
      const tw = D.createTreeWalker(el0, NodeFilter.SHOW_TEXT);
      const found = [];
      let n;
      while ((n = tw.nextNode()) && found.length < 600) { const parts = numOk(n); if (parts) found.push([n, parts]); }
      found.forEach((f) => regNum(b, f[0], f[1], null));
    };

    /* ---- yigʻish, oʻzgarishlar, eksport ---- */
    const scan = (el0, b) => {
      if (!el0 || el0.nodeType !== 1 || !inRoot(el0)) return;
      const bl = [el0].concat([].slice.call(el0.querySelectorAll('[style*="width"],[style*="height"],[style*="flex"]')));
      const bk = [];
      bl.forEach((el) => { if (el instanceof HTMLElement && !info.has(el)) { try { const k = barKind(el); if (k) bk.push([el, k]); } catch (e) {} } });
      const sv = [].slice.call(el0.querySelectorAll('circle,path,polyline,polygon,rect'));
      if (el0.matches && el0.matches('circle,path,polyline,polygon,rect')) sv.unshift(el0);
      const rl = [];
      sv.forEach((el) => {
        if (info.has(el) || el.closest(BAR_OFF) || el.closest('defs,clipPath,mask,pattern,marker,symbol')) return;
        try { if (isRing(el)) rl.push(el); else if (isLine(el)) line(b, el); else if (isArea(el)) area(b, el); else if (isSvgBar(el)) svgBar(b, el); else if (isPoint(el)) b.pts.push(el); } catch (e) {}
      });
      bk.forEach((x) => bar(b, x[0], x[1]));
      rings(b, rl);
      points(b);
      rows(b, el0);
      texts(b, el0);
    };
    const clock = (b) => {
      const nodes = b.nodes.slice();
      if (!nodes.length) return;
      const end = Math.max(b.end, b.tend);
      const done = () => nodes.forEach((n) => { const st = nums.get(n); if (st && st.b === b) fin(n); });
      try { const a = D.documentElement.animate({ '--qo-clock': ['0', '1'] }, { duration: end + 60 }); anims.add(a); a.addEventListener('finish', () => { anims.delete(a); done(); }); } catch (e) {}
      setTimeout(done, end + 900);
    };
    const finishAll = () => { anims.forEach((a) => { try { a.finish(); } catch (e) {} }); Array.from(nums.keys()).forEach(fin); };
    const onText = (node, old) => {
      const cur = node.nodeValue;
      if (wrote.get(node) === cur) return;
      const par = node.parentElement;
      if (!par || !node.isConnected || par.closest(NUM_OFF)) { nums.delete(node); return; }
      const st = nums.get(node), parts = parse(cur);
      if (!parts || typing()) { if (st) nums.delete(node); wrote.set(node, cur); return; }
      const base = st ? parse(wrote.get(node) || '') : parse(old || '');
      const from = base ? base.filter(isNum).map((p) => p.val) : null;
      const to = parts.filter(isNum).map((p) => p.val);
      if (!from || from.length !== to.length || base.filter((p) => !isNum(p)).join('|') !== parts.filter((p) => !isNum(p)).join('|') || from.every((v, i) => v === to[i])) { if (st) nums.delete(node); wrote.set(node, cur); return; }
      regNum(null, node, parts, from);
    };
    const onStyle = (el) => {
      const i = info.get(el);
      if (!i || (i.k !== 'x' && i.k !== 'y')) return;
      const w = el.style.width, h = el.style.height, f = el.style.flexGrow;
      if (w === i.w && h === i.h && f === i.f) return;
      const o = { w: i.w, h: i.h, f: i.f };
      i.w = w; i.h = h; i.f = f;
      if (typing() || !el.isConnected) return;
      if (o.w !== w && o.w && w) run(el, [{ width: o.w }, { width: w }], { duration: 600, fill: 'none' });
      else if (o.h !== h && o.h && h) run(el, [{ height: o.h }, { height: h }], { duration: 600, fill: 'none' });
      else if (o.f !== f && o.f && f) run(el, [{ flexGrow: o.f }, { flexGrow: f }], { duration: 600, fill: 'none' });
    };
    const onDash = (el, old) => {
      const i = info.get(el);
      if (!i || i.k !== 'r' || typing()) return;
      const n = dash(el), m = String(old || '').match(/([\d.]+)(?:px)?[\s,]+([\d.]+)/);
      if (!n || !m || (parseFloat(m[1]) === n[0] && parseFloat(m[2]) === n[1])) return;
      run(el, [{ strokeDasharray: m[1] + 'px ' + m[2] + 'px' }, { strokeDasharray: n[0] + 'px ' + n[1] + 'px' }], { duration: 650, fill: 'none' });
    };
    const onShape = (el) => {
      const i = info.get(el);
      if (!i || (i.k !== 'l' && i.k !== 'a') || typing()) return;
      run(el, i.k === 'l' ? WIPE : [{ clipPath: WIPE[0].clipPath, opacity: 0.2 }, { clipPath: WIPE[1].clipPath, opacity: 1 }], { duration: 800, easing: SWEEP });
    };
    const mo = new MutationObserver((recs) => {
      let b = null;
      try {
        for (let i = 0; i < recs.length; i++) {
          const r = recs[i];
          if (r.type === 'childList') {
            if (typing()) continue;
            for (let j = 0; j < r.addedNodes.length; j++) {
              const n = r.addedNodes[j];
              if (!n.isConnected || !inRoot(n)) continue;
              if (n.nodeType === 1) { b = b || mk(); scan(n, b); }
              else if (n.nodeType === 3) { const parts = numOk(n); if (parts) { b = b || mk(); regNum(b, n, parts, null); } }
            }
          } else if (!inRoot(r.target)) continue;
          else if (r.type === 'characterData') onText(r.target, r.oldValue);
          else if (r.type === 'attributes') {
            const a = r.attributeName;
            if (a === 'style') onStyle(r.target);
            else if (a === 'stroke-dasharray') onDash(r.target, r.oldValue);
            else if (a === 'd' || a === 'points') onShape(r.target);
          }
        }
      } catch (e) {}
      if (b) { try { clock(b); } catch (e) {} }
    });
    W.addEventListener('beforeprint', finishAll);
    try { new MutationObserver(() => { if (D.body.hasAttribute('data-dc-capturing')) finishAll(); }).observe(D.body, { attributes: true, attributeFilter: ['data-dc-capturing'] }); } catch (e) {}
    const b0 = mk();
    scan(root(), b0);
    clock(b0);
    mo.observe(D.body, { subtree: true, childList: true, characterData: true, characterDataOldValue: true, attributes: true, attributeOldValue: true, attributeFilter: ['style', 'stroke-dasharray', 'd', 'points'] });
    W.__qoAnimFinish = finishAll;
  } catch (e) {}
}
/*qo-anim:end*/
return { qoAnimInit };
};
F["8d82213ab1"] = function () {
/*qo-korsat:begin v1 — koʻrsatkichlar: davr va filial boʻyicha bitta manba (namuna raqamlar, Hisobot grafiklaridan)*/
const KP = (() => {
  const S = {"kun":{"l":["9","10","11","12","13","14","15","16","17","18","19"],"o":[0.658,1.15,1.642,1.971,1.806,1.477,1.642,1.806,1.642,1.477,1.15],"j":[0.508,0.886,1.267,1.521,1.394,1.14,1.267,1.394,1.267,1.14,0.886]},"hafta":{"l":["Se","Ch","Pa","Ju","Sh","Ya","Bugun"],"o":[17.726,19.361,20.838,22.131,24.32,8.306,16.43],"j":[13.684,14.96,16.092,17.084,18.8,6.417,12.674]},"oy":{"l":["15-noy","16-noy","17-noy","18-noy","19-noy","20-noy","21-noy","22-noy","23-noy","24-noy","25-noy","26-noy","27-noy","28-noy","29-noy","30-noy","1-dek","2-dek","3-dek","4-dek","5-dek","6-dek","7-dek","8-dek","9-dek","10-dek","11-dek","12-dek","13-dek","14-dek"],"o":[8.854,15.864,18.202,21.0,19.356,20.51,23.626,8.277,16.355,16.643,20.221,21.173,21.779,24.837,8.566,17.797,17.336,21.058,19.298,22.587,23.481,8.364,17.047,17.941,18.981,21.693,21.664,24.808,8.825,16.412],"j":[7.354,13.037,13.354,15.691,15.057,16.066,19.615,6.748,13.066,12.316,15.374,17.162,15.864,18.316,6.315,13.672,14.22,15.258,14.653,18.259,18.028,6.027,12.749,13.383,13.931,17.739,17.826,20.192,6.806,12.806]},"yil":{"l":["Yan","Fev","Mar","Apr","May","Iyn","Iyl","Avg","Sen","Okt","Noy","Dek"],"o":[392.3,420.7,533.1,616.9,700.8,729.2,717.7,673.1,616.9,560.8,504.6,460.0],"j":[303.1,324.7,411.6,476.3,540.9,563.2,554.0,519.4,476.3,433.2,389.3,354.7]}};
  const PL = { kun: 'Bugungi', hafta: 'Haftalik', oy: '30 kunlik', yil: 'Yillik' };
  const DL = { kun: 'oʻtgan dushanbaga', hafta: 'oʻtgan haftaga', oy: 'noyabrga', yil: '2025-yilga' };
  const DV = { kun: { '*': 8, or: 9, jm: 7 }, hafta: { '*': 5, or: 6, jm: 4 }, oy: { '*': -4, or: -3, jm: -5 }, yil: { '*': 18, or: 19, jm: 17 } };
  const CK = { kun: { or: 47, jm: 36 }, hafta: { or: 369, jm: 285 }, oy: { or: 1550, jm: 1203 }, yil: { or: 19770, jm: 15295 } };
  const TG = { kun: 32, hafta: 240, oy: 1100, yil: 13000 };
  const sp = (n) => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  const f1 = (n, d) => n.toFixed(d === undefined ? 1 : d).replace('.', ',');
  const mln = (n) => (n >= 1000 ? f1(n / 1000, 2) + ' mlrd' : n >= 100 && n % 1 === 0 ? sp(n) + ' mln' : f1(n) + ' mln');
  const has = (b) => b === '*' || b === 'or' || b === 'jm';
  const ser = (p, b) => { const x = S[p]; if (!has(b)) return x.o.map(() => 0); return b === 'or' ? x.o : b === 'jm' ? x.j : x.o.map((v, i) => Math.round((v + x.j[i]) * 1000) / 1000); };
  const sum = (a) => a.reduce((x, y) => x + y, 0);
  const cks = (p, b) => (b === '*' ? CK[p].or + CK[p].jm : CK[p][b] || 0);
  const br = (b, name) => (b === '*' ? 'hamma filial' : name || b);
  const base = (p, b) => { const d = DV[p][b] === undefined ? 0 : DV[p][b]; return { p, b, lab: S[p].l, up: d >= 0, d: (d >= 0 ? '+' : '−') + Math.abs(d) + '%', ds: DL[p] }; };
  const savdo = (p, b) => {
    const a = ser(p, b), t = sum(a), tg = TG[p] * (b === '*' ? 1 : b === 'or' ? 0.564 : b === 'jm' ? 0.436 : 0) || 1, r = Math.min(1, t / tg);
    return Object.assign(base(p, b), { t, val: mln(t), lbl: PL[p] + ' savdo', ser: a, checks: sp(cks(p, b)), tgt: mln(Math.round(tg)), pct: Math.round(100 * r) + '%', ring: (163.36 * r).toFixed(1), f: (v) => (v >= 100 ? sp(v) : f1(v)) });
  };
  const chek = (p, b) => { const a = ser(p, b), t = sum(a) || 1, n = cks(p, b); return Object.assign(base(p, b), { t: n, val: sp(n) + ' ta', ser: a.map((v) => Math.round(n * v / t)), avg: n ? sp(Math.round(sum(a) * 1000 / n) * 1000) : '0', f: (v) => sp(v) }); };
  const foyda = (p, b) => { const a = ser(p, b).map((v) => v * 0.1967), t = sum(a); return Object.assign(base(p, b), { t, val: sp(Math.round(t * 1000) * 1000), marg: t ? '20%' : '0%', ser: a, f: (v) => (v >= 100 ? sp(v) : f1(v)) }); };
  const ortacha = (p, b) => { const s0 = ser(p, b), n = cks(p, b), t = sum(s0) || 1, w = s0.map((v, i) => 1 + 0.09 * Math.sin(i * 1.7 + (b === 'jm' ? 1 : 0))); const m = n ? t * 1000 / n : 0; return Object.assign(base(p, b), { t: m, val: sp(Math.round(m) * 1000), ser: w.map((x) => Math.round(m * x)), f: (v) => sp(v) }); };
  return (window.QOHis ? window.QOHis.kp : (x) => x)({ S, PL, sp, f1, mln, savdo, chek, foyda, ortacha, br, has });
})();
/*qo-korsat:end*/
return { KP };
};
F["d8ceab23de"] = function () {
const { QX } = __qoU("5ff1af60b9"); /*qo-karta:begin v1 — kartani bosib turib (yoki «⋯», sichqonchaning oʻng tugmasi) sozlash: davr, filial, koʻrinish, oʻlcham, joy, yashirish*/
const KS = (() => {
  const K = 'qo-karta-v1';
  const W = typeof window !== 'undefined' ? window : {};
  let mem = null;
  const read = (k) => { try { return JSON.parse(W.localStorage.getItem(k) || 'null'); } catch (e) { return null; } };
  const uid = () => { const s = read('qo-sess-v1'); return (s && s.staff) || 'ega'; };
  const all = () => { const a = read(K); if (a) mem = a; return mem || {}; };
  const get = (pg) => { const u = all()[uid()] || {}; const p = u[pg] || {}; return { ord: p.ord || [], c: p.c || {} }; };
  const put = (pg, v) => {
    const a = Object.assign({}, all()), id = uid(), u = Object.assign({}, a[id]);
    if (v && (v.ord.length || Object.keys(v.c).length)) u[pg] = v; else delete u[pg];
    a[id] = u; mem = a;
    try { W.localStorage.setItem(K, JSON.stringify(a)); } catch (e) {}
    try { W.dispatchEvent(new CustomEvent('qo-karta')); } catch (e) {}
  };
  // tartib: saqlangan + roʻyxatda yoʻq (yangi) kartalar oʻz joyida
  const seq = (keys, ord) => {
    const o = ord.filter((k) => keys.indexOf(k) >= 0);
    keys.forEach((k, i) => { if (o.indexOf(k) < 0) o.splice(Math.min(i, o.length), 0, k); });
    return o;
  };
  const card = (pg, k, patch) => {
    const st = get(pg), c = Object.assign({}, st.c), n = Object.assign({}, c[k], patch);
    Object.keys(n).forEach((x) => { if (n[x] === null || n[x] === undefined) delete n[x]; });
    if (Object.keys(n).length) c[k] = n; else delete c[k];
    put(pg, { ord: st.ord, c });
  };
  const swap = (pg, keys, a, b) => {
    const st = get(pg), o = seq(keys, st.ord), i = o.indexOf(a), j = o.indexOf(b);
    if (i < 0 || j < 0 || i === j) return;
    o[i] = b; o[j] = a;
    put(pg, { ord: o.join() === keys.join() ? [] : o, c: st.c });
  };
  return { get, put, seq, card, swap, uid };
})();
const KS_PER = { kun: 'Bugun', hafta: 'Hafta', oy: '30 kun', yil: 'Yil' };
const KS_VIEW = { asl: 'Rasm', raqam: 'Raqam', ustun: 'Ustun', chiziq: 'Chiziq' };
const KS_IC = {
  asl: 'M11 2v20c-5.07-.5-9-4.79-9-10s3.93-9.500 9-10zm2.030 0v8.990H22c-.47-4.740-4.240-8.520-8.970-8.990zm0 11.010V22c4.740-.47 8.500-4.250 8.970-8.990h-8.970z',
  raqam: 'M4 17V9H2V7h4v10H4zm18-2a2 2 0 0 1-2 2h-4v-2h4v-2h-2v-2h2V9h-4V7h4a2 2 0 0 1 2 2v1.500c0 .83-.67 1.500-1.500 1.500.83 0 1.500.67 1.500 1.500V15zm-8 0v2H8v-4a2 2 0 0 1 2-2h2V9H8V7h4a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-2v2h4z',
  ustun: 'M5 9.200h3V19H5zM10.600 5h2.800v14h-2.800zm5.600 8H19v6h-2.800z',
  chiziq: 'm3.500 18.490 6-6.010 4 4L22 6.920l-1.410-1.410-7.090 7.970-4-4L2 16.990z'
};
/* self — sahifa; D = { page, brk:[qator uzilishlari], br:[[id,nom]], cards:[{ k, t, w, per, br, v, x:(per,br)=>({val,ser,lab,…}) }] }; R — batafsil oynasi (dt, sp) */
// karta maydonlari: need — kerak huquq (yoki bir nechtasidan bittasi), nb — faqat shu filialniki, both — «Rasm» koʻrinishida hamma filial raqami bor,
// all — raqami filialga ajralmaydi (faqat hamma filialni koʻradigan odamga), lv/lw — bitta filialni koʻradigan odam uchun boshlangʻich koʻrinish va eni
function ksVals(self, D0, R, P) {
  const X = typeof QX === 'undefined' ? null : QX, ega = !X || X.owner(), DB = D0.br || [];
  const may = (c, b) => ega || !c.need || [].concat(c.need).some((h) => X.has(h, b));
  const brs = (c) => (ega || !c.br ? DB : DB.filter((b) => may(c, b[0])));
  const okc = (c) => (c.all && !ega && DB.some((b) => !may(c, b[0])) ? false : c.nb ? may(c, c.nb) : c.br && !ega ? brs(c).length > 0 : may(c));
  const D = Object.assign({}, D0, { cards: D0.cards.filter(okc) });
  const s = self.state || {}, st = KS.get(D.page), keys = D.cards.filter((c) => !c.solo).map((c) => c.k), ord = KS.seq(keys, st.ord);
  const by = {}; D.cards.forEach((c) => { by[c.k] = c; });
  const cur = s.ks && by[s.ks.k] ? by[s.ks.k] : null, sw = s.ksw && by[s.ksw] ? s.ksw : null;
  const upd = (k, patch) => { KS.card(D.page, k, patch); self.setState({ _ks: (s._ks || 0) + 1 }); };
  const WD = { k: '1 1 190px', y: '1 1 calc(50% - 8px)', t: '1 1 100%' };
  const cv = {}, ko = {}, dt = {}, sp = {};
  D.cards.forEach((c) => {
    const o = st.c[c.k] || {}, per = o.p || (c.per ? c.per[0] : '');
    // xodim faqat oʻz joylarining raqamini koʻradi
    const bl = brs(c), lim = !ega && !!c.br && bl.length < DB.length, br = o.b && bl.some((b) => b[0] === o.b) ? o.b : lim ? bl[0][0] : '*';
    const v = o.v && (c.v || []).indexOf(o.v) >= 0 ? o.v : lim && c.lv ? c.lv : lim && c.both && (c.v || []).indexOf('raqam') >= 0 ? 'raqam' : 'asl';
    const x = c.x ? c.x(o.p || '', br) : {};
    const ser = x.ser || [], mx = Math.max.apply(null, ser.concat([0.0001])), n = ser.length, col = c.c || P.b, dim = c.ct || P.bT;
    const step = Math.max(1, Math.ceil(n / 7)), W0 = 300, H0 = 76, yoq = (v === 'ustun' || v === 'chiziq') && !ser.some((q) => q > 0);   // yoq — davrda hech narsa boʻlmagan
    const pt = ser.map((q, i) => [n > 1 ? 4 + i * (W0 - 8) / (n - 1) : W0 / 2, 6 + (H0 - 12) * (1 - q / mx)]);
    const line = pt.map((q, i) => { if (!i) return 'M' + q[0].toFixed(1) + ' ' + q[1].toFixed(1); const a = pt[i - 1], m = (a[0] + q[0]) / 2; return 'C' + m.toFixed(1) + ' ' + a[1].toFixed(1) + ' ' + m.toFixed(1) + ' ' + q[1].toFixed(1) + ' ' + q[0].toFixed(1) + ' ' + q[1].toFixed(1); }).join(' ');
    cv[c.k] = { on: !o.h, o: String((ord.indexOf(c.k) + 1) * 10), f: WD[o.w] || (lim && c.lw) || c.w || '1 1 230px', v, x, asl: v === 'asl', num: v === 'raqam', ust: v === 'ustun' && !yoq, chz: v === 'chiziq' && !yoq, yoq,
      al: c.t + (x.val ? ': ' + x.val : ''), col, dim,
      bars: v === 'ustun' ? ser.map((q, i) => ({ h: Math.max(3, Math.round(100 * q / mx)) + '%', c: i === (x.hi === undefined ? n - 1 : x.hi) ? col : dim, l: (n <= 8 || i % step === 0 || i === n - 1) ? (x.lab || [])[i] || '' : '', t: n <= 8 ? (x.f ? x.f(q) : String(q)) : '' })) : [],
      line: v === 'chiziq' ? line : '', area: v === 'chiziq' && n > 1 ? line + ' L' + pt[n - 1][0].toFixed(1) + ' ' + H0 + ' L' + pt[0][0].toFixed(1) + ' ' + H0 + ' Z' : '',
      lx: v === 'chiziq' ? (x.lab || []).filter((_, i) => i % Math.max(1, Math.ceil(n / 6)) === 0 || i === n - 1).map((l) => ({ l })) : [] };
    ko[c.k] = (e) => {
      if (e && e.stopPropagation) e.stopPropagation();
      const el = e && e.currentTarget && e.currentTarget.closest ? e.currentTarget.closest('.qo-card') : null, r = el ? el.getBoundingClientRect() : null;
      self.setState({ det: null, ksw: null, ks: { k: c.k, r: r ? { x: r.left, y: r.top, w: r.width, h: r.height, vw: window.innerWidth, vh: window.innerHeight } : null } });
    };
    const d0 = R && R.dt ? R.dt[c.k] : null;
    dt[c.k] = (e) => {
      if (sw) {
        if (sw !== c.k) { KS.swap(D.page, keys, sw, c.k); self.say('Joyi almashdi: «' + by[sw].t + '» va «' + c.t + '»'); }
        self.setState({ ksw: null }); return;
      }
      if (d0) d0(e);
    };
    const s0 = R && R.sp ? R.sp[c.k] : null;
    sp[c.k] = sw ? { z: 'auto', ol: sw === c.k ? '3px solid ' + P.b : '2px dashed ' + P.b } : cur && cur.k === c.k ? { z: '57', ol: '3px solid ' + P.b } : (s0 || { z: 'auto', ol: '0 solid transparent' });
  });
  D0.cards.forEach((c) => { if (!okc(c)) { cv[c.k] = { on: false, o: '0', f: '1 1 0px', x: {}, bars: [], lx: [] }; ko[c.k] = () => {}; } });
  const hid = D.cards.map((c) => c.k).filter((k) => (st.c[k] || {}).h);
  const out = {
    cv, ko, ksHid: hid.map((k) => ({ t: by[k].t, al: by[k].t + ' kartasini qaytarish', go: () => { upd(k, { h: null }); self.say('«' + by[k].t + '» kartasi qaytdi'); } })), ksHas: hid.length > 0,
    ksSw: !!sw, ksSwT: sw ? '«' + by[sw].t + '» bilan joy almashadigan kartani bosing' : '', ksSwNo: () => self.setState({ ksw: null }),
    ksOn: !!cur, ksNo: () => self.setState({ ks: null }), ksT: '', ksL: '0px', ksTop: '0px', ksMh: '80vh', ksPer: [], ksBr: [], ksV: [], ksW: [], ksHasPer: false, ksHasBr: false, ksHasV: false, ksHasMv: false
  };
  out.dt = Object.assign({}, R && R.dt, dt); out.sp = Object.assign({}, R && R.sp, sp);
  // batafsil oynasi: xodimga boshqa filial raqamlari chiqmaydi
  const dc = s.det && by[s.det];
  if (dc && R && R.det && !ega && dc.br && brs(dc).length < DB.length) out.det = Object.assign({}, R.det, { value: cv[dc.k].x.val || R.det.value, sub: DB.find((b) => b[0] === brs(dc)[0][0])[1], mLo: '', mHi: '', meter: '0%', why: 'Bu yerda faqat siz ishlaydigan joyning raqami koʻrsatilgan.', tips: [], hasLink: false });
  if (!cur) return out;
  const c = cur, o = st.c[c.k] || {}, G = 14, wW = 328;
  const vw = typeof window !== 'undefined' ? window.innerWidth : 1440, vh = typeof window !== 'undefined' ? window.innerHeight : 900;
  const r = s.ks.r || { x: 260, y: 140, w: 300, h: 150, vw, vh };
  const right = vw - (r.x + r.w) - G >= wW + 8, left = r.x - G >= wW + 8;
  const l = right ? r.x + r.w + G : left ? r.x - G - wW : Math.max(12, Math.min(vw - wW - 12, r.x + r.w / 2 - wW / 2));
  const est = 150 + (c.per ? 74 : 0) + (c.br ? 74 : 0) + ((c.v || []).length > 1 ? 92 : 0) + 130;
  const t = Math.max(12, Math.min(right || left ? r.y : r.y + Math.min(r.h, 120) + G, vh - est - 12));
  const seg = (vals, val, set) => vals.map(([v, label, ic]) => { const on = v === val; return { label, ic: ic || '', on: on ? 'true' : 'false', bg: on ? P.b : P.card2, fg: on ? P.onB : P.text, go: () => set(v) }; });
  const i = ord.indexOf(c.k);
  const mv = (d) => { let j = i + d; while (ord[j] && (st.c[ord[j]] || {}).h) j += d; if (!ord[j]) { self.say(d < 0 ? 'Bu karta eng boshida' : 'Bu karta eng oxirida'); return; } KS.swap(D.page, keys, c.k, ord[j]); self.setState({ ks: null, _ks: (s._ks || 0) + 1 }); self.say('«' + c.t + '» ' + (d < 0 ? 'oldinga' : 'keyinga') + ' surildi'); };
  return Object.assign(out, {
    ksHasMv: !c.solo, ksT: c.t, ksL: l + 'px', ksTop: t + 'px', ksMh: (vh - t - 12) + 'px', ksO: right ? 'left top' : left ? 'right top' : 'center top',
    ksHasPer: !!c.per, ksPer: c.per ? seg(c.per.map((p) => [p, (c.pn || KS_PER)[p] || p]), o.p || c.pd || c.per[0], (v) => upd(c.k, { p: v })) : [],
    ksHasBr: !!c.br && brs(c).length > 1, ksBr: c.br ? seg((brs(c).length < DB.length ? [] : [['*', 'Hammasi']]).concat(brs(c)), o.b || (brs(c).length < DB.length ? brs(c)[0][0] : '*'), (v) => upd(c.k, { b: v === '*' ? null : v })) : [],
    ksHasV: (c.v || []).length > 1, ksV: seg((c.v || ['asl']).map((v) => (c.vn && c.vn[v] ? [v, c.vn[v][0], c.vn[v][1]] : [v, KS_VIEW[v], KS_IC[v]])), cv[c.k].v, (v) => upd(c.k, { v: v === 'asl' && !c.lv ? null : v })),
    ksW: seg([['k', 'Kichik'], ['o', 'Oʻrta'], ['y', 'Yarim'], ['t', 'Toʻliq']], o.w || 'o', (v) => upd(c.k, { w: v === 'o' ? null : v })),
    ksPrev: () => mv(-1), ksNext: () => mv(1), ksPick: () => self.setState({ ks: null, ksw: c.k }),
    ksHide: () => { upd(c.k, { h: 1 }); self.setState({ ks: null }); self.say('«' + c.t + '» yashirildi — pastdagi «Yashirilgan kartalar» qatoridan qaytarasiz'); },
    ksRst: () => { const n = KS.get(D.page); const cc = Object.assign({}, n.c); delete cc[c.k]; KS.put(D.page, { ord: n.ord, c: cc }); self.setState({ ks: null, _ks: (s._ks || 0) + 1 }); self.say('«' + c.t + '» asl holatiga qaytdi'); },
    ksRstAll: () => { KS.put(D.page, null); self.setState({ ks: null, _ks: (s._ks || 0) + 1 }); self.say('Shu sahifadagi hamma karta asl holatiga qaytdi'); }
  });
}
function qoBosInit() {
  const W = typeof window !== 'undefined' ? window : null, D = typeof document !== 'undefined' ? document : null;
  if (!W || !D || W.__qoBos) return;
  W.__qoBos = 1;
  const MS = 480, MOVE = 12, SKIP = 'a,button:not(.qo-more),input,select,textarea,label,[role="switch"],[role="slider"],[data-qo-nobos]';
  let tm = 0, card = null, x0 = 0, y0 = 0, eat = 0, last = 0;
  const off = () => { clearTimeout(tm); if (card) card.classList.remove('qo-hold'); card = null; };
  const find = (e) => { const g = e.target; if (!g || !g.closest) return null; const c = g.closest('.qo-card'); if (!c || (g.closest(SKIP) && c.contains(g.closest(SKIP)))) return null; return c.querySelector('.qo-dots') ? c : null; };
  const fire = (c) => { const b = c.querySelector('.qo-dots'); last = Date.now(); if (b) b.click(); };
  D.addEventListener('pointerdown', (e) => {
    off();
    if (e.button) return;
    const c = find(e);
    if (!c) return;
    card = c; x0 = e.clientX; y0 = e.clientY; c.classList.add('qo-hold');
    tm = setTimeout(() => { const q = card; off(); if (!q) return; eat = 1; try { if (W.navigator.vibrate) W.navigator.vibrate(14); } catch (er) {} fire(q); }, MS);
  }, true);
  D.addEventListener('pointermove', (e) => { if (card && Math.abs(e.clientX - x0) + Math.abs(e.clientY - y0) > MOVE) off(); }, true);
  D.addEventListener('pointerup', () => { off(); if (eat === 1) eat = Date.now(); }, true);
  D.addEventListener('pointercancel', () => { off(); if (eat === 1) eat = Date.now(); }, true);
  D.addEventListener('scroll', off, true);
  W.addEventListener('blur', off);
  // bosib turilgandan keyin barmoq koʻtarilganda chiqadigan oddiy bosish hisobga olinmaydi
  D.addEventListener('click', (e) => { if (e.isTrusted && eat && (eat === 1 || Date.now() - eat < 450)) { e.preventDefault(); e.stopPropagation(); } if (e.isTrusted) eat = 0; }, true);
  D.addEventListener('contextmenu', (e) => { const c = find(e); if (!c) return; e.preventDefault(); if (Date.now() - last > 700) { off(); fire(c); } });
}
/*qo-karta:end*/
return { KS, KS_PER, KS_VIEW, KS_IC, ksVals, qoBosInit };
};
F["e479b8d4d4"] = function () {
/*qo-db:begin v2 — umumiy maʼlumot: mahsulotlar, filiallar, rasmlar, hodisalar. Kanvasda localStorage, kompyuter ilovasida diskda.*/
const QDB = (function () {
  const W = typeof window !== 'undefined' ? window : {};
  const KEY = 'qo-db-v1', IMG = 'qo-img-v1-', PICK = 'qo-card-v1';
  const SEED = {"pr": [["P001", "VVG 3×6 mm² kabel", 0, "m", 38000, 200, 270, 34, 4, 400, 400, 75, 65, 20, 20, 18, 14, 0], ["P002", "VVG 3×2,5 mm² kabel", 0, "m", 19500, 325, 175, 0, 0, 550, 450, 80, 65, 22, 18, 18, 14.68, 0], ["P003", "VVG 3×1,5 mm² kabel", 0, "m", 12500, 275, 500, 0, 0, 550, 800, 80, 55, 22, 15, 18, 12.37, 0], ["P004", "VVG 2×2,5 mm² kabel", 0, "m", 13500, 150, 250, 0, 0, 400, 400, 50, 40, 14, 10, 12, 8.53, 0], ["P005", "VVG 2×1,5 mm² kabel", 0, "m", 9000, 425, 325, 0, 0, 700, 550, 50, 40, 14, 11, 12, 9.18, 0], ["P006", "VVG 3×4 mm² kabel", 0, "m", 27000, 75, 75, 0, 0, 250, 150, 30, 20, 8, 5, 7, 4.23, 0], ["P007", "PVS 3×2,5 sim", 0, "m", 17500, 425, 250, 0, 0, 700, 400, 50, 45, 14, 12, 12, 9.93, 0], ["P008", "PVS 3×1,5 sim", 0, "m", 11500, 475, 125, 0, 0, 800, 450, 80, 60, 22, 16, 18, 13.59, 0], ["P009", "PVS 2×1,5 sim", 0, "m", 8000, 225, 100, 0, 0, 400, 300, 50, 40, 14, 10, 12, 8.73, 0], ["P010", "PVS 2×0,75 sim", 0, "m", 4500, 175, 250, 0, 0, 300, 400, 30, 30, 8, 8, 7, 6.37, 0], ["P011", "ShVVP 2×0,75 sim", 0, "m", 3800, 50, 36, 0, 0, 250, 150, 30, 20, 8, 5, 7, 4.5, 0], ["P012", "PV-1 2,5 mm² sim", 0, "m", 5000, 475, 100, 0, 0, 800, 250, 50, 35, 14, 9, 12, 7.22, 0], ["P013", "Antenna kabeli RG-6", 0, "m", 3500, 45, 75, 0, 0, 100, 150, 15, 10, 4, 2, 3, 1.87, 0], ["P014", "Internet kabeli UTP 5e", 0, "m", 3000, 75, 200, 0, 0, 250, 350, 30, 20, 8, 5, 7, 4.43, 0], ["P015", "Tashqi rozetka 16A IP44", 1, "dona", 35000, 14, 7, 0, 0, 30, 30, 10, 10, 4, 4, 2, 1, 0], ["P016", "Taqsimlash qutisi 80×80 mm", 1, "dona", 11500, 16, 12, 0, 0, 60, 40, 20, 15, 6, 6, 4, 3, 0], ["P017", "Klemma WAGO 3 simli", 1, "dona", 7600, 400, 250, 0, 0, 600, 400, 100, 80, 40, 40, 20, 12, 0], ["P018", "Ichki rozetka, 1 oʻrinli", 1, "dona", 18000, 450, 155, 0, 0, 720, 320, 65, 45, 18, 13, 15, 10.45, 0], ["P019", "Ichki rozetka, 2 oʻrinli", 1, "dona", 32000, 32, 61, 0, 0, 120, 101, 20, 15, 5, 4, 4, 3.39, 0], ["P020", "Viklyuchatel, 1 klavishli", 1, "dona", 16000, 675, 125, 0, 0, 1080, 320, 65, 45, 18, 13, 15, 10.55, 0], ["P021", "Viklyuchatel, 2 klavishli", 1, "dona", 22000, 140, 40, 0, 0, 230, 90, 20, 15, 5, 3, 4, 2.82, 0], ["P022", "Uzaytirgich 3 m, 4 rozetka", 1, "dona", 65000, 30, 56, 0, 0, 60, 89, 10, 10, 2, 2, 2, 1.39, 0], ["P023", "Vilka 16A", 1, "dona", 9000, 180, 60, 0, 0, 290, 100, 20, 15, 5, 3, 4, 2.73, 0], ["P024", "Podrozetnik Ø68", 1, "dona", 1500, 600, 355, 0, 0, 960, 570, 65, 45, 18, 12, 15, 10.2, 0], ["P025", "Gofra truba 20 mm", 1, "m", 1500, 550, 450, 0, 0, 900, 750, 80, 50, 22, 14, 18, 11.4, 0], ["P026", "Kabel kanal 25×16, 2 m", 1, "dona", 6500, 240, 85, 0, 0, 390, 170, 35, 25, 10, 7, 8, 5.68, 0], ["P027", "Izolenta PVX 19 mm", 1, "dona", 5000, 270, 235, 0, 0, 450, 400, 65, 60, 18, 16, 15, 13.17, 0], ["P028", "Klemma WAGO 2 simli", 1, "dona", 5500, 95, 60, 0, 0, 240, 150, 35, 25, 10, 6, 8, 4.85, 0], ["P029", "Klemma WAGO 5 simli", 1, "dona", 11000, 70, 35, 0, 0, 120, 100, 20, 15, 5, 4, 4, 3.04, 0], ["P030", "Kabel styajka 200 mm, 100 dona", 1, "paket", 18000, 80, 38, 0, 0, 128, 60, 10, 10, 2, 2, 2, 1.73, 0], ["P031", "Avtomat 1P 16A", 2, "dona", 38000, 270, 125, 0, 0, 432, 200, 25, 20, 7, 5, 6, 4.15, 0], ["P032", "Avtomat 1P 25A", 2, "dona", 40000, 180, 61, 0, 0, 288, 101, 20, 15, 5, 4, 4, 3.38, 0], ["P033", "Avtomat 2P 32A", 2, "dona", 95000, 16, 22, 0, 0, 60, 55, 10, 10, 2, 2, 2, 1.85, 0], ["P034", "Avtomat 3P 40A", 2, "dona", 160000, 7, 0, 0, 0, 11, 19, 2, 2, 1, 1, 0.3, 0.26, 0], ["P035", "UZO 2P 40A 30 mA", 2, "dona", 220000, 3, 3, 0, 0, 9, 8, 2, 2, 1, 1, 0.3, 0.28, 0], ["P036", "Difavtomat 1P+N 16A", 2, "dona", 210000, 12, 2, 0, 0, 19, 6, 2, 2, 1, 1, 0.3, 0.2, 0], ["P037", "Shchit 12 modulli, ichki", 2, "dona", 180000, 5, 3, 0, 0, 9, 7, 2, 2, 1, 1, 0.3, 0.26, 0], ["P038", "Shchit 6 modulli, tashqi", 2, "dona", 75000, 44, 42, 0, 0, 70, 67, 10, 10, 2, 2, 2, 1.63, 0], ["P039", "Elektr hisoblagich, 1 fazali", 2, "dona", 320000, 6, 2, 0, 0, 9, 4, 1, 1, 1, 1, 0, 0, 71], ["P040", "Kuchlanish relesi 40A", 2, "dona", 260000, 8, 3, 0, 0, 12, 5, 2, 2, 1, 1, 0.3, 0.19, 0], ["P041", "LED lampa E27 12W", 3, "dona", 12000, 32, 90, 0, 0, 200, 200, 40, 35, 15, 15, 8, 6, 0], ["P042", "LED lampa E27 9W", 3, "dona", 9500, 150, 140, 0, 0, 450, 430, 65, 60, 18, 17, 15, 14.12, 0], ["P043", "LED lampa E27 15W", 3, "dona", 14500, 175, 155, 0, 0, 280, 250, 35, 35, 10, 9, 8, 7.15, 0], ["P044", "LED lampa E27 20W", 3, "dona", 19000, 40, 50, 0, 0, 120, 90, 20, 15, 5, 3, 4, 2.74, 0], ["P045", "LED lampa E14 7W, sham", 3, "dona", 11000, 160, 25, 0, 0, 260, 80, 20, 15, 5, 3, 4, 2.6, 0], ["P046", "LED panel 60×60, 40W", 3, "dona", 165000, 3, 5, 0, 0, 9, 8, 2, 2, 1, 1, 0.3, 0.27, 0], ["P047", "LED panel dumaloq 18W", 3, "dona", 48000, 52, 11, 0, 0, 83, 41, 10, 10, 2, 2, 2, 1.38, 0], ["P048", "LED projektor 50W", 3, "dona", 120000, 7, 4, 0, 0, 18, 14, 3, 3, 1, 1, 0.6, 0.48, 0], ["P049", "LED projektor 100W", 3, "dona", 220000, 14, 2, 0, 0, 22, 5, 2, 2, 1, 1, 0.3, 0.18, 0], ["P050", "LED lenta 5 m", 3, "dona", 85000, 8, 9, 0, 0, 30, 18, 5, 3, 1, 1, 1, 0.62, 0], ["P051", "Patron E27", 3, "dona", 6000, 210, 90, 0, 0, 340, 220, 35, 35, 10, 9, 8, 7.36, 0], ["P052", "Chiroq IP65, choʻzinchoq", 3, "dona", 95000, 35, 11, 0, 0, 56, 18, 5, 3, 1, 1, 1, 0.6, 0], ["P053", "LED trubka T8 18W", 3, "dona", 28000, 60, 15, 0, 0, 100, 50, 10, 10, 2, 2, 2, 1.65, 0], ["P054", "Datchikli chiroq", 3, "dona", 45000, 35, 8, 0, 0, 56, 25, 5, 5, 1, 1, 1, 0.85, 0], ["P055", "PPR truba Ø20 PN20", 4, "m", 10000, 320, 180, 0, 0, 400, 300, 115, 95, 30, 30, 12, 9, 0], ["P056", "PPR truba Ø25 PN20", 4, "m", 14500, 150, 350, 0, 0, 400, 600, 100, 65, 14, 9, 12, 7.52, 0], ["P057", "PPR truba Ø32 PN20", 4, "m", 22000, 175, 75, 0, 0, 300, 150, 60, 40, 8, 6, 7, 4.63, 0], ["P058", "PPR mufta Ø20", 4, "dona", 1500, 150, 220, 0, 0, 450, 360, 125, 85, 18, 12, 15, 9.99, 0], ["P059", "PPR burchak 90° Ø20", 4, "dona", 2000, 150, 155, 0, 0, 450, 390, 125, 105, 18, 15, 15, 12.82, 0], ["P060", "PPR troynik Ø20", 4, "dona", 2500, 390, 240, 0, 0, 630, 410, 125, 110, 18, 16, 15, 13.39, 0], ["P061", "PPR amerikanka Ø20", 4, "dona", 28000, 20, 25, 0, 0, 60, 40, 20, 15, 2, 2, 2, 1.3, 0], ["P062", "PPR sharli kran Ø20", 4, "dona", 45000, 120, 107, 0, 0, 192, 171, 35, 30, 5, 4, 4, 3.06, 0], ["P063", "PPR rezbali burchak Ø20×1/2", 4, "dona", 12000, 240, 195, 0, 0, 390, 320, 70, 40, 10, 6, 8, 4.84, 0], ["P064", "PPR mufta Ø25", 4, "dona", 2200, 240, 105, 0, 0, 390, 170, 70, 40, 10, 6, 8, 4.82, 0], ["P065", "PPR burchak 90° Ø25", 4, "dona", 3000, 175, 245, 0, 0, 280, 400, 70, 55, 10, 7, 8, 6.18, 0], ["P066", "PPR troynik Ø25", 4, "dona", 3800, 40, 100, 0, 0, 120, 160, 35, 30, 5, 4, 4, 3.38, 0], ["P067", "PPR sharli kran Ø25", 4, "dona", 62000, 20, 46, 0, 0, 60, 73, 20, 15, 2, 2, 2, 1.76, 0], ["P068", "PPR zaglushka Ø20", 4, "dona", 1200, 70, 70, 0, 0, 120, 120, 35, 30, 5, 4, 4, 3.16, 0], ["P069", "PPR aylanma (obvod) Ø20", 4, "dona", 6500, 160, 165, 0, 0, 260, 270, 35, 30, 5, 4, 4, 3.65, 0], ["P070", "PPR qisqich Ø20", 4, "dona", 800, 95, 140, 0, 0, 240, 230, 70, 50, 10, 7, 8, 5.47, 0], ["P071", "Smesitel rakovina uchun", 5, "dona", 200000, 9, 6, 0, 0, 12, 8, 2, 2, 1, 1, 0, 0, 64], ["P072", "Smesitel oshxona uchun", 5, "dona", 320000, 3, 2, 0, 0, 9, 5, 5, 3, 1, 1, 0.3, 0.18, 0], ["P073", "Smesitel vanna uchun, dush bilan", 5, "dona", 450000, 2, 2, 0, 0, 4, 4, 1, 1, 1, 1, 0, 0, 96], ["P074", "Sharli kran 1/2\"", 5, "dona", 38000, 32, 27, 0, 0, 120, 80, 35, 25, 5, 3, 4, 2.68, 0], ["P075", "Sharli kran 3/4\"", 5, "dona", 55000, 30, 76, 0, 0, 60, 121, 20, 20, 2, 2, 2, 1.89, 0], ["P076", "Egiluvchan shlang 60 sm", 5, "dona", 25000, 160, 125, 0, 0, 260, 200, 35, 30, 5, 4, 4, 3.18, 0], ["P077", "Sifon rakovina uchun", 5, "dona", 45000, 70, 54, 0, 0, 112, 86, 20, 15, 2, 2, 2, 1.54, 0], ["P078", "Sifon vanna uchun", 5, "dona", 85000, 35, 17, 0, 0, 56, 28, 10, 10, 1, 1, 1, 0.95, 0], ["P079", "Dush shlangi 1,5 m", 5, "dona", 40000, 80, 16, 0, 0, 128, 40, 20, 15, 2, 2, 2, 1.34, 0], ["P080", "Unitaz bachok armaturasi", 5, "dona", 120000, 3, 4, 0, 0, 9, 6, 5, 3, 1, 1, 0.3, 0.18, 0], ["P081", "FUM lenta", 5, "dona", 4000, 450, 300, 0, 0, 720, 480, 125, 115, 18, 16, 15, 13.57, 0], ["P082", "Zigʻir tola (paket)", 5, "dona", 8000, 70, 105, 0, 0, 120, 170, 35, 30, 5, 4, 4, 3.47, 0], ["P083", "Kanalizatsiya trubasi Ø50, 1 m", 6, "dona", 18000, 240, 120, 0, 0, 390, 200, 70, 55, 10, 8, 8, 6.61, 0], ["P084", "Kanalizatsiya trubasi Ø110, 2 m", 6, "dona", 85000, 80, 50, 0, 0, 128, 80, 20, 15, 2, 2, 2, 1.25, 0], ["P085", "Kanalizatsiya trubasi Ø50, 2 m", 6, "dona", 32000, 52, 32, 0, 0, 83, 51, 20, 10, 2, 1, 2, 1.23, 0], ["P086", "Burchak Ø50, 45°", 6, "dona", 6000, 240, 290, 0, 0, 390, 470, 70, 55, 10, 8, 8, 6.39, 0], ["P087", "Burchak Ø110, 90°", 6, "dona", 22000, 45, 30, 0, 0, 80, 60, 20, 15, 2, 2, 2, 1.74, 0], ["P088", "Troynik Ø50", 6, "dona", 9000, 60, 95, 0, 0, 120, 160, 35, 30, 5, 4, 4, 3.15, 0], ["P089", "Troynik Ø110", 6, "dona", 30000, 10, 8, 0, 0, 30, 22, 10, 10, 1, 1, 1, 0.76, 0], ["P090", "Reviziya Ø110", 6, "dona", 35000, 15, 14, 0, 0, 30, 23, 10, 10, 1, 1, 1, 0.79, 0], ["P091", "Unitaz gofrasi", 6, "dona", 38000, 36, 43, 0, 0, 60, 68, 20, 10, 2, 1, 2, 1.22, 0], ["P092", "Dush trapi", 6, "dona", 95000, 12, 20, 0, 0, 30, 32, 10, 10, 1, 1, 1, 0.78, 0], ["P093", "Samorez 3.5×35 qora", 7, "kg", 30000, 16, 3, 0, 0, 40, 40, 15, 10, 4, 4, 2, 1, 0], ["P094", "Samorez 3.5×25 qora", 7, "kg", 30000, 25, 20, 0, 0, 80, 60, 20, 15, 3, 2, 2.5, 1.75, 0], ["P095", "Samorez 3.5×51 qora", 7, "kg", 30000, 60, 45, 0, 0, 100, 80, 10, 10, 2, 2, 1.5, 1.27, 0], ["P096", "Tom samorezi 4.8×35", 7, "kg", 42000, 50, 25, 0, 0, 80, 40, 10, 10, 2, 1, 1.5, 1.22, 0], ["P097", "Metall samorez 4.2×13 (klop)", 7, "kg", 36000, 15, 7, 0, 0, 50, 30, 10, 10, 2, 1, 1.5, 0.93, 0], ["P098", "Dyubel 6×40, 100 dona", 7, "paket", 12000, 108, 71, 0, 0, 180, 141, 40, 30, 7, 6, 6, 4.72, 0], ["P099", "Dyubel 8×50, 100 dona", 7, "paket", 18000, 140, 39, 0, 0, 224, 98, 25, 25, 5, 4, 4, 3.27, 0], ["P100", "Dyubel-mix 6×40, 100 dona", 7, "paket", 25000, 210, 80, 0, 0, 336, 133, 40, 30, 7, 5, 6, 4.44, 0], ["P101", "Dyubel-mix 8×60, 100 dona", 7, "paket", 38000, 40, 37, 0, 0, 120, 92, 25, 20, 5, 4, 4, 3.07, 0], ["P102", "Mix 50 mm", 7, "kg", 18000, 50, 50, 0, 0, 80, 80, 10, 10, 2, 2, 1.5, 1.31, 0], ["P103", "Mix 100 mm", 7, "kg", 17000, 50, 9, 0, 0, 80, 30, 10, 10, 2, 1, 1.5, 0.91, 0], ["P104", "Anker bolt M10×100", 7, "dona", 6500, 160, 90, 0, 0, 260, 150, 25, 25, 5, 4, 4, 3.47, 0], ["P105", "Bolt M10×50 gayka bilan", 7, "dona", 2500, 40, 75, 0, 0, 120, 120, 25, 25, 5, 4, 4, 3.4, 0], ["P106", "Shpilka M10, 1 m", 7, "dona", 12000, 50, 15, 0, 0, 80, 60, 15, 15, 2, 2, 2, 1.86, 0], ["P107", "Kimyoviy anker 300 ml", 7, "dona", 95000, 7, 2, 0, 0, 12, 7, 3, 3, 1, 1, 0.4, 0.26, 0], ["P108", "Perforirlangan burchak 40×40", 7, "dona", 3500, 105, 30, 0, 0, 170, 80, 25, 20, 5, 3, 4, 2.49, 0], ["P109", "Bolgʻa 500 g", 8, "dona", 55000, 35, 18, 0, 0, 56, 28, 10, 5, 1, 1, 1, 0.7, 0], ["P110", "Ruletka 5 m", 8, "dona", 35000, 104, 98, 0, 0, 166, 156, 25, 25, 5, 4, 4, 3.25, 0], ["P111", "Ruletka 7,5 m", 8, "dona", 48000, 70, 40, 0, 0, 112, 64, 15, 15, 2, 2, 2, 1.84, 0], ["P112", "Daraja (uroven) 60 sm", 8, "dona", 65000, 8, 30, 0, 0, 30, 48, 10, 10, 1, 1, 1, 0.87, 0], ["P113", "Otvertka toʻplami, 6 dona", 8, "dona", 75000, 12, 36, 0, 0, 30, 57, 10, 10, 1, 1, 1, 0.81, 0], ["P114", "Passatij 200 mm", 8, "dona", 55000, 36, 66, 0, 0, 60, 105, 15, 15, 2, 2, 2, 1.65, 0], ["P115", "Kusachka 160 mm", 8, "dona", 45000, 45, 16, 0, 0, 72, 25, 10, 5, 1, 1, 1, 0.71, 0], ["P116", "Qurilish pichogʻi", 8, "dona", 15000, 95, 90, 0, 0, 240, 230, 50, 50, 10, 9, 8, 7.5, 0], ["P117", "Shpatel 100 mm", 8, "dona", 18000, 30, 25, 0, 0, 120, 100, 25, 20, 5, 4, 4, 3.1, 0], ["P118", "Shpatel 350 mm", 8, "dona", 35000, 20, 22, 0, 0, 60, 55, 15, 15, 2, 2, 2, 1.86, 0], ["P119", "Kelma (mastarka)", 8, "dona", 28000, 35, 40, 0, 0, 60, 70, 15, 10, 2, 1, 2, 1.21, 0], ["P120", "Kalit toʻplami 8–19", 8, "dona", 120000, 3, 2, 0, 0, 4, 4, 1, 1, 1, 1, 0, 0, 58], ["P121", "Indikator otvertka", 8, "dona", 12000, 120, 90, 0, 0, 240, 190, 50, 40, 10, 7, 8, 6.1, 0], ["P122", "Gaz kaliti №2", 8, "dona", 65000, 40, 10, 0, 0, 64, 20, 10, 5, 1, 1, 1, 0.67, 0], ["P123", "Kesish diski 125 mm, metall", 9, "dona", 9000, 150, 285, 0, 0, 450, 460, 95, 85, 18, 16, 15, 12.99, 0], ["P124", "Kesish diski 230 mm, metall", 9, "dona", 18000, 70, 25, 0, 0, 120, 100, 25, 25, 5, 4, 4, 3.28, 0], ["P125", "Olmos disk 125 mm, beton", 9, "dona", 55000, 0, 45, 0, 0, 70, 72, 15, 15, 2, 2, 2, 1.72, 0], ["P126", "Jilvir diski 125 mm, P40", 9, "dona", 6000, 30, 100, 0, 0, 120, 160, 25, 25, 5, 5, 4, 3.78, 0], ["P127", "Burgʻu uchi SDS 6 mm", 9, "dona", 18000, 175, 185, 0, 0, 280, 300, 50, 45, 10, 9, 8, 7.13, 0], ["P128", "Burgʻu uchi SDS 8 mm", 9, "dona", 22000, 60, 65, 0, 0, 120, 110, 25, 20, 5, 4, 4, 3.01, 0], ["P129", "Metall parmasi 6 mm", 9, "dona", 9000, 70, 125, 0, 0, 120, 200, 25, 20, 5, 3, 4, 2.76, 0], ["P130", "Koronka 68 mm", 9, "dona", 65000, 8, 21, 0, 0, 30, 33, 10, 5, 1, 1, 1, 0.79, 0], ["P131", "Bita PH2, 10 dona", 9, "dona", 25000, 25, 15, 0, 0, 60, 50, 15, 10, 2, 2, 2, 1.42, 0], ["P132", "Mikser nasadkasi", 9, "dona", 45000, 10, 7, 0, 0, 30, 21, 10, 5, 1, 1, 1, 0.71, 0], ["P133", "Suv emulsiyasi oq, 25 kg", 10, "dona", 260000, 16, 11, 0, 0, 25, 17, 5, 5, 1, 1, 0.6, 0.52, 0], ["P134", "Suv emulsiyasi oq, 10 kg", 10, "dona", 120000, 18, 23, 0, 0, 36, 36, 10, 5, 1, 1, 1.2, 0.78, 0], ["P135", "Fasad boʻyogʻi, 15 kg", 10, "dona", 340000, 7, 4, 0, 0, 11, 6, 3, 2, 1, 1, 0.3, 0.22, 0], ["P136", "Emal PF-115 oq, 2,7 kg", 10, "dona", 85000, 36, 68, 0, 0, 60, 108, 10, 10, 2, 2, 2, 1.69, 0], ["P137", "Emal PF-115 jigarrang, 2,7 kg", 10, "dona", 85000, 8, 18, 0, 0, 30, 28, 5, 5, 1, 1, 1, 0.68, 0], ["P138", "Parket laki, 2,5 l", 10, "dona", 120000, 4, 4, 0, 0, 6, 6, 2, 2, 1, 1, 0.15, 0.14, 0], ["P139", "Gruntovka chuqur, 10 l", 10, "dona", 85000, 48, 169, 0, 0, 120, 270, 25, 20, 5, 4, 4, 3.75, 0], ["P140", "Betonokontakt, 20 kg", 10, "dona", 180000, 8, 2, 0, 0, 12, 6, 3, 2, 1, 1, 0.3, 0.23, 0], ["P141", "Kolor (pigment) 100 ml", 10, "dona", 15000, 120, 140, 0, 0, 200, 230, 25, 20, 5, 4, 4, 3.51, 0], ["P142", "Erituvchi 646, 1 l", 10, "dona", 25000, 20, 20, 0, 0, 60, 50, 10, 10, 2, 2, 2, 1.49, 0], ["P143", "Valik 250 mm", 10, "dona", 35000, 24, 51, 0, 0, 60, 81, 10, 10, 2, 2, 2, 1.71, 0], ["P144", "Moʻyqalam 50 mm", 10, "dona", 12000, 65, 155, 0, 0, 240, 250, 45, 35, 10, 7, 8, 5.94, 0], ["P145", "Malyar lentasi 48 mm", 10, "dona", 15000, 240, 255, 0, 0, 390, 410, 45, 40, 10, 9, 8, 7.25, 0], ["P146", "Aerozol boʻyoq", 10, "dona", 30000, 22, 10, 0, 0, 35, 24, 5, 5, 1, 1, 1, 0.82, 0], ["P147", "Sement M400, 50 kg", 11, "qop", 65000, 36, 81, 0, 0, 180, 162, 25, 25, 7, 7, 6, 5.42, 0], ["P148", "Sement M500, 50 kg", 11, "qop", 75000, 32, 39, 0, 0, 120, 77, 20, 15, 5, 3, 4, 2.58, 0], ["P149", "Kafel kleyi, 25 kg", 11, "qop", 55000, 60, 58, 0, 0, 180, 145, 25, 25, 7, 6, 6, 4.84, 0], ["P150", "Shpaklyovka start, 25 kg", 11, "qop", 60000, 60, 31, 0, 0, 120, 78, 20, 15, 5, 3, 4, 2.6, 0], ["P151", "Shpaklyovka finish, 20 kg", 11, "qop", 75000, 48, 32, 0, 0, 120, 81, 20, 15, 5, 3, 4, 2.7, 0], ["P152", "Gips suvoq, 30 kg", 11, "qop", 70000, 24, 27, 0, 0, 120, 100, 20, 15, 5, 4, 4, 3.36, 0], ["P153", "Alebastr, 25 kg", 11, "qop", 40000, 30, 15, 0, 0, 60, 37, 10, 10, 2, 2, 2, 1.25, 0], ["P154", "Qum-sement aralashmasi, 40 kg", 11, "qop", 35000, 20, 24, 0, 0, 60, 47, 10, 10, 2, 2, 2, 1.59, 0], ["P155", "Quyma pol, 25 kg", 11, "qop", 95000, 10, 13, 0, 0, 30, 25, 5, 5, 1, 1, 1, 0.85, 0], ["P156", "Fuga (zatirka), 2 kg", 11, "dona", 25000, 45, 75, 0, 0, 80, 120, 10, 10, 2, 2, 2, 1.69, 0], ["P157", "Gipsokarton kleyi, 30 kg", 11, "qop", 85000, 12, 7, 0, 0, 30, 27, 5, 5, 1, 1, 1, 0.92, 0], ["P158", "Ohak, 25 kg", 11, "qop", 30000, 6, 11, 0, 0, 30, 26, 5, 5, 1, 1, 1, 0.89, 0], ["P159", "Montaj koʻpigi 750 ml", 12, "dona", 55000, 72, 56, 0, 0, 180, 112, 35, 25, 7, 5, 6, 3.76, 0], ["P160", "Montaj koʻpigi, pistoletli 750 ml", 12, "dona", 65000, 140, 57, 0, 0, 224, 113, 25, 25, 5, 5, 4, 3.78, 0], ["P161", "Silikon germetik, shaffof 280 ml", 12, "dona", 28000, 180, 165, 0, 0, 290, 270, 35, 30, 7, 7, 6, 5.45, 0], ["P162", "Silikon germetik, oq 280 ml", 12, "dona", 28000, 140, 30, 0, 0, 230, 100, 25, 20, 5, 4, 4, 3.25, 0], ["P163", "Akril germetik 280 ml", 12, "dona", 20000, 30, 50, 0, 0, 60, 80, 10, 10, 2, 2, 2, 1.83, 0], ["P164", "Suyuq mix 400 g", 12, "dona", 35000, 24, 54, 0, 0, 60, 86, 10, 10, 2, 2, 2, 1.79, 0], ["P165", "PVA kley 1 kg", 12, "dona", 18000, 70, 75, 0, 0, 120, 120, 25, 20, 5, 4, 4, 3.31, 0], ["P166", "Universal kley 125 ml", 12, "dona", 25000, 70, 55, 0, 0, 120, 90, 10, 10, 2, 2, 2, 1.86, 0], ["P167", "Germetik pistoleti", 12, "dona", 30000, 24, 37, 0, 0, 60, 59, 10, 10, 2, 2, 2, 1.43, 0], ["P168", "Koʻpik tozalagich 500 ml", 12, "dona", 35000, 22, 17, 0, 0, 35, 27, 5, 5, 1, 1, 1, 0.77, 0], ["P169", "Gipsokarton 12,5 mm", 13, "list", 75000, 40, 34, 0, 0, 150, 102, 25, 15, 6, 4, 5, 3.43, 0], ["P170", "Gipsokarton namga chidamli", 13, "list", 95000, 12, 26, 0, 0, 60, 51, 10, 10, 2, 2, 2, 1.72, 0], ["P171", "Profil CD 60, 3 m", 13, "dona", 32000, 132, 117, 0, 0, 211, 187, 25, 20, 7, 5, 6, 4.49, 0], ["P172", "Profil UD 27, 3 m", 13, "dona", 24000, 240, 95, 0, 0, 390, 160, 25, 20, 7, 5, 6, 4.21, 0], ["P173", "Profil CW 50, 3 m", 13, "dona", 38000, 70, 47, 0, 0, 112, 75, 10, 10, 2, 2, 2, 1.58, 0], ["P174", "Profil UW 50, 3 m", 13, "dona", 30000, 44, 47, 0, 0, 70, 75, 10, 10, 2, 2, 2, 1.35, 0], ["P175", "Toʻgʻri osma", 13, "dona", 2500, 320, 105, 0, 0, 520, 220, 35, 35, 10, 9, 8, 7.09, 0], ["P176", "Krab birikma", 13, "dona", 3500, 30, 115, 0, 0, 120, 190, 20, 15, 5, 3, 4, 2.61, 0], ["P177", "Serpyanka 50 mm, 45 m", 13, "dona", 22000, 120, 150, 0, 0, 200, 240, 20, 20, 5, 4, 4, 3.69, 0], ["P178", "Burchak profil 3 m", 13, "dona", 12000, 360, 60, 0, 0, 580, 230, 35, 35, 10, 9, 8, 7.55, 0], ["P179", "Penoplast 50 mm", 14, "list", 28000, 16, 16, 0, 0, 60, 40, 10, 10, 2, 2, 2, 1.36, 0], ["P180", "Penoplast 100 mm", 14, "list", 55000, 10, 10, 0, 0, 30, 19, 5, 3, 1, 1, 1, 0.66, 0], ["P181", "Mineral paxta 50 mm, rulon", 14, "rulon", 280000, 2, 1, 0, 0, 6, 5, 2, 2, 1, 1, 0.2, 0.18, 0], ["P182", "Penofol 5 mm", 14, "m²", 9000, 320, 60, 0, 0, 520, 160, 35, 25, 10, 6, 8, 5.14, 0], ["P183", "Gidroizolyatsiya mastikasi, 20 kg", 14, "dona", 320000, 3, 2, 0, 0, 4, 4, 2, 2, 1, 1, 0.15, 0.14, 0], ["P184", "Rubiroid", 14, "rulon", 120000, 5, 2, 0, 0, 12, 11, 3, 3, 1, 1, 0.4, 0.37, 0], ["P185", "Bugʻ izolyatsiya plyonkasi", 14, "m²", 5000, 140, 140, 0, 0, 230, 230, 20, 15, 5, 4, 4, 3.15, 0], ["P186", "Truba izolyatsiyasi Ø22, 2 m", 14, "dona", 6000, 105, 130, 0, 0, 170, 210, 20, 15, 5, 4, 4, 3.65, 0], ["P187", "Qoʻlqop paxta", 15, "juft", 4000, 138, 126, 0, 0, 420, 324, 90, 70, 17, 13, 14, 10.48, 0], ["P188", "Qoʻlqop rezinali", 15, "juft", 9000, 90, 216, 0, 0, 180, 348, 40, 35, 7, 7, 6, 5.44, 0], ["P189", "Himoya koʻzoynagi", 15, "dona", 25000, 35, 35, 0, 0, 60, 60, 10, 10, 1, 1, 1, 0.91, 0], ["P190", "Respirator", 15, "dona", 15000, 120, 90, 0, 0, 200, 150, 25, 20, 5, 4, 4, 2.92, 0], ["P191", "Kaska", 15, "dona", 45000, 5, 11, 0, 0, 12, 17, 3, 3, 1, 1, 0.4, 0.37, 0], ["P192", "Signal jilet", 15, "dona", 30000, 12, 4, 0, 0, 19, 9, 3, 3, 1, 1, 0.4, 0.3, 0], ["P193", "Chelak 12 l", 16, "dona", 25000, 15, 50, 0, 0, 60, 80, 10, 10, 2, 2, 2, 1.31, 0], ["P194", "Qurilish togʻorasi 40 l", 16, "dona", 65000, 26, 6, 0, 0, 41, 24, 5, 5, 1, 1, 1, 0.81, 0], ["P195", "Plyonka 200 mkm", 16, "m", 6000, 125, 100, 0, 0, 250, 200, 30, 25, 8, 7, 7, 5.6, 0], ["P196", "Qop (meshok)", 16, "dona", 3000, 320, 245, 0, 0, 520, 400, 35, 30, 10, 8, 8, 7.05, 0], ["P197", "Supurgi", 16, "dona", 25000, 10, 6, 0, 0, 30, 30, 5, 5, 1, 1, 1, 0.7, 0], ["P198", "Sugʻorish shlangi 1/2\"", 16, "m", 6500, 150, 200, 0, 0, 250, 350, 30, 30, 8, 8, 7, 6.29, 0], ["P199", "Qurilish arqoni, 100 m", 16, "dona", 45000, 9, 5, 0, 0, 14, 8, 3, 2, 1, 1, 0.4, 0.28, 0], ["P200", "Zambil (qurilish aravasi)", 16, "dona", 650000, 3, 3, 0, 0, 4, 4, 1, 1, 1, 1, 0, 0, 112]], "ca": [["Elektr kabel", "rgba(74, 128, 232, 0.18)", "#4D9DFF", "M20 5V4c0-.55-.45-1-1-1h-2c-.55 0-1 .45-1 1v1h-1v4c0 .55.45 1 1 1h1v7c0 1.1-.9 2-2 2s-2-.9-2-2V7c0-2.21-1.79-4-4-4S5 4.79 5 7v7H4c-.55 0-1 .45-1 1v4h1v1c0 .55.45 1 1 1h2c.55 0 1-.45 1-1v-1h1v-4c0-.55-.45-1-1-1H7V7c0-1.1.9-2 2-2s2 .9 2 2v10c0 2.21 1.79 4 4 4s4-1.79 4-4v-7h1c.55 0 1-.45 1-1V5h-1z"], ["Elektr armatura", "rgba(241, 149, 65, 0.18)", "#F19541", "M16.01 7 16 3h-2v4h-4V3H8v4h-.01C7 6.99 6 7.99 6 8.99v5.49L9.5 18v3h5v-3l3.5-3.51v-5.5c0-1-1-2-1.99-1.99z"], ["Avtomatika", "rgba(255, 193, 31, 0.16)", "#F1C141", "M7 2v11h3v9l7-12h-4l4-8z"], ["Yoritish", "rgba(241, 203, 65, 0.18)", "#F1CB41", "M9 21c0 .55.45 1 1 1h4c.55 0 1-.45 1-1v-1H9v1zm3-19C8.14 2 5 5.14 5 9c0 2.38 1.19 4.47 3 5.74V17c0 .55.45 1 1 1h6c.55 0 1-.45 1-1v-2.26c1.81-1.27 3-3.36 3-5.74 0-3.86-3.14-7-7-7z"], ["PPR santexnika", "rgba(65, 226, 241, 0.18)", "#2DD4E8", "M2 9h3V7h3v2h8V7h3v2h3v6h-3v2h-3v-2H8v2H5v-2H2z"], ["Santexnika armatura", "rgba(77, 157, 255, 0.16)", "#4D9DFF", "M9 3h6v2h-2v2h5a3 3 0 0 1 3 3v3h-3v-2a1 1 0 0 0-1-1H4V7h7V5H9zM19.5 15c0 1.4 1.5 2.4 1.5 3.5a1.5 1.5 0 0 1-3 0c0-1.1 1.5-2.1 1.5-3.5z"], ["Kanalizatsiya", "rgba(160, 169, 180, 0.14)", "#A0A9B4", "M3 3h6v8a2 2 0 0 0 2 2h10v6H11a8 8 0 0 1-8-8z"], ["Mahkamlash", "rgba(113, 84, 222, 0.18)", "#A57CFF", "M7 2h10v3H7zM10 6h4v10l-2 6-2-6zM9 8.5h6v1.5H9zm0 3.5h6v1.5H9z"], ["Qoʻl asboblari", "rgba(255, 100, 100, 0.16)", "#E5564D", "M22.7 19l-9.1-9.1c.9-2.3.4-5-1.5-6.9-2-2-5-2.4-7.4-1.3L9 6 6 9 1.6 4.7C.4 7.1.9 10.1 2.9 12.1c1.9 1.9 4.6 2.4 6.9 1.5l9.1 9.1c.4.4 1 .4 1.4 0l2.3-2.3c.5-.4.5-1.1.1-1.4z"], ["Asbob sarfi", "rgba(200, 153, 106, 0.18)", "#C8996A", "M12 2a10 10 0 1 0 0 20a10 10 0 1 0 0-20zm0 7.5a2.5 2.5 0 1 1 0 5a2.5 2.5 0 0 1 0-5z"], ["Boʻyoq va lak", "rgba(255, 93, 177, 0.16)", "#FF5DB1", "M18 4V3c0-.55-.45-1-1-1H5c-.55 0-1 .45-1 1v4c0 .55.45 1 1 1h12c.55 0 1-.45 1-1V6h1v4H9v11c0 .55.45 1 1 1h2c.55 0 1-.45 1-1v-9h8V4h-3z"], ["Quruq aralashmalar", "rgba(188, 163, 118, 0.18)", "#BCA376", "M7 3h10l-1.5 3c2.5 1.5 4.5 5 4.5 9a6 6 0 0 1-6 6h-4a6 6 0 0 1-6-6c0-4 2-7.5 4.5-9z"], ["Germetik va kley", "#1B1F24", "#14B87C", "M2 8h12v8H2zM14 9.5l6 2.5-6 2.5zM20 11.25h3v1.5h-3z"], ["Gipsokarton va profil", "rgba(160, 169, 180, 0.14)", "#A0A9B4", "M11.99 18.54l-7.37-5.73L3 14.07l9 7 9-7-1.63-1.27-7.38 5.74zM12 16l7.36-5.73L21 9l-9-7-9 7 1.63 1.27L12 16z"], ["Izolyatsiya", "rgba(241, 129, 65, 0.18)", "#F18141", "M3 5h18v5H3zM3 14h18v5H3zM5 10.5h2v3H5zm6 0h2v3h-2zm6 0h2v3h-2z"], ["Himoya vositalari", "rgba(241, 187, 65, 0.18)", "#F1BB41", "M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z"], ["Xoʻjalik mollari", "rgba(124, 215, 91, 0.18)", "#7CD75B", "M3 6h18l-2.2 14.2A2 2 0 0 1 16.8 22H7.2a2 2 0 0 1-2-1.8zM7 6a5 5 0 0 1 10 0h-2a3 3 0 0 0-6 0z"], ["Dorixona", "rgba(255, 100, 100, 0.16)", "#E5564D", "M10 3h4v7h7v4h-7v7h-4v-7H3v-4h7z"], ["Oziq-ovqat", "rgba(241, 187, 65, 0.18)", "#F1BB41", "M3 9h18v2H3zM5 12h14l-1.5 8.2a1 1 0 0 1-1 .8H7.5a1 1 0 0 1-1-.8zM8.5 9 12 3l3.5 6h-2.2L12 5.9 10.7 9z"], ["Kiyim va poyabzal", "rgba(113, 84, 222, 0.18)", "#A57CFF", "M9 3a3 3 0 0 0 6 0l5 3.5-2.5 3.5L16 9.5V21H8V9.5L6.5 10 4 6.5z"], ["Elektronika", "rgba(77, 157, 255, 0.16)", "#4D9DFF", "M11 2 3 14h7l-1 8 9-12h-7z"], ["Avto ehtiyot qismlar", "rgba(160, 169, 180, 0.14)", "#A0A9B4", "M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.21.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 16c-.83 0-1.5-.67-1.5-1.5S5.67 13 6.5 13s1.5.67 1.5 1.5S7.33 16 6.5 16zm11 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM5 11l1.5-4.5h11L19 11H5z"], ["Kosmetika", "rgba(255, 93, 177, 0.16)", "#FF5DB1", "M9 2h6v2h-1v2.1c1.7.5 3 2.1 3 4V20a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2v-9.9c0-1.9 1.3-3.5 3-4V4H9z"], ["Kanstovar", "rgba(241, 149, 65, 0.18)", "#F19541", "M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"], ["Boshqa mahsulotlar", "rgba(188, 163, 118, 0.18)", "#BCA376", "M20 3H4a1 1 0 0 0-1 1v4h18V4a1 1 0 0 0-1-1zM3 9v11a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1V9H3zm6 3h6v2H9z"]], "cu": [{"id": "BZ", "name": "Bekzod zavod", "typ": "Korxona", "st": "vaqtida", "debt": 2400000, "limit": 15000000}, {"id": "AX", "name": "Akmal xon", "typ": "Elektrik usta", "st": "naqd", "debt": 0, "limit": 3000000}, {"id": "DA", "name": "Dilshod aka", "typ": "Santexnik usta", "st": "kech", "debt": 1240000, "limit": 2000000}, {"id": "SQ", "name": "Sardor qurilish MChJ", "typ": "Qurilish firmasi", "st": "qarz", "debt": 3650000, "limit": 10000000}, {"id": "YU", "name": "Yangi Uy TJM", "typ": "Turar joy mulkdorlari", "st": "kech", "debt": 4100000, "limit": 8000000}, {"id": "JS", "name": "Jasur", "typ": "Elektrik usta", "st": "vaqtida", "debt": 650000, "limit": 3000000}, {"id": "UP", "name": "Ulugʻbek prorab", "typ": "Prorab", "st": "naqd", "debt": 0, "limit": 5000000}, {"id": "NO", "name": "Nodira opa", "typ": "Xonadon taʼmiri", "st": "yangi", "debt": 0, "limit": 500000}]};
  const CA = SEED.ca;
  const CU = SEED.cu;
  const PFX = ['EK', 'EA', 'AV', 'YO', 'PP', 'SA', 'KN', 'MH', 'QA', 'AS', 'BL', 'QR', 'GK', 'GP', 'IZ', 'HV', 'XM', 'DR', 'OZ', 'KY', 'EL', 'AT', 'KO', 'KS', 'BM'];
  const SUP = { QK: ['Qurilish kompaniyasi', 3], AP: ['Aqua Plast', 7], MT: ['Metall Taʼminot', 5], KP: ['Kimyo Plus', 4] };
  const SUP0 = Object.assign({}, SUP), CAT_SUP = ['QK', 'QK', 'QK', 'QK', 'AP', 'AP', 'AP', 'MT', 'MT', 'MT', 'KP', 'KP', 'KP', 'MT', 'KP', 'MT', 'MT', 'MT', 'MT', 'MT', 'MT', 'MT', 'MT', 'MT', 'MT'];
  const CAT_SUP0 = CAT_SUP.slice();
  const TPL = [
    [['Tomirlar soni', ''], ['Kesim', 'mm²'], ['Material', ''], ['Kuchlanish', 'kV'], ['Izolyatsiya', ''], ['Standart', '']],
    [['Turi', ''], ['Tok', 'A'], ['Rangi', ''], ['Oʻrnatish', '']],
    [['Tok', 'A'], ['Qutblar soni', ''], ['Tavsif', ''], ['Uzish qobiliyati', 'kA']],
    [['Quvvat', 'W'], ['Rang harorati', 'K'], ['Tsokol', ''], ['Yorugʻlik oqimi', 'lm']],
    [['Diametr', 'mm'], ['Bosim', 'PN'], ['Rangi', '']],
    [['Diametr', 'dyuym'], ['Material', ''], ['Ulanish', '']],
    [['Diametr', 'mm'], ['Uzunlik', 'm'], ['Material', '']],
    [['Oʻlcham', 'mm'], ['Material', ''], ['Qoplama', ''], ['Qadoqda', 'dona']],
    [['Oʻlcham', ''], ['Material', ''], ['Dasta', '']],
    [['Diametr', 'mm'], ['Material', ''], ['Teshik', 'mm']],
    [['Hajm / ogʻirlik', ''], ['Rangi', ''], ['Qoplama', ''], ['Sarfi', 'm²/l']],
    [['Ogʻirligi', 'kg'], ['Markasi', ''], ['Qurish vaqti', 'soat']],
    [['Hajm', 'ml'], ['Rangi', ''], ['Turi', '']],
    [['Oʻlcham', 'mm'], ['Qalinligi', 'mm'], ['Turi', '']],
    [['Qalinligi', 'mm'], ['Zichligi', 'kg/m³'], ['Oʻlcham', '']],
    [['Oʻlcham', ''], ['Material', ''], ['Standart', '']],
    [['Oʻlcham', ''], ['Material', ''], ['Rangi', '']],
    [], [], [], [], [], [], [], []
  ];
  const VIL = [['1703', 'Andijon viloyati'], ['1706', 'Buxoro viloyati'], ['1708', 'Jizzax viloyati'], ['1710', 'Qashqadaryo viloyati'], ['1712', 'Navoiy viloyati'],
    ['1714', 'Namangan viloyati'], ['1718', 'Samarqand viloyati'], ['1722', 'Surxondaryo viloyati'], ['1724', 'Sirdaryo viloyati'], ['1726', 'Toshkent shahri'],
    ['1727', 'Toshkent viloyati'], ['1730', 'Fargʻona viloyati'], ['1733', 'Xorazm viloyati'], ['1735', 'Qoraqalpogʻiston Respublikasi']];
  const MADE = [['UZ', 'Oʻzbekiston'], ['CN', 'Xitoy'], ['TR', 'Turkiya'], ['RU', 'Rossiya'], ['KZ', 'Qozogʻiston'], ['IR', 'Eron'], ['DE', 'Germaniya'], ['PL', 'Polsha'], ['XX', 'Boshqa']];
  const UNITS = ['dona', 'm', 'kg', 'qop', 'paket', 'list', 'rulon', 'm²', 'juft', 'litr', 'quti'];
  const BCOL = ['#4D9DFF', '#A57CFF', '#2DD4E8', '#FFC11F', '#FF5DB1', '#A0A9B4', '#14B87C', '#E5564D'];
  const KINDS = ['Doʻkon + ombor', 'Doʻkon', 'Ombor', 'Konteyner doʻkon'];
  const MON = ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avgust', 'sentabr', 'oktabr', 'noyabr', 'dekabr'];
  const DAY = 864e5;

  const fmt = (n) => Math.round(+n || 0).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  const num = (v) => { const x = parseFloat(String(v == null ? '' : v).replace(/\s/g, '').replace(',', '.')); return isFinite(x) ? x : 0; };
  const norm = (s) => String(s || '').toLowerCase().replace(/[ʻʼ'`‘’]/g, '').replace(/×/g, 'x').replace(/ø/g, '').replace(/\s+/g, ' ').trim();
  const dec = (x) => { const r = Math.round(x * 10) / 10; return String(r).replace('.', ','); };
  const rq = (x) => { if (!(x > 0)) return 0; if (x < 10) return Math.max(1, Math.round(x)); if (x < 100) return Math.ceil(x / 5) * 5; return Math.ceil(x / 10) * 10; };
  const pad = (n, k) => String(n).padStart(k, '0');
  // sinxron moduli (qo-sync.js) ulangan boʻlsa: yangi yozuvlar qurilmalar orasida takrorlanmaydi, vaqt server soati boʻyicha
  const qs = () => { const q = W.QSync; return q && q.ulangan && q.ulangan() ? q : null; };
  const qno = () => { const q = qs(); return q ? q.no() : 0; };
  const now = () => { const q = qs(); return q ? q.soat() : Date.now(); };
  const day = (t) => { const d = new Date(t); return d.getDate() + '-' + MON[d.getMonth()]; };
  const hm = (t) => { const d = new Date(t); return pad(d.getHours(), 2) + ':' + pad(d.getMinutes(), 2); };
  const when = (t) => {
    if (!t) return '';
    const d = new Date(t), n = new Date();
    const same = (a, b) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
    if (same(d, n)) return 'bugun ' + hm(t);
    if (same(d, new Date(n.getTime() - DAY))) return 'kecha ' + hm(t);
    return day(t) + (d.getFullYear() !== n.getFullYear() ? ' ' + d.getFullYear() : '') + ', ' + hm(t);
  };
  const ean = (body) => { let s = 0; for (let i = 0; i < 12; i++) s += (+body[i]) * (i % 2 ? 3 : 1); return body + ((10 - (s % 10)) % 10); };
  const eanOk = (c) => /^\d{13}$/.test(c) && ean(c.slice(0, 12)) === c;

  // ---------------------------------------------------------------- saqlash (kompyuter ilovasida disk, boshqa joyda localStorage)
  const io = {
    get(k) { try { if (W.qoDisk) return W.qoDisk.read(k); return W.localStorage ? W.localStorage.getItem(k) : null; } catch (e) { return null; } },
    set(k, v) { try { if (W.qoDisk) return !!W.qoDisk.write(k, v); W.localStorage.setItem(k, v); return true; } catch (e) { return false; } },
    del(k) { try { if (W.qoDisk) W.qoDisk.remove(k); else W.localStorage.removeItem(k); } catch (e) {} }
  };

  // ---------------------------------------------------------------- haqiqiy doʻkon (1.3): ilovada namuna koʻrinmaydi, yangi doʻkon boʻsh boshlanadi
  // W.QO_HAQ ni yigʻuvchi qoʻyadi (ulash/umumiy.py toplam). Kanvasda va «qo-namuna-v1» = 1 boʻlgan sinovda namuna maʼlumot turadi.
  const HAQ = !!W.QO_HAQ && io.get('qo-namuna-v1') !== '1';
  const ulan = () => !!(W.QSync && W.QSync.ulangan && W.QSync.ulangan()), haq = () => HAQ || ulan();
  if (HAQ) { Object.keys(SUP).forEach((k) => { if (k !== 'QK') delete SUP[k]; }); SUP.QK = ['Taʼminotchi tanlanmagan', 5]; CAT_SUP.fill('QK'); }
  function bosh() {
    const t = now();
    return { v: 1, haq: 1, rev: 0, at: t, me: 'Egasi', dk: { nom: '', at: 0 }, seq: { day: '', n: 0, art: PFX.map(() => 0), rcn: 0, g: 0, ev: 0 }, cfg: { haq: 1 },
      br: [{ id: 'or', code: 'A', name: 'Asosiy doʻkon', kind: KINDS[0], area: 0, vil: '1726', tum: '', soato: '1726', addr: '', boss: '', tel: '', col: BCOL[0], at: t }],
      ids: [], p: {}, grp: {}, ev: [], ok: {} };
  }
  /* savdo izlari: har tovar va joyda oxirgi 30 kunda sotilgani (s), kirim boʻlgani (k) va umuman harakati (b) */
  let IZ = null;
  function izlar() {
    const db = load(), E = db.ev || [], u = E.length ? E[E.length - 1] : 0, t = now(), h = Math.floor(t / 36e5);
    if (IZ && IZ.E === E && IZ.r === db.rev && IZ.n === E.length && IZ.u === u && IZ.h === h) return IZ;
    const z = { E, r: db.rev, n: E.length, u, h, s: {}, k: {}, b: {}, at: t };
    E.forEach((e) => {
      if (!e || e.demo || !e.p) return;
      const x = e.p + '|' + e.b, q = +e.q || 0; if (e.at < z.at) z.at = e.at;
      if (e.t === 'in') z.k[x] = 1;
      if (/^(sale|ret|in|out|tr)$/.test(e.t)) z.b[x] = 1;
      if ((e.t === 'sale' || e.t === 'ret') && e.at > t - 30 * 864e5) z.s[x] = (z.s[x] || 0) + (e.t === 'sale' ? q : -q);
    });
    return (IZ = z);
  }
  /* kunlik oʻrtacha sotuv haqiqiy doʻkonda yozilgan savdodan chiqadi: oxirgi 30 kun; doʻkon yoki tovar yangi boʻlsa, kamida 7 kunga boʻlinadi. Namunada tayyor son turadi (s.d).
     Ulangan doʻkonda uni server har kuni hisoblab, s.d ga yozadi: boshqalarning savdosini koʻrmaydigan omborchida ham buyurtma roʻyxati bir xil chiqadi */
  function kunlik(p, bid) {
    const d = +bs(p, bid).d || 0;
    if (!haq() || (d && ulan())) return d;
    const z = izlar(), q = z.s[p.id + '|' + bid] || 0;
    return q > 0 ? Math.round(100 * q / Math.min(30, Math.max(7, (now() - Math.max(z.at, +p.at || 0)) / 864e5))) / 100 : 0;
  }
  /* Qoldigʻi hali hech yozilmagan tovar (p.nq): sotuv uni kamaytirmaydi, «tugagan» deyilmaydi, kassada ogohlantirish chiqmaydi.
     Birinchi kirim, sanoq yoki kartochkaga yozilgan son bilan hisob boshlanadi: s.bh = 1. Keyin tovar tugasa ham belgi turadi (hodisalar roʻyxati eskilarini tashlab yuborsa ham).
     Ulangan doʻkonda bh ni server ham qoʻyadi, ilova uni yubormaydi */
  function hisobsiz(p, bid) { const s = (p && p.s && p.s[bid]) || {}; return !!(p && p.nq) && haq() && !+s.q && !(+s.band > 0) && !s.sn && !s.bh && !izlar().k[p.id + '|' + bid]; }
  function harakat(p, bid) { const s = p.s[bid]; return !!s && (+s.q !== 0 || +s.band > 0 || (!hisobsiz(p, bid) && (+s.way > 0 || !!s.sn || !!s.bh || !!izlar().b[p.id + '|' + bid]))); }
  // har saqlashda: soni bor tovar hisobga oʻtadi; kartochkadan yoki Exceldan yozilganida nq ham olinadi (buni katalog huquqi bor odam qiladi)
  function hisobga(db, what) {
    const yoz = /^(prod|new|copy|import)$/.test(what || '');
    db.ids.forEach((id) => {
      const p = db.p[id]; let bor = 0;
      if (!p || !p.s) return;
      for (const b in p.s) { const s = p.s[b]; if (s && +s.q) bor = s.bh = 1; }
      if (yoz && bor && p.nq) p.nq = 0;
    });
  }
  /* Yangi doʻkon ochildi: nomi, egasi va birinchi joyi. o: {nom, egasi, tel, vil, joy, kind} */
  function ochil(o) {
    const db = load(), t = now(), b = db.br[0], nom = String(o.nom || '').trim().slice(0, 60), ism = String(o.egasi || '').trim().slice(0, 60);
    db.haq = db.haq || 1; db.dk = { nom, at: t };
    // 1.3.6 dan: pilot kodisiz doʻkon uch kundan keyin roʻyxatdan oʻtadi (mijoz/qo-bulut.js). Yangi doʻkonda uch kun ochilgan paytdan sanaladi va bu egasiga shu yerning oʻzida aytiladi;
    // oldingi versiyada ochilgan doʻkonda bu yozuv yoʻq: unga ogohlantirish birinchi koʻrsatilgan paytdan sanaladi
    db.cfg = db.cfg || {}; if (!db.cfg.royxat) db.cfg.royxat = { bosh: t };
    if (ism) { db.me = ism; const st = db.staff && db.staff.ega; if (st) { st.name = ism; st.up = t; if (o.tel) st.phone = o.tel; } if (b) b.boss = ism; }
    if (b) {
      b.name = String(o.joy || '').trim().slice(0, 40) || nom || b.name; b.code = (norm(b.name).replace(/[^a-z0-9]/g, '').slice(0, 2) || 'a').toUpperCase();
      if (o.vil) { b.vil = o.vil; b.soato = o.vil; } if (o.kind) b.kind = o.kind; if (o.tel) b.tel = o.tel; b.at = t;
    }
    save(db, 'dokon');
    return db;
  }
  /* doʻkonning nomi va aloqasi. Oʻzgartirilgani cfg.dk da turadi, shuning uchun boshqa qurilmalarga ham boradi */
  function dokon(db) {
    db = db || load(); const s = (db.cfg && db.cfg.dk) || {}, Q = W.QSync, h = (Q && Q.ulangan && Q.ulangan() && Q.holat().dokon) || {}, b = db.br[0] || {};
    return { nom: s.nom || h.nom || (db.dk && db.dk.nom) || b.name || 'Doʻkonim', tel: s.tel !== undefined ? s.tel : b.tel || '', manzil: s.manzil !== undefined ? s.manzil : b.addr || '' };
  }
  function dokonYoz(o) {
    return upd((db) => {
      const oldin = dokon(db), b = db.br[0]; db.cfg = db.cfg || {}; db.cfg.dk = { nom: o.nom, tel: o.tel || '', manzil: o.manzil || '' };
      if (db.dk) db.dk.nom = o.nom;
      if (b && db.br.length === 1 && b.name === oldin.nom.slice(0, 40)) b.name = o.nom.slice(0, 40);          // bitta joyli doʻkonda joyning nomi ham doʻkonniki
    }, 'dokon');
  }
  /* 1.2 va undan oldingi baza: tegilmagan namuna mahsulotlar yopiladi (del: 2, qaytarsa boʻladi), namuna savdo, xodim va mijozlar olinadi. Egasi kiritgan, oʻzgartirgan yoki sotgan narsa qoladi */
  const KART = ['name', 'cat', 'unit', 'pack', 'bc', 'mxik', 'brand', 'made', 'sup', 'price', 'cost', 'floor', 'wq', 'wp', 'cp', 'props', 'tags', 'img', 'grp'];
  const QOLD = ['q', 'band', 'way', 'cap', 'safeK', 'safe', 'ropK', 'rop', 'place'];
  const bir = (a, b) => a === b || JSON.stringify(a === undefined || a === null ? '' : a) === JSON.stringify(b === undefined || b === null ? '' : b) || (!a && !b);
  function tegilgan(db) {
    const S = seed(1), T = {}, bor = {};
    db.ev.forEach((e) => { if (!e.demo) { bor[e.p] = 1; if (e.alt) bor[e.alt] = 1; } });
    ['list', 'buy', 'kochir'].forEach((c) => { const m = db[c] || {}, j = JSON.stringify(Array.isArray(m) ? m : Object.keys(m).map((k) => m[k])); (j.match(/"P\d{3}"/g) || []).forEach((x) => { bor[x.slice(1, -1)] = 1; }); });
    S.ids.forEach((id) => {
      const a = S.p[id], p = db.p[id];
      if (!p || p.del) return;
      let t = !!bor[id] || (p.hist || []).length > 0 || KART.some((k) => !bir(p[k], a[k]));
      if (!t) t = Object.keys(p.s || {}).some((b) => { const x = p.s[b] || {}, y = a.s[b]; return y ? QOLD.some((k) => !bir(x[k], y[k])) : +x.q > 0 || +x.band > 0 || +x.way > 0; });
      T[id] = t;
    });
    return T;
  }
  function haqqa(db) {
    const T = tegilgan(db), t = now(); let yop = 0, qol = 0;
    Object.keys(T).forEach((id) => { if (T[id]) qol++; else { db.p[id].del = 2; yop++; } });
    // qolganlarining namunadagi sotuv tezligi va «sekin sotiladi» belgisi olinadi (ulangan doʻkonda bularni server oʻzi hisoblaydi)
    if (!ulan()) Object.keys(T).forEach((id) => { const p = db.p[id]; if (T[id]) { p.idle = 0; Object.keys(p.s || {}).forEach((b) => { p.s[b].d = 0; }); } });
    db.ev = db.ev.filter((e) => !e.demo);
    const nam = (i) => !!(db.staff && db.staff[i] && db.staff[i].demo);
    ['asg', 'shift', 'inv'].forEach((c) => Object.keys(db[c] || {}).forEach((i) => { const x = db[c][i]; if (x && (x.demo || nam(x.staff))) delete db[c][i]; }));
    if (db.jur) db.jur = db.jur.filter((x) => !nam(x.staff));
    Object.keys(db.staff || {}).forEach((i) => { if (nam(i)) delete db.staff[i]; });
    // haqiqiy sotuvda tanlangan namuna mijoz va qolgan mahsulotning taʼminotchisi yozuvga aylanadi
    const kerak = {}; db.ev.forEach((e) => { if (e.cust) kerak[e.cust] = 1; }); Object.keys(db.list || {}).forEach((i) => { if (db.list[i] && db.list[i].cust) kerak[db.list[i].cust] = 1; });
    db.cu = db.cu || {}; CU.forEach((c) => { if (kerak[c.id] && !db.cu[c.id]) db.cu[c.id] = { id: c.id, name: c.name, typ: c.typ || '', tel: '', at: t }; });
    db.cfg = db.cfg || {}; db.ids.forEach((id) => { const p = db.p[id], x = p && !p.del && SUP0[p.sup]; if (x && !db.cfg['sup:' + p.sup]) db.cfg['sup:' + p.sup] = { nom: x[0], kun: x[1], tel: '' }; });
    db.haq = { at: t, yop, qol };
    if (!db.dk) db.dk = { nom: '', at: t };
    return db.haq;
  }
  /* yopilgan namunaga keyinroq savdo yoki kirim yozuvi kelsa (yangilash paytida aloqasiz turgan telefondan), u haqiqiy mahsulot ekan: qayta ochiladi.
     Egasi oʻzi yopganida p.up yangilanadi, shuning uchun eski savdosi uni qayta ochib yubormaydi */
  function qaytsin(db) { let n = 0; db.ev.forEach((e) => { const p = !e.demo && db.p[e.p]; if (p && p.del === 2 && e.at > (p.up || 0)) { p.del = 0; n++; } }); return n; }
  // yopilgan namunalarni qaytarish yoki qolganlarini ham yopish
  function namunalar(db) { db = db || load(); const y = [], q = []; SEED.pr.forEach((r) => { const p = db.p[r[0]]; if (!p) return; if (p.del === 2) y.push(p.id); else if (!p.del) q.push(p.id); }); return { yop: y, qol: q }; }

  // ---------------------------------------------------------------- boshlangʻich (demo) maʼlumot
  function seedProduct(r, brs) {
    const cat = r[2], sup = CAT_SUP0[cat] || 'QK', lead = SUP0[sup][1];
    const s = {};
    brs.forEach((b, i) => {
      const d = i < 2 ? r[15 + i] : 0;
      const st = { q: i < 2 ? r[5 + i] : 0, band: i < 2 ? r[7 + i] : 0, way: 0, cap: i < 2 ? r[9 + i] : 0, safeK: 'd1', safe: 0, ropK: 'auto', rop: 0, d: d, place: '' };
      st.safe = Math.max(1, rq(d));
      st.rop = rq(lead * d + st.safe);
      s[b.id] = st;
    });
    return {
      id: r[0], art: '', name: r[1], cat: cat, unit: r[3], pack: '', bc: '', mxik: '', brand: '', made: 'UZ', sup: sup,
      price: r[4], cost: Math.round(r[4] * 0.87 / 100) * 100, floor: 0, wq: 0, wp: 0, cp: {},
      props: TPL[cat] ? TPL[cat].map((t) => [t[0], '', t[1]]) : [], tags: [], img: 0, grp: '', del: 0,
      s: s, idle: r[17] || 0, at: 0, up: 0, by: '', hist: []
    };
  }
  function seed(asl) {
    if (HAQ && !asl) return bosh();
    const t = now();
    const br = [
      { id: 'or', code: 'OR', name: 'Oʻrikzor', kind: 'Doʻkon + ombor', area: 36, vil: '1726', tum: '', soato: '1726', addr: '', boss: 'Azizbek', tel: '', col: BCOL[0], at: t },
      { id: 'jm', code: 'JM', name: 'Jomiy bozori', kind: 'Konteyner doʻkon', area: 28, vil: '1726', tum: '', soato: '1726', addr: '', boss: 'Sherzod', tel: '', col: BCOL[1], at: t }
    ];
    const db = { v: 1, rev: 0, at: t, me: 'Azizbek', seq: { day: '', n: 0, art: PFX.map(() => 0), rcn: 0, g: 0, ev: 0 }, br: br, ids: [], p: {}, grp: {}, ev: [], ok: {} };
    SEED.pr.forEach((r) => {
      const p = seedProduct(r, br);
      p.art = PFX[p.cat] + '-' + pad(db.seq.art[p.cat] = (db.seq.art[p.cat] || 0) + 1, 4);
      p.at = t - 40 * DAY; p.up = t - 3 * DAY; p.by = 'Azizbek';
      db.p[p.id] = p; db.ids.push(p.id);
    });
    const p1 = db.p.P001;
    if (p1) {
      Object.assign(p1, { pack: 'baraban 200 m', bc: '4780012300164', brand: 'Andijon kabel', made: 'UZ', sup: 'QK', cost: 33000, wq: 100, wp: 36500, tags: ['baraban', 'oltilik 3x6'] });
      p1.props = [['Tomirlar soni', '3', ''], ['Kesim', '6', 'mm²'], ['Material', 'mis', ''], ['Kuchlanish', '0,66', 'kV'], ['Izolyatsiya', 'PVX', ''], ['Standart', 'GOST 31996', '']];
      p1.s.or.place = 'Oʻrikzor ombori, 2-raf, pastki qavat.'; p1.s.jm.place = 'Jomiy konteyneri, chap tokcha.';
      p1.up = t - 2 * 3600e3;
    }
    // demo hodisalar: tizim nimani payqashini koʻrsatish uchun (oxirgi kunlarda)
    const ev = (o, ago) => { o.id = ++db.seq.ev; o.at = t - ago; o.demo = 1; db.ev.push(o); };
    [[5.2, 'sx'], [3.1, 'sx'], [1.4, 'sx'], [0.6, 'wr']].forEach(([a, k]) => ev({ t: k, p: 'P002', b: 'or', alt: 'P003', by: 'Dilshod', note: k === 'wr' ? 'Skanerda 3×2,5 chiqdi, aslida 3×1,5 edi' : '' }, a * DAY));
    [[4.3, 'P042'], [2.2, 'P042'], [1.1, 'P043'], [0.3, 'P042']].forEach(([a, alt]) => ev({ t: 'qx', p: 'P041', b: 'jm', alt: alt, by: 'Sardor', q: 'lampa 12' }, a * DAY));
    [[9, 'Dilshod', 62000, 'raqobat', 2], [7, 'Sardor', 60000, 'raqobat', 1], [5, 'Azizbek', 62000, 'raqobat', 3], [3, 'Dilshod', 61000, 'boshqa', 2], [1, 'Sardor', 60000, 'raqobat', 4]]
      .forEach(([a, by, to, why, q]) => ev({ t: 'pd', p: 'P147', b: 'or', from: 65000, to: to, why: why, by: by, cust: '', q: q }, a * DAY));
    [[12, 15000], [8, 14500], [6, 15000], [2, 14500]].forEach(([a, to]) => ev({ t: 'pd', p: 'P020', b: 'jm', from: 16000, to: to, why: 'usta', by: 'Sardor', cust: 'AX', q: 10 }, a * DAY));
    return db;
  }

  // ---------------------------------------------------------------- yuklash / saqlash / xabar berish
  function cache() { return W.__qoDB || null; }
  function load() {
    const c = cache();
    if (c && c.db) return c.db;
    let db = null;
    const raw = io.get(KEY);
    if (raw) { try { db = JSON.parse(raw); } catch (e) { db = null; } }
    if (!db || db.v !== 1 || !db.p || !db.br) { db = seed(); io.set(KEY, JSON.stringify(db)); }
    W.__qoDB = { db: db };
    return db;
  }
  function emit(what) {
    try { if (W.dispatchEvent && typeof CustomEvent === 'function') W.dispatchEvent(new CustomEvent('qo-db', { detail: { what: what || '' } })); } catch (e) {}
  }
  function save(db, what) {
    if (what === 'import' && qs()) return false;
    if (haq()) hisobga(db, what);
    db.rev = (db.rev || 0) + 1;
    if (db.ev.length > 3000) db.ev = db.ev.slice(-3000);
    W.__qoDB = { db: db };
    try { const q = qs(); if (q) q.saqlash(db, what); } catch (e) { try { console.error('[sinx]', e); } catch (x) {} }      // avval navbat, keyin baza
    const ok = io.set(KEY, JSON.stringify(db));
    emit(what);
    return ok;
  }
  function upd(fn, what) { const db = load(); const r = fn(db); save(db, what); return r; }
  function on(cb) {
    const a = () => cb();
    const b = (e) => { if (!e || e.key === KEY || e.key === null) { W.__qoDB = null; cb(); } else if (e.key && e.key.indexOf(IMG) === 0) { W.__qoImg = {}; cb(); } };
    try { W.addEventListener('qo-db', a); W.addEventListener('storage', b); } catch (e) {}
    return () => { try { W.removeEventListener('qo-db', a); W.removeEventListener('storage', b); } catch (e) {} };
  }
  function reset() { if (qs()) return load(); io.del(KEY); W.__qoDB = null; const db = load(); emit('reset'); return db; }

  // ---------------------------------------------------------------- rasm
  // kesh hamma ekranlar uchun bitta (kompyuter ilovasida kartochka va katalog bitta oynada)
  function imgCache() { return W.__qoImg || (W.__qoImg = {}); }
  function img(id) {
    if (!id) return '';
    const c = imgCache();
    if (c[id] !== undefined) return c[id];
    const v = io.get(IMG + id) || '';
    c[id] = v;
    return v;
  }
  function setImg(id, data) {
    imgCache()[id] = data || '';
    const ok = data ? io.set(IMG + id, data) : (io.del(IMG + id), true);
    try { const q = qs(); if (q && ok) q.rasm(id); } catch (e) {}
    return ok;
  }
  // fayldan rasmni oʻqib, kichraytirib JPEG qiladi (kompyuterda 720 px, telefonda 480 px)
  function readImage(file, max, cb) {
    try {
      if (!file || !/^image\//.test(file.type || '')) { cb(null, 'Bu rasm fayli emas'); return; }
      const fr = new FileReader();
      fr.onerror = () => cb(null, 'Faylni oʻqib boʻlmadi');
      fr.onload = () => {
        const im = new Image();
        im.onerror = () => cb(null, 'Rasm ochilmadi');
        im.onload = () => {
          const k = Math.min(1, max / Math.max(im.naturalWidth || 1, im.naturalHeight || 1));
          const w = Math.max(1, Math.round((im.naturalWidth || 1) * k)), h = Math.max(1, Math.round((im.naturalHeight || 1) * k));
          const c = document.createElement('canvas');
          c.width = w; c.height = h;
          const g = c.getContext('2d');
          g.fillStyle = '#262B32'; g.fillRect(0, 0, w, h);
          g.drawImage(im, 0, 0, w, h);
          cb(c.toDataURL('image/jpeg', 0.8), '');
        };
        im.src = fr.result;
      };
      fr.readAsDataURL(file);
    } catch (e) { cb(null, 'Rasmni oʻqib boʻlmadi'); }
  }

  // ---------------------------------------------------------------- hisob-kitob
  const branches = (db) => (db || load()).br;
  const bname = (db, id) => { const b = (db || load()).br.find((x) => x.id === id); return b ? b.name : id; };
  const list = (db) => { db = db || load(); return db.ids.map((id) => db.p[id]).filter((p) => p && !p.del); };
  const prod = (id, db) => { db = db || load(); const p = db.p[id]; return p && !p.del ? p : null; };
  const lead = (p) => (SUP[p.sup] || SUP.QK)[1];
  function bs(p, bid) {
    let s = p.s[bid];
    if (!s) s = { q: 0, band: 0, way: 0, cap: 0, safeK: 'd1', safe: 0, ropK: 'auto', rop: 0, d: 0, place: '' };
    return s;
  }
  function calc(p, bid) {
    const s = bs(p, bid);
    const d = kunlik(p, bid);
    const safe = s.safeK === 'man' ? Math.max(0, num(s.safe)) : Math.max(1, rq(d * (s.safeK === 'd2' ? 2 : 1)));
    const L = lead(p);
    const sum = L * d + safe;
    const rop = s.ropK === 'man' ? Math.max(0, num(s.rop)) : rq(sum);
    const q = +s.q || 0, band = +s.band || 0, free = q - band, cap = Math.max(0, num(s.cap));
    const days = d > 0 ? free / d : 0;
    const whenDays = d > 0 ? Math.max(0, Math.floor((free - rop) / d)) : -1;
    return { q, band, free, way: +s.way || 0, cap, d, safe, rop, lead: L, sum, days, whenDays, safeK: s.safeK || 'd1', ropK: s.ropK || 'auto', place: s.place || '', s1: Math.max(1, rq(d)), s2: Math.max(1, rq(2 * d)) };
  }
  // 'none' — bu filialda umuman yoʻq (qoldiq ham, savdo ham boʻlmagan): «tugagan» hisoblanmaydi
  function carried(p, bid) { const s = p.s[bid]; if (haq()) return harakat(p, bid); return !!s && (+s.q > 0 || +s.d > 0 || +s.band > 0 || +s.way > 0); }
  function state(p, bid) {
    if (!carried(p, bid)) return 'none';
    if (p.idle) return p.idle >= 90 ? 'olik' : 'sekin';
    const c = calc(p, bid);
    if (c.free <= 0) return 'tugagan';
    if (c.free <= c.safe) return 'ehtiyot';
    if (c.free < c.rop) return 'kam';
    return 'ok';
  }
  const SEV = { tugagan: 5, ehtiyot: 4, kam: 3, olik: 2, sekin: 1, ok: 0, none: -1 };
  function worst(p, db) { let w = 'none'; (db || load()).br.forEach((b) => { const x = state(p, b.id); if (SEV[x] > SEV[w]) w = x; }); return w; }

  // ---------------------------------------------------------------- yangi yozuvlar
  function newId(db) {
    const d = new Date(), k = String(d.getFullYear()).slice(2) + pad(d.getMonth() + 1, 2) + pad(d.getDate(), 2);
    if (db.seq.day !== k) { db.seq.day = k; db.seq.n = 0; }
    let id;
    const no = qno();
    do { id = 'Q' + k + '-' + (no ? no.toString(36) + '-' : '') + pad(++db.seq.n, 3); } while (db.p[id]);
    return id;
  }
  function artikul(db, cat) {
    let a;
    const used = {};
    db.ids.forEach((id) => { const p = db.p[id]; if (p) used[p.art] = 1; });
    do { a = (PFX[cat] || 'QO') + '-' + pad(db.seq.art[cat] = (db.seq.art[cat] || 0) + 1, 4); } while (used[a]);
    return a;
  }
  // ichki shtrix-kod: 20 + qurilma raqami (3) + tartib (7)
  function rcn(db) { db.seq.rcn = (db.seq.rcn || 0) + 1; return ean('20' + pad(qno() % 1000, 3) + pad(db.seq.rcn, 7)); }
  function findBarcode(db, code, except) { if (!code) return null; const id = db.ids.find((i) => i !== except && db.p[i] && !db.p[i].del && db.p[i].bc === code); return id ? db.p[id] : null; }
  function blankStock(p0) { return { q: 0, band: 0, way: 0, cap: p0 ? p0.cap : 0, safeK: p0 ? p0.safeK : 'd1', safe: p0 ? p0.safe : 0, ropK: p0 ? p0.ropK : 'auto', rop: p0 ? p0.rop : 0, d: 0, place: '' }; }
  function hist(p, by, text) { p.hist = (p.hist || []).concat([[now(), by || 'Siz', text]]).slice(-40); }
  function create(db, f, bid) {
    const id = newId(db), cat = f.cat || 0;
    const p = {
      id: id, art: artikul(db, cat), name: String(f.name || '').trim() || 'Yangi mahsulot', cat: cat, unit: f.unit || 'dona', pack: f.pack || '', bc: f.bc || '', mxik: f.mxik || '',
      brand: f.brand || '', made: f.made || 'UZ', sup: f.sup || CAT_SUP[cat] || 'QK', price: num(f.price), cost: num(f.cost), floor: 0, wq: 0, wp: 0, cp: {},
      props: f.props || (TPL[cat] || []).map((t) => [t[0], '', t[1]]), tags: f.tags || [], img: 0, grp: f.grp || '', del: 0, s: {}, idle: 0,
      at: now(), up: now(), by: db.me || 'Siz', hist: [], origin: bid || (db.br[0] && db.br[0].id) || ''
    };
    db.br.forEach((b) => { p.s[b.id] = blankStock(f.s && f.s[b.id]); });
    if (bid && f.qty) p.s[bid].q = num(f.qty);
    if (haq() && (f.qty === undefined || f.qty === null || f.qty === '')) p.nq = 1;          // qoldigʻi yozilmagan
    hist(p, db.me, 'Yaratildi' + (bid ? ' · ' + bname(db, bid) : ''));
    db.p[id] = p; db.ids.push(id);
    return p;
  }
  // nusxa: bir xil mahsulot, boshqa brend va narx. rows: [{brand, name, price, cost, bc}]; keep: {props, sup, rules, img, pack, tags}
  function copy(db, srcId, rows, keep, link) {
    const src = db.p[srcId];
    if (!src) return [];
    let g = src.grp;
    if (link && !g) {
      const no = qno();
      do { g = 'G' + (no ? no.toString(36) + '-' : '') + (++db.seq.g); } while (db.grp[g]);
      db.grp[g] = { id: g, name: src.name, ids: [src.id], at: now() };
      src.grp = g;
    }
    const out = [];
    rows.forEach((r) => {
      const st = {};
      db.br.forEach((b) => { const s0 = src.s[b.id]; st[b.id] = keep.rules && s0 ? { cap: s0.cap, safeK: s0.safeK, safe: s0.safe, ropK: s0.ropK, rop: s0.rop } : null; });
      const p = create(db, {
        name: r.name || (src.name + (r.brand ? ' · ' + r.brand : '')), cat: src.cat, unit: src.unit, pack: keep.pack ? src.pack : '', bc: r.bc || '', brand: r.brand || '',
        made: src.made, sup: keep.sup ? src.sup : (CAT_SUP[src.cat] || 'QK'), price: r.price, cost: r.cost,
        props: keep.props ? src.props.map((x) => x.slice()) : (TPL[src.cat] || []).map((t) => [t[0], '', t[1]]), tags: keep.tags ? src.tags.slice() : [], grp: link ? g : '', s: st
      });
      p.hist = []; hist(p, db.me, 'Nusxa olindi: ' + src.art + ' · ' + src.name);
      if (keep.img && src.img) { const im = img(src.id); if (im && setImg(p.id, im)) p.img = 1; }
      if (link) db.grp[g].ids.push(p.id);
      out.push(p);
    });
    hist(src, db.me, out.length + ' ta nusxa olindi' + (link ? ' (bir xil mahsulot)' : ''));
    return out;
  }
  function group(db, p) {
    if (!p || !p.grp || !db.grp[p.grp]) return [];
    return db.grp[p.grp].ids.map((id) => db.p[id]).filter((x) => x && !x.del);
  }
  function ungroup(db, p) {
    const g = p.grp && db.grp[p.grp];
    p.grp = '';
    if (!g) return;
    g.ids = g.ids.filter((i) => i !== p.id);
    if (g.ids.length < 2) { g.ids.forEach((i) => { if (db.p[i]) db.p[i].grp = ''; }); delete db.grp[g.id]; }
  }
  function addBranch(db, f) {
    const used = {};
    db.br.forEach((b) => { used[b.id] = 1; });
    let base = norm(f.code || f.name).replace(/[^a-z0-9]/g, '').slice(0, 3) || 'fl', id = base, i = 2;
    const no = qno();
    if (no > 1) { base += no.toString(36); id = base; }
    while (used[id]) id = base + (i++);
    const b = { id: id, code: String(f.code || base).toUpperCase().slice(0, 3), name: String(f.name).trim(), kind: f.kind || KINDS[0], area: num(f.area), vil: f.vil || '1726',
      tum: f.tum || '', soato: f.soato || f.vil || '1726', addr: f.addr || '', boss: f.boss || '', tel: f.tel || '', col: BCOL[db.br.length % BCOL.length], at: now() };
    db.br.push(b);
    db.ids.forEach((pid) => {
      const p = db.p[pid];
      if (!p) return;
      const from = f.from && p.s[f.from];
      p.s[id] = blankStock(from ? { cap: from.cap, safeK: from.safeK, safe: from.safe, ropK: from.ropK, rop: from.rop } : null);
    });
    return b;
  }
  function ev(db, o) {
    const q = qs();
    o.id = q ? q.id('e') : ++db.seq.ev; o.at = o.at || now();
    db.ev.push(o);
    return o;
  }

  // ---------------------------------------------------------------- tahlil: shubhali mahsulot (xato kiritilgan boʻlishi mumkin) va arzonlashtirish
  function insights(db) {
    db = db || load();
    const t = now(), out = [];
    const byP = {};
    db.ev.forEach((e) => { if (!db.p[e.p] || db.p[e.p].del) return; (byP[e.p] = byP[e.p] || []).push(e); });
    Object.keys(byP).forEach((pid) => {
      const p = db.p[pid], E = byP[pid];
      // 5) shubha: skanerdan chiqib olib tashlangan, qidiruvda ochilib boshqasi tanlangan, «xato tovar» tugmasi — oxirgi 7 kun
      const S = E.filter((e) => (e.t === 'sx' || e.t === 'qx' || e.t === 'wr') && t - e.at <= 7 * DAY);
      const score = S.reduce((a, e) => a + (e.t === 'wr' ? 2 : 1), 0);
      const key = 'sus:' + pid;
      if (score >= 3 && !(db.ok[key] && db.ok[key] > Math.max.apply(null, S.map((e) => e.at)))) {
        const alts = {};
        S.forEach((e) => { if (e.alt) alts[e.alt] = (alts[e.alt] || 0) + 1; });
        const top = Object.keys(alts).sort((a, b) => alts[b] - alts[a])[0];
        const ap = top && db.p[top];
        const nS = S.filter((e) => e.t === 'sx').length, nQ = S.filter((e) => e.t === 'qx').length, nW = S.filter((e) => e.t === 'wr').length;
        const why = [];
        if (nS) why.push('skanerdan chiqib ' + nS + ' marta savatdan olib tashlandi');
        if (nQ) why.push('qidiruvda ' + nQ + ' marta ochilib, boshqasi tanlandi');
        if (nW) why.push('«Xato tovar» ' + nW + ' marta bosildi');
        let fix, act;
        if (nS >= nQ && p.bc) { fix = 'Shtrix-kod ' + p.bc + ' notoʻgʻri biriktirilgan boʻlishi mumkin' + (ap ? ' — koʻpincha «' + ap.name + '» sotilgan. Qadoqdagi kodni tekshiring.' : '.'); act = 'bc'; }
        else if (nS >= nQ) { fix = 'Skanerlangan kod boshqa mahsulotniki boʻlishi mumkin' + (ap ? ' — koʻpincha «' + ap.name + '».' : '.'); act = 'bc'; }
        else { fix = 'Nomi, rasmi yoki narxi chalkash boʻlishi mumkin' + (ap ? ' — xaridor koʻpincha «' + ap.name + '» ni tanlagan. Nomini aniqlashtiring yoki rasm qoʻying.' : '.'); act = 'name'; }
        const notes = S.filter((e) => e.note).map((e) => e.note);
        out.push({ key: key, kind: 'sus', pid: pid, alt: top || '', sev: score >= 5 ? 2 : 1, at: Math.max.apply(null, S.map((e) => e.at)),
          title: p.name, head: 'Maʼlumot xatosi gumoni', text: why.join(', ') + ' (7 kunda).', fix: fix + (notes.length ? ' Sotuvchi izohi: «' + notes[notes.length - 1] + '».' : ''), act: act, n: S.length, demo: S.some((e) => e.demo) });
      }
      // 6) arzonlashtirish: oxirgi 30 kunda narx savatda tushirilgan
      const D = E.filter((e) => e.t === 'pd' && t - e.at <= 30 * DAY);
      const dkey = 'disc:' + pid;
      if (D.length >= 3 && !(db.ok[dkey] && db.ok[dkey] > Math.max.apply(null, D.map((e) => e.at)))) {
        const avgTo = D.reduce((a, e) => a + e.to, 0) / D.length;
        const avgFrom = D.reduce((a, e) => a + e.from, 0) / D.length;
        const pct = Math.round(100 * (1 - avgTo / Math.max(1, avgFrom)));
        const sellers = {}, custs = {}, whys = {};
        D.forEach((e) => { sellers[e.by] = (sellers[e.by] || 0) + 1; if (e.cust) custs[e.cust] = (custs[e.cust] || 0) + 1; whys[e.why || 'boshqa'] = (whys[e.why || 'boshqa'] || 0) + 1; });
        const topS = Object.keys(sellers).sort((a, b) => sellers[b] - sellers[a])[0];
        const topC = Object.keys(custs).sort((a, b) => custs[b] - custs[a])[0];
        const below = D.filter((e) => p.cost && e.to < p.cost).length;
        const qAvg = D.reduce((a, e) => a + (+e.q || 1), 0) / D.length;
        const med = D.map((e) => e.to).sort((a, b) => a - b)[Math.floor(D.length / 2)];
        let cause, fix, act, val = 0;
        const cu = topC ? CU.find((c) => c.id === topC) : null;
        if (below) { cause = below + ' marta tannarxdan (' + fmt(p.cost) + ') past sotilgan'; fix = 'Minimal narx qoʻying: sotuvchi undan pastga tushirolmaydi, faqat egasi ruxsat beradi.'; act = 'floor'; val = Math.ceil(p.cost * 1.03 / 100) * 100; }
        else if (topC && custs[topC] / D.length >= 0.6) { cause = 'asosan bitta mijoz uchun: ' + (cu ? cu.name + ' (' + cu.typ.toLowerCase() + ')' : topC); fix = 'Shu mijozga alohida «usta narxi» belgilang — narx har safar qoʻlda tushirilmaydi, hisobotda ham koʻrinadi.'; act = 'cust'; val = Math.round(avgTo / 100) * 100; }
        else if (qAvg >= 10 || (whys.ulgurji || 0) / D.length >= 0.5) { cause = 'koʻp miqdorda olinganda (oʻrtacha ' + dec(qAvg) + ' ' + p.unit + ')'; fix = 'Ulgurji narx kiriting: masalan ' + Math.max(5, Math.round(qAvg)) + ' ' + p.unit + ' dan — ' + fmt(med) + ' soʻm.'; act = 'whole'; val = med; }
        else if (Object.keys(sellers).length >= 2) { cause = Object.keys(sellers).length + ' xil sotuvchi tushirgan — narx bozordan baland boʻlishi mumkin'; fix = 'Narxni ' + fmt(Math.round(med / 100) * 100) + ' soʻm atrofiga tushirishni koʻrib chiqing yoki taʼminotchidan arzonroq oling.'; act = 'price'; val = Math.round(med / 100) * 100; }
        else if (p.idle >= 30) { cause = 'mahsulot sekin sotiladi (' + p.idle + ' kun harakatsiz)'; fix = 'Rejali aksiya qiling: narxni bir marta tushirib, qoldiqni tezroq sotish yaxshiroq.'; act = 'price'; val = Math.round(med / 100) * 100; }
        else { cause = 'asosan ' + topS + ' tushirgan (' + sellers[topS] + ' marta)'; fix = topS + ' uchun chegirma chegarasini belgilang (masalan 3%), kattasi egasi tasdigʻi bilan.'; act = 'limit'; val = 3; }
        out.push({ key: dkey, kind: 'disc', pid: pid, sev: below ? 2 : 1, at: Math.max.apply(null, D.map((e) => e.at)), title: p.name, head: 'Koʻp arzonlashtirilmoqda',
          text: '30 kunda ' + D.length + ' marta narxi tushirib sotildi, oʻrtacha −' + pct + '% (' + fmt(avgFrom) + ' → ' + fmt(avgTo) + '). Sabab: ' + cause + '.', fix: fix, act: act, val: val, cust: topC || '', seller: topS, n: D.length, demo: D.some((e) => e.demo) });
      }
    });
    out.sort((a, b) => b.sev - a.sev || b.at - a.at);
    return out;
  }
  function dismiss(db, key) { db.ok[key] = now(); }

  // ---------------------------------------------------------------- qaysi kartochka ochiladi
  function pick(id, from) { io.set(PICK, JSON.stringify({ id: id, from: from || '' })); }
  const bir0 = () => (HAQ ? (list()[0] || { id: '' }).id : 'P001');
  function picked() { try { const o = JSON.parse(io.get(PICK) || 'null'); return o && o.id ? o : { id: bir0(), from: '' }; } catch (e) { return { id: bir0(), from: '' }; } }

  const API = {
    KEY, CA, CU, PFX, SUP, TPL, VIL, MADE, UNITS, KINDS, BCOL, SEV, MON, DAY,
    fmt, num, norm, dec, rq, pad, day, hm, when, ean, eanOk,
    load, save, upd, on, reset, emit, img, setImg, readImage,
    bcol: (db, bid) => { const i = (db || load()).br.findIndex((b) => b.id === bid); return BCOL[(i < 0 ? 0 : i) % BCOL.length]; },
    branches, bname, list, prod, lead, bs, calc, carried, state, worst, create, copy, group, ungroup, addBranch, ev, hist, rcn, findBarcode, artikul,
    insights, dismiss, pick, picked, haq, HAQ, ochil, dokon, dokonYoz, hisobsiz, kunlik, haqqa, qaytsin, namunalar, tegilgan,
    vilName: (c) => { const v = VIL.find((x) => x[0] === String(c).slice(0, 4)); return v ? v[1] : ''; },
    madeName: (c) => { const v = MADE.find((x) => x[0] === c); return v ? v[1] : c || ''; }
  };
  if (W) { if (!W.qoDB) W.qoDB = API; (W.qoDBs = W.qoDBs || []).push(API); if (W.QOAmal && W.QOAmal.royxatlar) W.QOAmal.royxatlar(); }
  return API;
})();
/*qo-db:end*/
return { QDB };
};
F["6b10cf038b"] = function () {
const { QH } = __qoU("d9481ada3d"); const { QDB } = __qoU("e479b8d4d4"); /*qo-xodim:begin v1 — xodimlar, tayinlovlar (joy + lavozim + huquq + muddat), taklif (QR, havola, kod), PIN, smena, jurnal. QDB va QH ustida ishlaydi.
  Bazadagi yangi maydonlar (eski maʼlumotga faqat qoʻshiladi): db.staff, db.asg, db.shift, db.inv, db.jur.
  Qurilmada qoladi (nusxaga kirmaydi): qo-sess-v1 {staff, br, all} — kim va qaysi joy uchun ishlayapti; qo-pin-v1 — PIN (tuz + hesh); qo-lock-v1 — qulf; qo-joined-v1 {staff} — taklif bilan ulangan xodim qurilmasi.*/
const QX = (() => {
  const W = typeof window !== 'undefined' ? window : {};
  const EGA = 'ega', AEGA = 'a-ega', SESS = 'qo-sess-v1', PINS = 'qo-pin-v1', LOCK = 'qo-lock-v1', JOIN = 'qo-joined-v1', DAY = 864e5, TZ = 5 * 36e5;
  const COLS = ['#167F55', '#2A5DBF', '#B0337F', '#B45309', '#45309A', '#7C6A4A', '#1C4489', '#CC4C97', '#46607E', '#0F7C86'];
  const now = () => { const q = W.QSync; return q && q.ulangan && q.ulangan() ? q.soat() : Date.now(); };
  const rid = (p) => p + now().toString(36) + Math.random().toString(36).slice(2, 6);
  const ls = { get: (k) => { try { return JSON.parse(W.localStorage.getItem(k) || 'null'); } catch (e) { return null; } }, set: (k, v) => { try { if (v === null) W.localStorage.removeItem(k); else W.localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };
  const disk = { get: (k) => { try { return JSON.parse((W.qoDisk ? W.qoDisk.read(k) : W.localStorage.getItem(k)) || 'null'); } catch (e) { return null; } }, set: (k, v) => { try { const s = JSON.stringify(v); if (W.qoDisk) W.qoDisk.write(k, s); else W.localStorage.setItem(k, s); } catch (e) {} } };
  const ping = () => { try { W.dispatchEvent(new CustomEvent('qo-db', { detail: { what: 'sess' } })); } catch (e) {} };

  // ---------------------------------------------------------------- SHA-256 (PIN va tasdiq kodi uchun, internetsiz)
  const SK = (() => { const k = [], f = (x) => ((x - Math.floor(x)) * 4294967296) | 0; let n = 2; while (k.length < 64) { let ok = 1; for (let i = 2; i * i <= n; i++) if (n % i === 0) { ok = 0; break; } if (ok) k.push(f(Math.pow(n, 1 / 3))); n++; } return k; })();
  const SH = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19].map((x) => x | 0);
  function sha(str) {
    const b = []; for (const c of unescape(encodeURIComponent(str))) b.push(c.charCodeAt(0));
    const L = b.length * 8; b.push(0x80); while (b.length % 64 !== 56) b.push(0);
    for (let i = 7; i >= 0; i--) b.push(Math.floor(L / Math.pow(2, 8 * i)) & 255);
    const H = SH.slice(), w = new Array(64), rr = (x, n) => (x >>> n) | (x << (32 - n));
    for (let o = 0; o < b.length; o += 64) {
      for (let i = 0; i < 16; i++) w[i] = (b[o + 4 * i] << 24) | (b[o + 4 * i + 1] << 16) | (b[o + 4 * i + 2] << 8) | b[o + 4 * i + 3];
      for (let i = 16; i < 64; i++) { const x = w[i - 15], y = w[i - 2]; w[i] = (w[i - 16] + (rr(x, 7) ^ rr(x, 18) ^ (x >>> 3)) + w[i - 7] + (rr(y, 17) ^ rr(y, 19) ^ (y >>> 10))) | 0; }
      let [a, c, d, e, f, g, h, j] = [H[0], H[1], H[2], H[3], H[4], H[5], H[6], H[7]];
      for (let i = 0; i < 64; i++) {
        const t1 = (j + (rr(f, 6) ^ rr(f, 11) ^ rr(f, 25)) + ((f & g) ^ (~f & h)) + SK[i] + w[i]) | 0, t2 = ((rr(a, 2) ^ rr(a, 13) ^ rr(a, 22)) + ((a & c) ^ (a & d) ^ (c & d))) | 0;
        j = h; h = g; g = f; f = (e + t1) | 0; e = d; d = c; c = a; a = (t1 + t2) | 0;
      }
      [a, c, d, e, f, g, h, j].forEach((v, i) => { H[i] = (H[i] + v) | 0; });
    }
    return H.map((x) => (x >>> 0).toString(16).padStart(8, '0')).join('');
  }

  // ---------------------------------------------------------------- baza
  function ensure(db) {
    let ch = false;
    if (!db.staff) { db.staff = {}; ch = true; }
    if (!db.asg) { db.asg = {}; ch = true; }
    if (!db.shift) { db.shift = {}; ch = true; }
    if (!db.inv) { db.inv = {}; ch = true; }
    if (!db.jur) { db.jur = []; ch = true; }
    if (!db.staff[EGA]) {
      const t = now();
      db.staff[EGA] = { id: EGA, name: db.me || 'Egasi', phone: '', uid: '', col: '#0F7C86', st: 'on', at: t, up: t };
      db.asg[AEGA] = { id: AEGA, staff: EGA, br: '*', role: 'egasi', perms: {}, term: { k: 'always' }, on: 1, at: t, up: t, by: EGA };
      if (!dev() && !QDB.HAQ) demo(db, t);
      ch = true;
    }
    if (tick(db)) ch = true;
    return ch;
  }
  // namuna xodimlar: oyna boʻsh turmasin; bir bosishda oʻchiriladi, serverga yuborilmaydi
  function demo(db, t) {
    const b = db.br.map((x) => x.id), or = b.indexOf('or') >= 0 ? 'or' : b[0], jm = b.indexOf('jm') >= 0 ? 'jm' : b[1] || b[0];
    [['s-demo1', 'Elmurod', '#167F55', [[or, 'sotuvchi', { k: 'always' }, {}]]],
      ['s-demo2', 'Bobur', '#7C6A4A', [[jm, 'omborchi', { k: 'always' }, {}], [or, 'sotuvchi', { k: 'days', days: [6] }, {}]]],
      ['s-demo3', 'Sherzod', '#1C4489', [[jm, 'filial', { k: 'always' }, {}]]]].forEach(([id, name, col, A], i) => {
      db.staff[id] = { id, name, phone: '', uid: '', col, st: 'on', at: t - (40 - i) * DAY, up: t, demo: 1 };
      A.forEach(([br, role, term, perms], n) => { const a = 'a-demo' + (i + 1) + (n || ''); db.asg[a] = { id: a, staff: id, br, role, perms, term, on: 1, at: t - (40 - i) * DAY, up: t, by: EGA, demo: 1 }; });
    });
  }
  function dropDemo() {
    const db = get(); let n = 0;
    Object.keys(db.staff).forEach((k) => { if (db.staff[k].demo) { delete db.staff[k]; n++; } });
    ['asg', 'shift', 'inv'].forEach((m) => Object.keys(db[m]).forEach((k) => { if (db[m][k].demo || !db.staff[db[m][k].staff]) delete db[m][k]; }));
    QDB.save(db, 'xodim');
    return n;
  }
  // muddati tugagan tayinlov va vaqtinchalik huquqlar: oʻzi oʻchadi, jurnalga yoziladi
  function tick(db) {
    if (W.QSync && W.QSync.ulangan && W.QSync.ulangan()) return false;   // ulangan doʻkonda muddatni server yopadi va jurnalga oʻzi yozadi
    const t = now(); let ch = false;
    Object.keys(db.asg).forEach((k) => {
      const a = db.asg[k], st = db.staff[a.staff];
      if (!st) return;
      if (a.on && a.term && a.term.to && a.term.to < t && a.exp !== a.term.to) { a.exp = a.term.to; push(db, { t: 'muddat', at: a.term.to, by: '', staff: a.staff, asg: a.id, txt: st.name + ': ' + aName(db, a) + ' muddati tugadi, kirish oʻzi yopildi' }); ch = true; }
      Object.keys(a.perms || {}).forEach((h) => { const v = a.perms[h]; if (v && typeof v === 'object' && v.to && v.to < t) { push(db, { t: 'muddat', at: v.to, by: '', staff: a.staff, asg: a.id, txt: st.name + ': «' + (QH.huquq(h) || { nom: h }).nom + '» vaqtinchalik huquqi tugadi' }); delete a.perms[h]; a.up = t; ch = true; } });
    });
    return ch;
  }
  let busy = false;
  function get() {
    const db = QDB.load();
    if (ensure(db) && !busy) { busy = true; setTimeout(() => { busy = false; QDB.save(QDB.load(), 'xodim'); }, 0); }
    return db;
  }
  const act = (fn) => { const db = get(), r = fn(db); QDB.save(db, 'xodim'); return r; };
  const bn = (db, b) => (b === '*' ? 'Hamma filial' : QDB.bname(db, b) || '—');
  const bs = (db, b) => bn(db, b).replace(/ (bozori|bozor|doʻkoni|filiali)$/i, '');
  const rn = (r) => (QH.lavozim(r) || { nom: r }).nom;
  const rs = (r) => (r === 'filial' ? 'Boshqaruvchi' : rn(r));   // tor joylar uchun qisqa nom
  const aName = (db, a) => bs(db, a.br) + ' · ' + rn(a.role);
  // oʻrikzorga, jomiyga — joʻnalish qoʻshimchasi (k, q bilan tugasa -ka, -qa)
  const ga = (s) => s + (/[k]$/i.test(s) ? 'ka' : /[qgʻ]$/i.test(s) && /q$/i.test(s) ? 'qa' : 'ga');

  // ---------------------------------------------------------------- jurnal
  function push(db, o) { db.jur.push(Object.assign({ id: rid('j'), at: now(), by: '' }, o)); if (db.jur.length > 2000) db.jur = db.jur.slice(-2000); }
  const log = (db, t, staff, asg, txt) => push(db, { t, by: meId(db), staff: staff || '', asg: asg || '', txt });

  // ---------------------------------------------------------------- hozirgi foydalanuvchi va joy
  const sess = () => ls.get(SESS) || {};
  const setSess = (o) => { ls.set(SESS, Object.assign({}, sess(), o)); ping(); };
  // qurilma kimniki: sinxron ulangan boʻlsa server aytadi, boʻlmasa taklif bilan ulangan xodim; boʻsh — egasining qurilmasi
  function dev() { const q = W.QSync; try { if (q && q.ulangan && q.ulangan()) return q.holat().staff || ''; } catch (e) {} const j = ls.get(JOIN); return (j && j.staff) || ''; }
  // sessiya boʻlmasa qurilma egasi; ishdan olingan xodim qurilmasi hech qachon egasiga oʻtib ketmaydi
  function meId(db) { const id = sess().staff || dev() || EGA, st = db && db.staff && db.staff[id]; return id === EGA || (st && st.st !== 'off') ? id : ''; }
  const me = (db) => { db = db || get(); return db.staff[meId(db)] || { id: '', name: '—', col: '#667085', st: 'off' }; };
  const owner = (db) => { db = db || get(); const id = meId(db); return !!id && QH.tayinlov(db, id).some((a) => a.on && a.role === 'egasi' && QH.amalda(a).ok); };
  // xodim ishlaydigan joylar; bitta joydagi bir necha lavozim birlashadi
  function places(db, id) {
    const m = {};
    QH.joylar(db, id).forEach((j) => {
      (j.br === '*' ? db.br.map((b) => b.id) : [j.br]).forEach((b) => {
        const o = m[b] || (m[b] = { br: b, name: bn(db, b), short: bs(db, b), asg: [], roles: [], all: [], ok: false, why: '' });
        o.asg.push(j.asg); if (o.all.indexOf(j.role) < 0) o.all.push(j.role);
        if (j.ok) { o.ok = true; o.why = ''; if (o.roles.indexOf(j.role) < 0) o.roles.push(j.role); } else if (!o.ok) o.why = o.why || j.why;
      });
    });
    return db.br.map((b) => m[b.id]).filter(Boolean).map((o) => { const r = (o.roles.length ? o.roles : o.all).map(rs).join(', '); return Object.assign(o, { role: r, label: o.short + ' · ' + r, open: o.ok || o.why === 'smena' }); });
  }
  function here(db) {
    db = db || get();
    const s = sess(), id = meId(db), P = id ? places(db, id) : [];
    const p = P.find((x) => x.br === s.br && x.open) || P.find((x) => x.open) || P[0];
    return (p && db.br.find((b) => b.id === p.br)) || db.br[0] || { id: '', name: '—' };
  }
  const setPlace = (br, all) => { setSess({ br, all: all ? 1 : 0 }); if (W.QOSmenasiz && W.QOSmenasiz.oyna) W.QOSmenasiz.oyna.joyYoz(meId(get()), br); };
  function ctx(db) {
    db = db || get();
    const id = meId(db), st = me(db), h = here(db), P = id ? places(db, id) : [], p = P.find((x) => x.br === h.id), sh = id ? QH.smena(db, id) : null, own = owner(db);
    const smz = !!id && QH.smenasiz(db, id, h.id), far = !own && !smz && sh && sh.br !== h.id;
    return { id, name: st.name, col: st.col, ini: (st.name || '?')[0], owner: own, places: P, br: h.id, brName: h.name, short: bs(db, h.id), role: own ? 'Egasi' : p ? p.role : 'Tayinlov yoʻq', label: own ? 'Egasi' : p ? p.label : 'Tayinlov yoʻq', shift: sh, smz, shName: sh ? bn(db, sh.br) : '', far, onsite: !!sh && sh.br === h.id, all: !!sess().all && own,
      farTxt: far ? 'Siz ' + bs(db, sh.br) + 'dasiz, ' + bs(db, h.id) + ' uchun ishlayapsiz' : '' };
  }
  const can = (key, o) => { const db = get(); return QH.can(db, meId(db), key, Object.assign({ br: here(db).id }, o)); };
  // sahifani koʻrish uchun: smena ochiq-yopiqligidan qatʼi nazar huquq bormi
  const has = (key, br) => { const db = get(), b = br || here(db).id; return QH.can(db, meId(db), key, { br: b, shift: { br: b, from: 1, to: 0 } }).ok; };
  const NAV = { 'QO-Sotuv': ['royxat', 'sotuv', 'kassa'], 'QO-Ombor': ['qoldiq', 'sanoq', 'qabul', 'berish'], 'QO-Xarid': ['buyurtma', 'buyurtmaok', 'kochirish'], 'QO-Taminot': ['taminot', 'tolov'], 'QO-Mijozlar': ['mijoz', 'qarz', 'limit'], 'QO-MijozlarBosh': ['mijoz', 'qarz', 'limit'],
    'QO-Hisobot': ['hisobot'], 'QO-Aqlli': ['katalog', 'narx', 'qoida'], 'QO-Royxat': ['royxat', 'buyurtma'], 'QO-Xodimlar': ['xodim', 'natija'], 'QO-Filial': ['sozlama'], 'QO-Nusxa': ['katalog', 'yangi'], 'QO-Kategoriya': ['katalog'], 'QO-Upgrade': ['sozlama'] };
  const page = (n) => { const k = NAV[String(n).replace(/Tun$/, '')]; return !k || owner() || k.some((x) => has(x)); };

  // ---------------------------------------------------------------- xodim va tayinlov amallari
  const list = (db) => Object.keys(db.staff).map((k) => db.staff[k]).sort((a, b) => (a.id === EGA ? -1 : b.id === EGA ? 1 : a.at - b.at));
  const phone = (s) => { let d = String(s || '').replace(/\D/g, ''); if (d.length === 9) d = '998' + d; return d.length === 12 && d.indexOf('998') === 0 ? '+' + d : d ? '+' + d : ''; };
  const phoneF = (p) => { const d = String(p || '').replace(/\D/g, ''); return d.length === 12 ? '+' + d.slice(0, 3) + ' ' + d.slice(3, 5) + ' ' + d.slice(5, 8) + ' ' + d.slice(8, 10) + ' ' + d.slice(10) : p || ''; };
  const phoneOk = (p) => /^\+998\d{9}$/.test(phone(p));
  function addStaff(o) {
    return act((db) => {
      const id = rid('s'), t = now(), n = Object.keys(db.staff).length;
      db.staff[id] = { id, name: String(o.name).trim(), phone: phone(o.phone), uid: '', col: o.col || COLS[(n + 1) % COLS.length], st: 'new', at: t, up: t };
      log(db, 'xodim', id, '', db.staff[id].name + ' xodimlar roʻyxatiga qoʻshildi');
      return id;
    });
  }
  function addAsg(o) {
    return act((db) => {
      const id = rid('a'), t = now();
      const a = db.asg[id] = { id, staff: o.staff, br: o.br, role: o.role, perms: QH.farq(o.role, o.full || {}), term: o.term || { k: 'always' }, on: 1, at: t, up: t, by: meId(db) };
      const d = Object.keys(a.perms).length;
      log(db, 'tayinlov', o.staff, id, db.staff[o.staff].name + ': ' + aName(db, a) + ' tayinlandi, ' + QH.muddat(a.term) + (d ? ', huquqlarda ' + d + ' ta oʻzgarish' : ''));
      return id;
    });
  }
  function setAsg(id, patch, note) {
    return act((db) => {
      const a = db.asg[id], st = a && db.staff[a.staff];
      if (!a || !st) return false;
      const was = aName(db, a), b4 = JSON.stringify(a.perms || {});
      Object.assign(a, patch, { up: now() });
      let txt = note;
      if (!txt) {
        if ('on' in patch) txt = st.name + ': ' + was + (patch.on ? ' yoqildi' : ' oʻchirildi, boshqa joylari oʻz holicha qoldi');
        else if (patch.term) txt = st.name + ': ' + was + ' muddati: ' + QH.muddat(a.term);
        else if (patch.perms) { const c = diff(JSON.parse(b4), a.perms, a.role); txt = st.name + ' (' + was + '): ' + (c.length ? c.join('; ') : 'huquqlar qayta koʻrildi'); }
        else txt = st.name + ': ' + was + ' oʻzgartirildi → ' + aName(db, a);
      }
      log(db, 'huquq', a.staff, id, txt);
      return true;
    });
  }
  const vOf = (v) => (v && typeof v === 'object' ? v.v : v);
  function diff(b, c, role) {
    const T = QH.tavsiya(role), out = [];
    QH.HUQUQ.forEach((h) => { const x = b[h.k] === undefined ? T[h.k] : vOf(b[h.k]), y = c[h.k] === undefined ? T[h.k] : vOf(c[h.k]), to = c[h.k] && c[h.k].to; if (x !== y || (to && !(b[h.k] && b[h.k].to === to))) out.push('«' + h.nom + '» ' + (h.tur === 'son' ? QH.qiymat(h.k, y) : y ? 'yoqildi' : 'oʻchirildi') + (to ? ' (' + QH.muddat({ k: 'until', to }) + ')' : '')); });
    return out;
  }
  function delAsg(id) { return act((db) => { const a = db.asg[id]; if (!a) return false; log(db, 'tayinlov', a.staff, id, (db.staff[a.staff] || {}).name + ': ' + aName(db, a) + ' olib tashlandi'); delete db.asg[id]; return true; }); }
  function setStaff(id, patch) { return act((db) => { const s = db.staff[id]; if (!s) return false; if (patch.phone !== undefined) patch.phone = phone(patch.phone); if (patch.name) patch.name = String(patch.name).trim(); Object.assign(s, patch, { up: now() }); if (id === EGA && patch.name) db.me = s.name; log(db, 'xodim', id, '', s.name + ': maʼlumoti yangilandi'); return true; }); }
  // ishdan boʻshatish: bir bosishda hamma tayinlov, taklif, smena va PIN yopiladi
  function fire(id) {
    return act((db) => {
      const s = db.staff[id], t = now();
      if (!s || id === EGA) return false;
      s.st = 'off'; s.up = t; s.offAt = t;
      Object.keys(db.asg).forEach((k) => { const a = db.asg[k]; if (a.staff === id && a.on) { a.on = 0; a.up = t; a.off1 = 1; } });
      Object.keys(db.shift).forEach((k) => { const x = db.shift[k]; if (x.staff === id && !x.to) x.to = t; });
      Object.keys(db.inv).forEach((k) => { if (db.inv[k].staff === id && db.inv[k].st === 'kut') db.inv[k].st = 'bekor'; });
      const p = disk.get(PINS) || {}; if (p[id]) { delete p[id]; disk.set(PINS, p); }
      log(db, 'boshatish', id, '', s.name + ' ishdan boʻshatildi: hamma joydagi kirishi yopildi');
      return true;
    });
  }
  function rehire(id) { return act((db) => { const s = db.staff[id]; if (!s) return false; s.st = 'new'; s.up = now(); Object.keys(db.asg).forEach((k) => { const a = db.asg[k]; if (a.staff === id && a.off1) { a.on = 1; delete a.off1; a.up = now(); } }); log(db, 'xodim', id, '', s.name + ' ishga qaytarildi: yangi taklif yuboring'); return true; }); }
  const warn = (db, a) => QH.ogoh(a.role, a.perms, { br: a.br, boshqa: QH.tayinlov(db, a.staff).filter((x) => x.id !== a.id) });
  const warnAll = (db, id) => QH.tayinlov(db, id).filter((a) => a.on).reduce((n, a) => n + warn(db, a).filter((x) => x.sev === 2).length, 0);

  // ---------------------------------------------------------------- muddat
  const dayEnd = (t) => Math.floor((t + TZ) / DAY) * DAY + DAY - TZ - 1;
  const TERMS = [['always', 'Doimiy'], ['today', 'Faqat bugun'], ['week', '1 hafta'], ['date', 'Sanagacha'], ['days', 'Hafta kunlari'], ['shift', 'Smena vaqtida']];
  function term(k, o) {
    const t = now(); o = o || {};
    if (k === 'today') return { k: 'until', from: 0, to: dayEnd(t), p: 'today' };
    if (k === 'week') return { k: 'until', from: 0, to: dayEnd(t + 6 * DAY), p: 'week' };
    if (k === 'date') return { k: 'until', from: 0, to: o.date ? dayEnd(o.date) : dayEnd(t + 29 * DAY), p: 'date' };
    if (k === 'days') return { k: 'days', days: (o.days && o.days.length ? o.days : [6]).slice().sort() };
    if (k === 'shift') return { k: 'shift' };
    return { k: 'always' };
  }
  const termKey = (m) => (!m || m.k === 'always' ? 'always' : m.k === 'days' || m.k === 'shift' ? m.k : m.p || 'date');

  // ---------------------------------------------------------------- taklif: QR (5 daqiqa), havola (24 soat), 6 xonali kod
  const b64 = (s) => { const u = unescape(encodeURIComponent(s)); return (typeof btoa !== 'undefined' ? btoa(u) : Buffer.from(u, 'latin1').toString('base64')).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
  const unb = (s) => { const t = s.replace(/-/g, '+').replace(/_/g, '/'); const u = typeof atob !== 'undefined' ? atob(t) : Buffer.from(t, 'base64').toString('latin1'); return decodeURIComponent(escape(u)); };
  const conf = (n, id) => { const x = parseInt(sha(n + ':' + id + ':ok').slice(0, 8), 16) % 10000; return String(x).padStart(4, '0'); };
  function pack(db, v) {
    const s = db.staff[v.staff], A = QH.tayinlov(db, v.staff).filter((a) => a.on), brs = {};
    A.forEach((a) => (a.br === '*' ? db.br : db.br.filter((b) => b.id === a.br)).forEach((b) => { brs[b.id] = [b.id, b.code, b.name]; }));
    return 'RO1:' + b64(JSON.stringify({ v: 1, d: me(db).name, s: [s.id, s.name, s.col, s.phone ? sha(s.phone).slice(0, 10) : ''], a: A.map((a) => [a.id, a.br, a.role, Object.keys(a.perms).length ? a.perms : 0, a.term.k === 'always' ? 0 : a.term]), b: Object.keys(brs).map((k) => brs[k]), n: v.n, e: Math.floor(v.to / 1000), k: v.kind }));
  }
  function invite(staff, kind) {
    return act((db) => {
      const t = now(), s = db.staff[staff], id = rid('i');
      Object.keys(db.inv).forEach((k) => { const x = db.inv[k]; if (x.st === 'kut' && (x.to < t || (x.staff === staff && x.kind === kind))) x.st = x.to < t ? 'eski' : 'bekor'; });
      const v = db.inv[id] = { id, staff, kind, at: t, to: t + (kind === 'qr' ? 5 * 6e4 : DAY), n: Math.random().toString(36).slice(2, 10), st: 'kut', by: meId(db) };
      if (kind === 'kod') { do { v.code = String(100000 + Math.floor(Math.random() * 900000)); } while (Object.keys(db.inv).some((k) => k !== id && db.inv[k].code === v.code && db.inv[k].st === 'kut')); }
      log(db, 'taklif', staff, '', s.name + 'ga taklif: ' + ({ qr: 'QR kod (5 daqiqa)', havola: 'havola (24 soat)' + (s.phone ? ', faqat ' + phoneF(s.phone) + ' uchun' : ''), kod: '6 xonali kod (24 soat)' })[kind]);
      return id;
    });
  }
  const invOf = (db, id) => { const v = db.inv[id]; if (!v) return null; return Object.assign({}, v, { live: v.st === 'kut' && v.to > now(), left: Math.max(0, v.to - now()) }); };
  const invText = (db, id) => (db.inv[id] ? pack(db, db.inv[id]) : '');
  function invMsg(db, id, short) {
    const v = db.inv[id], s = db.staff[v.staff], A = QH.tayinlov(db, v.staff).filter((a) => a.on);
    // SMS uchun: maxsus harflarsiz, chunki ular xabarni ikki baravar qimmat qiladi
    if (short) return 'Raqamli ombor taklifi. Ilovada "Taklif bilan kirish", keyin "Matnni qoyish" ni bosing. ' + invText(db, id);
    return s.name + ', siz «Raqamli ombor» ilovasiga taklif qilindingiz.\n' + A.map((a) => '• ' + aName(db, a) + ' (' + QH.muddat(a.term) + ')').join('\n') + '\n\n1. Ilovani oching va «Taklif bilan kirish» ni bosing.\n2. «Taklif matnini qoʻyish» ga shu xabarni toʻliq nusxalab qoʻying.\n3. Chiqqan 4 xonali kodni ' + me(db).name + 'ga ayting.\n\nTaklif 24 soat ishlaydi' + (s.phone ? ', faqat ' + phoneF(s.phone) + ' raqami uchun' : '') + '.\n\n' + invText(db, id);
  }
  // egasi tomoni: xodim telefonida chiqqan 4 xonali kod (yoki qoʻlda tasdiqlash)
  function confirm(id, typed) {
    const db0 = get(), v = db0.inv[id];
    if (!v) return { ok: false, err: 'Taklif topilmadi' };
    if (typed !== true && String(typed).replace(/\D/g, '') !== conf(v.n, v.staff)) return { ok: false, err: 'Kod mos kelmadi. Xodim ekranidagi 4 xonani qayta oʻqing.' };
    act((db) => { const x = db.inv[id], s = db.staff[x.staff]; x.st = 'ok'; x.okAt = now(); s.st = 'on'; s.up = now(); log(db, 'taklif', x.staff, '', s.name + ' tasdiqlandi va ishga ulandi'); });
    return { ok: true };
  }
  // xodim tomoni: QR yoki xabar matnidan oʻqish
  function read(text) {
    const m = String(text || '').match(/RO1:([A-Za-z0-9_-]{20,})/);
    if (!m) return { ok: false, err: /RO2:|https?:/.test(String(text || '')) ? 'Bu yangi turdagi taklif. Ilovani yangilang.' : 'Bu Raqamli ombor taklifi emas.' };
    try {
      const o = JSON.parse(unb(m[1]));
      if (o.v !== 1 || !o.s || !o.a || !o.b) throw new Error('x');
      if (o.e * 1000 < now()) return { ok: false, err: 'Taklif muddati tugagan (' + (o.k === 'qr' ? '5 daqiqa' : '24 soat') + '). Egasidan yangisini soʻrang.' };
      const db = { br: o.b.map((b) => ({ id: b[0], code: b[1], name: b[2] })) };
      return { ok: true, raw: o, name: o.s[1], col: o.s[2], from: o.d, needPhone: !!o.s[3] && o.k !== 'qr', asg: o.a.map((a) => ({ br: a[1], role: a[2], label: bs2(db, a[1]) + ' · ' + rn(a[2]), term: QH.muddat(a[4] || { k: 'always' }), n: QH.HUQUQ.filter((h) => QH.bor(QH.yigma({ role: a[2], perms: a[3] || {} })[h.k])).length })) };
    } catch (e) { return { ok: false, err: 'Taklif matni toʻliq emas. Xabarni boshidan oxirigacha nusxalang.' }; }
  }
  const bs2 = (db, b) => { const x = db.br.find((q) => q.id === b); return b === '*' ? 'Hamma filial' : x ? x.name.replace(/ (bozori|bozor|doʻkoni|filiali)$/i, '') : '—'; };
  function accept(text, ph) {
    const r = read(text);
    if (!r.ok) return r;
    const o = r.raw;
    if (r.needPhone && sha(phone(ph)).slice(0, 10) !== o.s[3]) return { ok: false, err: 'Taklif boshqa telefon raqamiga yuborilgan. Egasi yozgan raqamni kiriting.' };
    act((db) => {
      const t = now(), id = o.s[0];
      o.b.forEach((b) => { if (!db.br.some((x) => x.id === b[0])) db.br.push({ id: b[0], code: b[1], name: b[2], kind: 'Doʻkon', area: 0, vil: '1726', tum: '', soato: '1726', addr: '', boss: '', tel: '', col: '#2A5DBF', at: t }); });
      Object.keys(db.staff).forEach((k) => { if (db.staff[k].demo) delete db.staff[k]; });
      Object.keys(db.asg).forEach((k) => { if (db.asg[k].staff === id || db.asg[k].demo) delete db.asg[k]; });
      db.staff[id] = { id, name: o.s[1], phone: phone(ph), uid: '', col: o.s[2], st: 'on', at: t, up: t };
      if (db.staff[EGA]) db.staff[EGA].name = o.d;
      o.a.forEach((a) => { db.asg[a[0]] = { id: a[0], staff: id, br: a[1], role: a[2], perms: a[3] || {}, term: a[4] || { k: 'always' }, on: 1, at: t, up: t, by: EGA }; });
      ls.set(JOIN, { staff: id });
      push(db, { t: 'taklif', by: id, staff: id, txt: o.s[1] + ' taklifni qabul qildi' });
    });
    ls.set(SESS, { staff: o.s[0], br: '' });
    ping();
    return { ok: true, staff: o.s[0], name: o.s[1], conf: conf(o.n, o.s[0]) };
  }
  function byCode(code) { const db = get(), c = String(code).replace(/\D/g, ''), k = Object.keys(db.inv).find((x) => db.inv[x].kind === 'kod' && db.inv[x].code === c && db.inv[x].st === 'kut' && db.inv[x].to > now()); return k ? { ok: true, inv: k, staff: db.inv[k].staff } : { ok: false, err: 'Kod topilmadi yoki muddati tugagan' }; }

  // ---------------------------------------------------------------- PIN (shu qurilmada)
  const pins = () => disk.get(PINS) || {};
  const hash = (salt, pin) => { let h = salt + ':' + pin; for (let i = 0; i < 400; i++) h = sha(salt + h); return h; };
  const pinHas = (id) => !!(pins()[id] && pins()[id].h);
  const pinLen = (id) => (pins()[id] ? pins()[id].n || 0 : 0);
  const pinAny = () => { const p = pins(); return Object.keys(p).some((k) => p[k].h); };
  function pinSet(id, pin) {
    if (!/^\d{4,6}$/.test(String(pin))) return { ok: false, err: 'PIN 4 tadan 6 tagacha raqam boʻlsin' };
    if (/^(\d)\1+$/.test(pin) || '0123456789'.indexOf(pin) >= 0 || '9876543210'.indexOf(pin) >= 0) return { ok: false, err: 'Juda oson PIN. 1111 yoki 1234 kabi raqamlarni olmang.' };
    const p = pins(), dup = Object.keys(p).find((k) => k !== id && p[k].h && p[k].h === hash(p[k].s, pin));
    if (dup) return { ok: false, err: 'Bu PIN band. Boshqasini tanlang.' };
    const s = Math.random().toString(36).slice(2, 12);
    p[id] = { s, h: hash(s, pin), n: String(pin).length, bad: 0, wait: 0 };
    disk.set(PINS, p);
    act((db) => { log(db, 'pin', id, '', (db.staff[id] || {}).name + ' uchun shu qurilmada PIN qoʻyildi'); });
    return { ok: true };
  }
  function pinDel(id) { const p = pins(); if (!p[id]) return; delete p[id]; disk.set(PINS, p); act((db) => { log(db, 'pin', id, '', (db.staff[id] || {}).name + ' PIN kodi olib tashlandi'); }); }
  function pinOk(id, pin) {
    const p = pins(), r = p[id], t = now();
    if (!r) return { ok: false, err: 'Bu xodimga PIN qoʻyilmagan' };
    if (r.wait > t) return { ok: false, wait: r.wait, err: 'Koʻp xato. ' + Math.ceil((r.wait - t) / 1000) + ' soniyadan keyin urinib koʻring.' };
    if (r.h === hash(r.s, pin)) { r.bad = 0; r.wait = 0; disk.set(PINS, p); return { ok: true }; }
    r.bad = (r.bad || 0) + 1; if (r.bad >= 5) { r.wait = t + 30e3; r.bad = 0; }
    disk.set(PINS, p);
    return { ok: false, err: r.wait > t ? 'Koʻp xato. 30 soniya kuting.' : 'PIN notoʻgʻri' };
  }
  const locked = () => pinAny() && ls.get(LOCK) === 1;
  const lock = (on) => { ls.set(LOCK, on ? 1 : null); ping(); };
  function login(id) {
    const db = get(), s = db.staff[id];
    if (!s || s.st === 'off') return false;
    ls.set(SESS, { staff: id === EGA ? '' : id, br: '' });
    const sh = QH.smena(db, id), P = places(db, id), jy = W.QOSmenasiz && W.QOSmenasiz.oyna ? W.QOSmenasiz.oyna.joyim(db, id, P) : '', p = (sh && P.find((x) => x.br === sh.br)) || (jy && P.find((x) => x.br === jy)) || P.find((x) => x.open) || P[0];
    ls.set(SESS, { staff: id === EGA ? '' : id, br: id === EGA ? '' : p ? p.br : '' });
    if (s.st === 'new') act((d) => { d.staff[id].st = 'on'; log(d, 'taklif', id, '', s.name + ' shu qurilmada birinchi marta kirdi'); });
    lock(false);
    return true;
  }
  // joyida ruxsat: tasdiqlash huquqi bor odam oʻz PIN kodini teradi
  function approver(pin, key, val, br) {
    const db = get(), p = pins();
    const id = Object.keys(p).find((k) => db.staff[k] && db.staff[k].st !== 'off' && p[k].h === hash(p[k].s, pin));
    if (!id) return { ok: false, err: 'PIN notoʻgʻri' };
    const sh = { br, from: 1, to: 0 };
    if (!QH.can(db, id, 'tasdiq', { br, shift: sh }).ok) return { ok: false, err: db.staff[id].name + 'da tasdiqlash huquqi yoʻq' };
    const c = QH.can(db, id, key, { br, shift: sh, val });
    if (!c.ok) return { ok: false, err: db.staff[id].name + ': ' + c.txt };
    return { ok: true, staff: id, name: db.staff[id].name };
  }

  // ---------------------------------------------------------------- smena: bir odamda bitta, jismonan turgan joyda
  function openShift(br, cash) {
    const r = act((db) => {
      const id = meId(db), t = now(), cur = QH.smena(db, id);
      if (!id) return { ok: false, err: 'Avval kiring' };
      if (cur) return { ok: false, err: 'Smena ' + bn(db, cur.br) + 'da ochiq. Avval uni yoping yoki «Shu yerga oʻtdim» ni bosing.' };
      const p = places(db, id).find((x) => x.br === br);
      if (!p || !p.open) return { ok: false, err: bn(db, br) + 'da hozir ish kuningiz emas' };
      const sid = rid('m'), a = p.asg.find((x) => QH.amalda(x, t, { br, to: 0 }).ok) || p.asg[0];
      db.shift[sid] = { id: sid, staff: id, asg: a.id, br, from: t, to: 0, dev: '', cash0: +cash || 0 };
      log(db, 'smena', id, a.id, db.staff[id].name + ' ' + bn(db, br) + 'da smenani ochdi' + (+cash ? ', kassada ' + QDB.fmt(cash) + ' soʻm' : ''));
      return { ok: true, id: sid };
    });
    if (r.ok) setSess({ br });
    return r;
  }
  const PAYN = { naqd: 'Naqd', karta: 'Karta', nasiya: 'Nasiya', aralash: 'Aralash' };
  // bekor qilingan chek hisobda sotuvning teskarisi: sotilgan vaqtda, sotgan odamning smenasida (vaqt yadro.js vaqti() dagidek; bu modul yadrosiz ham ishlaydi)
  const asl = (e) => Object.assign({}, e, { at: e.at0 || e.at, sh: e.sh0 || '', sid: e.ks || '' });
  /* sotuv yigʻindisi, qaytarilgan tovar puli ayirilgan. o: {from?, br?, sid?, sh?} — smenada qaytargan odamning kassasidan, xodim natijasida sotgan odamning savdosidan ayriladi */
  function sold(db, o) {
    const r = { n: 0, sum: 0, naqd: 0, karta: 0, nasiya: 0, ret: 0, pul: 0, ij: 0, ijg: 0, ijk: 0 }, ck = {}, kim = {};
    const yoq = {};
    if (o.sid) db.ev.forEach((e) => { if (e.t === 'sale' && e.chek) kim[e.chek] = (!o.kas && e.rs) || e.sid; });
    db.ev.forEach((e) => {
      if (e.t === 'pul' && !e.demo && e.pay !== 'karta' && (!o.from || e.at >= o.from) && (!o.br || e.b === o.br) && (!o.sh || e.sh === o.sh) && (!o.sid || e.sid === o.sid)) r.pul += +e.sum || 0;
      const s = e.t === 'sale' ? 1 : e.t === 'ret' ? -1 : 0;
      if (s < 0 && e.bk) e = asl(e);
      if (!s || e.demo || (o.from && e.at < o.from) || (o.br && e.b !== o.br) || (o.sh && e.sh !== o.sh) || (o.sid && (s > 0 ? (!o.kas && e.rs) || e.sid : kim[e.chek] || e.sid) !== o.sid)) return;
      const v = s * e.q * e.price;
      r.sum += v; if (e.bk) yoq[e.chek] = 1; else if (s > 0) ck[e.chek || e.id] = 1; else r.ret -= v;
      if (e.pay === 'aralash') { const z = e.nas === undefined ? v / 2 : s * e.nas; r.nasiya += z; r.naqd += v - z; } else r[e.pay === 'karta' || e.pay === 'nasiya' ? e.pay : 'naqd'] += v;
    });
    for (const k in db.ij || {}) { const j = db.ij[k]; if (!j || (o.br && j.br !== o.br)) continue; for (const f in j) { const t = f.slice(0, 2) === 't:' && j[f]; if (!t || (o.from && t.at < o.from) || (o.sh && t.sh !== o.sh) || (o.sid && t.sid !== o.sid)) continue; const h = (+t.haq || 0) + (+t.jar || 0), g = +t.gar || 0; if (t.pay === 'karta') r.ijk += h + g; else { r.ij += h; r.ijg += g; } } }
    r.n = Object.keys(ck).filter((k) => !yoq[k]).length;
    return r;
  }
  function shiftSum(db, sh) {
    const o = sold(db, { sh: sh.id }), z = {};
    o.ry = { n: 0, sum: 0 };         // shu smenada tuzgan roʻyxatlari boshqa odamning kassasida sotildi
    db.ev.forEach((e) => { if (e.t !== 'sale' || e.demo || e.rs !== sh.staff || e.at < sh.from || (sh.to && e.at > sh.to)) return; z[e.chek || e.id] = 1; o.ry.sum += e.q * e.price; });
    o.ry.n = Object.keys(z).length;
    o.need = (+sh.cash0 || 0) + o.naqd + o.pul + o.ij + o.ijg; o.ms = (sh.to || now()) - sh.from;
    if (o.ry) db.ev.forEach((e) => { if (!e.bk || e.demo || !z[e.chek]) return; if (z[e.chek] === 1) { z[e.chek] = 2; o.ry.n--; } o.ry.sum -= e.q * e.price; });          // bekor qilingani roʻyxat natijasidan ham chiqadi
    return o;
  }
  function closeShift(cash) {
    return act((db) => {
      const id = meId(db), sh = QH.smena(db, id);
      if (!sh) return { ok: false, err: 'Ochiq smena yoʻq' };
      const s = shiftSum(db, sh);
      sh.to = now(); sh.cash1 = cash === '' || cash === undefined ? null : +cash || 0; sh.n = s.n; sh.sum = s.sum; sh.need = s.need;
      const d = sh.cash1 === null ? 0 : sh.cash1 - s.need;
      log(db, 'smena', id, sh.asg, db.staff[id].name + ' ' + bn(db, sh.br) + 'dagi smenani yopdi: ' + dur(s.ms) + ', ' + s.n + ' chek' + (sh.cash1 === null ? '' : ', kassa ' + QDB.fmt(sh.cash1) + (d ? ' (farq ' + (d > 0 ? '+' : '−') + QDB.fmt(Math.abs(d)) + ')' : ', farq yoʻq')));
      return { ok: true, sum: s, diff: d };
    });
  }
  function moveShift(br, cash) { const r = closeShift(cash); if (!r.ok) return r; const o = openShift(br, 0); return Object.assign({}, r, o); }
  const dur = (ms) => { const m = Math.max(0, Math.round(ms / 6e4)), h = Math.floor(m / 60); return h ? h + ' soat' + (m % 60 ? ' ' + (m % 60) + ' daqiqa' : '') : m + ' daqiqa'; };
  // yozuvga qoʻshiladigan izlar: kim, qaysi lavozimda, qaysi smenada; boshqa joydan turib qilingan boʻlsa — qayerdan
  function stamp(db, key) {
    const id = meId(db), h = here(db), sh = QH.smena(db, id), c = QH.can(db, id, key || 'sotuv', { br: h.id, shift: { br: h.id, from: 1, to: 0 } }), a = c.asg && db.asg[c.asg];
    const o = { by: (db.staff[id] || {}).name || db.me, sid: id, role: a ? a.role : '' };
    if (sh && (sh.br === h.id || !QH.smenasiz(db, id, h.id))) { o.sh = sh.id; if (sh.br !== h.id) o.fr = sh.br; }
    return o;
  }
  const who = (db, e) => { const s = e.sid && db.staff[e.sid], n = s ? s.name : e.by || '—'; return n + (e.fr ? ', ' + bs(db, e.fr) + 'dan turib, ' + bs(db, e.b) + ' uchun' : ''); };
  // natija: kim, qayerda, qaysi lavozimda qancha sotgan va ishlagan
  function stats(db, from) {
    const m = {}, key = (s, b, r) => s + '|' + b + '|' + r, row = (s, b, r) => m[key(s, b, r)] || (m[key(s, b, r)] = { staff: s, br: b, role: r, n: 0, sum: 0, ms: 0, ck: {} });
    const ega = db.staff[EGA] ? db.staff[EGA].name : '';   // 1.1 dan oldingi cheklarda faqat ism bor: egasiniki deb olinadi
    db.ev.forEach((e) => { const sid = e.rs || e.sid || (e.by && e.by === ega ? EGA : ''); if (e.t !== 'sale' || !sid || e.demo || e.at < from) return; const x = row(sid, e.b, (e.rs ? e.rr : e.role) || (sid === EGA ? 'egasi' : 'sotuvchi')); x.sum += e.q * e.price; x.ck[e.chek || e.id] = 1; });
    // qaytarilgan tovar shu chekni sotgan xodimning natijasidan ayriladi
    const yoq = {};
    const ck = {}; db.ev.forEach((e) => { if (e.t === 'sale' && e.chek) ck[e.chek] = e; });
    db.ev.forEach((e) => { if (e.t !== 'ret' || e.demo) return; if (e.bk) { yoq[e.chek] = 1; e = asl(e); } if (e.at < from) return; const f = ck[e.chek] || e, sid = f.rs || f.sid || (f.by && f.by === ega ? EGA : ''); if (sid) row(sid, e.b, (f.rs ? f.rr : f.role) || (sid === EGA ? 'egasi' : 'sotuvchi')).sum -= e.q * e.price; });
    Object.keys(db.shift).forEach((k) => { const h = db.shift[k], a = db.asg[h.asg]; const t1 = h.to || now(); if (t1 < from) return; row(h.staff, h.br, a ? a.role : 'sotuvchi').ms += t1 - Math.max(h.from, from); });
    return Object.keys(m).map((k) => Object.assign(m[k], { n: Object.keys(m[k].ck).filter((c) => !yoq[c]).length })).sort((a, b) => b.sum - a.sum || b.ms - a.ms);
  }
  // boshlangʻich holat: shu qurilmadagi sessiya, PIN, qulf va saqlangan savatlar oʻchadi
  function wipe() {
    [SESS, LOCK, JOIN].forEach((k) => ls.set(k, null));
    try { if (W.qoDisk) W.qoDisk.remove(PINS); else W.localStorage.removeItem(PINS); Object.keys(W.localStorage).forEach((k) => { if (k.indexOf('qo-savat-v1-') === 0) W.localStorage.removeItem(k); }); } catch (e) {}
    ping();
  }
  const ago = (t) => { const d = now() - t; return d < 6e4 ? 'hozir' : d < 36e5 ? Math.floor(d / 6e4) + ' daqiqa oldin' : QDB.when(t); };
  return { EGA, AEGA, COLS, DAY, TERMS, get, act, dropDemo, sha, sess, setSess, dev, meId, me, owner, places, here, setPlace, ctx, can, has, page, NAV, list, phone, phoneF, phoneOk, addStaff, addAsg, setAsg, delAsg, setStaff, fire, rehire, warn, warnAll, term, termKey, dayEnd,
    invite, invOf, invText, invMsg, confirm, conf, read, accept, byCode, pinHas, pinLen, pinAny, pinSet, pinDel, pinOk, locked, lock, login, approver, openShift, closeShift, moveShift, sold, shiftSum, dur, stamp, who, stats, ago, jur: push, wipe, bn, bs, rn, ga, aName, vOf, PAYN,
    on: (cb) => QDB.on(cb), demoN: (db) => Object.keys(db.staff).filter((k) => db.staff[k].demo).length };
})();
/*qo-xodim:end*/
return { QX };
};
F["2a307f9ab6"] = function () {
const { QX } = __qoU("6b10cf038b"); /*qo-karta:begin v1 — kartani bosib turib (yoki «⋯», sichqonchaning oʻng tugmasi) sozlash: davr, filial, koʻrinish, oʻlcham, joy, yashirish*/
const KS = (() => {
  const K = 'qo-karta-v1';
  const W = typeof window !== 'undefined' ? window : {};
  let mem = null;
  const read = (k) => { try { return JSON.parse(W.localStorage.getItem(k) || 'null'); } catch (e) { return null; } };
  const uid = () => { const s = read('qo-sess-v1'); return (s && s.staff) || 'ega'; };
  const all = () => { const a = read(K); if (a) mem = a; return mem || {}; };
  const get = (pg) => { const u = all()[uid()] || {}; const p = u[pg] || {}; return { ord: p.ord || [], c: p.c || {} }; };
  const put = (pg, v) => {
    const a = Object.assign({}, all()), id = uid(), u = Object.assign({}, a[id]);
    if (v && (v.ord.length || Object.keys(v.c).length)) u[pg] = v; else delete u[pg];
    a[id] = u; mem = a;
    try { W.localStorage.setItem(K, JSON.stringify(a)); } catch (e) {}
    try { W.dispatchEvent(new CustomEvent('qo-karta')); } catch (e) {}
  };
  // tartib: saqlangan + roʻyxatda yoʻq (yangi) kartalar oʻz joyida
  const seq = (keys, ord) => {
    const o = ord.filter((k) => keys.indexOf(k) >= 0);
    keys.forEach((k, i) => { if (o.indexOf(k) < 0) o.splice(Math.min(i, o.length), 0, k); });
    return o;
  };
  const card = (pg, k, patch) => {
    const st = get(pg), c = Object.assign({}, st.c), n = Object.assign({}, c[k], patch);
    Object.keys(n).forEach((x) => { if (n[x] === null || n[x] === undefined) delete n[x]; });
    if (Object.keys(n).length) c[k] = n; else delete c[k];
    put(pg, { ord: st.ord, c });
  };
  const swap = (pg, keys, a, b) => {
    const st = get(pg), o = seq(keys, st.ord), i = o.indexOf(a), j = o.indexOf(b);
    if (i < 0 || j < 0 || i === j) return;
    o[i] = b; o[j] = a;
    put(pg, { ord: o.join() === keys.join() ? [] : o, c: st.c });
  };
  return { get, put, seq, card, swap, uid };
})();
const KS_PER = { kun: 'Bugun', hafta: 'Hafta', oy: '30 kun', yil: 'Yil' };
const KS_VIEW = { asl: 'Rasm', raqam: 'Raqam', ustun: 'Ustun', chiziq: 'Chiziq' };
const KS_IC = {
  asl: 'M11 2v20c-5.07-.5-9-4.79-9-10s3.93-9.500 9-10zm2.030 0v8.990H22c-.47-4.740-4.240-8.520-8.970-8.990zm0 11.010V22c4.740-.47 8.500-4.250 8.970-8.990h-8.970z',
  raqam: 'M4 17V9H2V7h4v10H4zm18-2a2 2 0 0 1-2 2h-4v-2h4v-2h-2v-2h2V9h-4V7h4a2 2 0 0 1 2 2v1.500c0 .83-.67 1.500-1.500 1.500.83 0 1.500.67 1.500 1.500V15zm-8 0v2H8v-4a2 2 0 0 1 2-2h2V9H8V7h4a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-2v2h4z',
  ustun: 'M5 9.200h3V19H5zM10.600 5h2.800v14h-2.800zm5.600 8H19v6h-2.800z',
  chiziq: 'm3.500 18.490 6-6.010 4 4L22 6.920l-1.410-1.410-7.090 7.970-4-4L2 16.990z'
};
/* self — sahifa; D = { page, brk:[qator uzilishlari], br:[[id,nom]], cards:[{ k, t, w, per, br, v, x:(per,br)=>({val,ser,lab,…}) }] }; R — batafsil oynasi (dt, sp) */
// karta maydonlari: need — kerak huquq (yoki bir nechtasidan bittasi), nb — faqat shu filialniki, both — «Rasm» koʻrinishida hamma filial raqami bor,
// all — raqami filialga ajralmaydi (faqat hamma filialni koʻradigan odamga), lv/lw — bitta filialni koʻradigan odam uchun boshlangʻich koʻrinish va eni
function ksVals(self, D0, R, P) {
  const X = typeof QX === 'undefined' ? null : QX, ega = !X || X.owner(), DB = D0.br || [];
  const may = (c, b) => ega || !c.need || [].concat(c.need).some((h) => X.has(h, b));
  const brs = (c) => (ega || !c.br ? DB : DB.filter((b) => may(c, b[0])));
  const okc = (c) => (c.all && !ega && DB.some((b) => !may(c, b[0])) ? false : c.nb ? may(c, c.nb) : c.br && !ega ? brs(c).length > 0 : may(c));
  const D = Object.assign({}, D0, { cards: D0.cards.filter(okc) });
  const s = self.state || {}, st = KS.get(D.page), keys = D.cards.filter((c) => !c.solo).map((c) => c.k), ord = KS.seq(keys, st.ord);
  const by = {}; D.cards.forEach((c) => { by[c.k] = c; });
  const cur = s.ks && by[s.ks.k] ? by[s.ks.k] : null, sw = s.ksw && by[s.ksw] ? s.ksw : null;
  const upd = (k, patch) => { KS.card(D.page, k, patch); self.setState({ _ks: (s._ks || 0) + 1 }); };
  const WD = { k: '1 1 190px', y: '1 1 calc(50% - 8px)', t: '1 1 100%' };
  const cv = {}, ko = {}, dt = {}, sp = {};
  D.cards.forEach((c) => {
    const o = st.c[c.k] || {}, per = o.p || (c.per ? c.per[0] : '');
    // xodim faqat oʻz joylarining raqamini koʻradi
    const bl = brs(c), lim = !ega && !!c.br && bl.length < DB.length, br = o.b && bl.some((b) => b[0] === o.b) ? o.b : lim ? bl[0][0] : '*';
    const v = o.v && (c.v || []).indexOf(o.v) >= 0 ? o.v : lim && c.lv ? c.lv : lim && c.both && (c.v || []).indexOf('raqam') >= 0 ? 'raqam' : 'asl';
    const x = c.x ? c.x(o.p || '', br) : {};
    const ser = x.ser || [], mx = Math.max.apply(null, ser.concat([0.0001])), n = ser.length, col = c.c || P.b, dim = c.ct || P.bT;
    const step = Math.max(1, Math.ceil(n / 7)), W0 = 300, H0 = 76, yoq = (v === 'ustun' || v === 'chiziq') && !ser.some((q) => q > 0);   // yoq — davrda hech narsa boʻlmagan
    const pt = ser.map((q, i) => [n > 1 ? 4 + i * (W0 - 8) / (n - 1) : W0 / 2, 6 + (H0 - 12) * (1 - q / mx)]);
    const line = pt.map((q, i) => { if (!i) return 'M' + q[0].toFixed(1) + ' ' + q[1].toFixed(1); const a = pt[i - 1], m = (a[0] + q[0]) / 2; return 'C' + m.toFixed(1) + ' ' + a[1].toFixed(1) + ' ' + m.toFixed(1) + ' ' + q[1].toFixed(1) + ' ' + q[0].toFixed(1) + ' ' + q[1].toFixed(1); }).join(' ');
    cv[c.k] = { on: !o.h, o: String((ord.indexOf(c.k) + 1) * 10), f: WD[o.w] || (lim && c.lw) || c.w || '1 1 230px', v, x, asl: v === 'asl', num: v === 'raqam', ust: v === 'ustun' && !yoq, chz: v === 'chiziq' && !yoq, yoq,
      al: c.t + (x.val ? ': ' + x.val : ''), col, dim,
      bars: v === 'ustun' ? ser.map((q, i) => ({ h: Math.max(3, Math.round(100 * q / mx)) + '%', c: i === (x.hi === undefined ? n - 1 : x.hi) ? col : dim, l: (n <= 8 || i % step === 0 || i === n - 1) ? (x.lab || [])[i] || '' : '', t: n <= 8 ? (x.f ? x.f(q) : String(q)) : '' })) : [],
      line: v === 'chiziq' ? line : '', area: v === 'chiziq' && n > 1 ? line + ' L' + pt[n - 1][0].toFixed(1) + ' ' + H0 + ' L' + pt[0][0].toFixed(1) + ' ' + H0 + ' Z' : '',
      lx: v === 'chiziq' ? (x.lab || []).filter((_, i) => i % Math.max(1, Math.ceil(n / 6)) === 0 || i === n - 1).map((l) => ({ l })) : [] };
    ko[c.k] = (e) => {
      if (e && e.stopPropagation) e.stopPropagation();
      const el = e && e.currentTarget && e.currentTarget.closest ? e.currentTarget.closest('.qo-card') : null, r = el ? el.getBoundingClientRect() : null;
      self.setState({ det: null, ksw: null, ks: { k: c.k, r: r ? { x: r.left, y: r.top, w: r.width, h: r.height, vw: window.innerWidth, vh: window.innerHeight } : null } });
    };
    const d0 = R && R.dt ? R.dt[c.k] : null;
    dt[c.k] = (e) => {
      if (sw) {
        if (sw !== c.k) { KS.swap(D.page, keys, sw, c.k); self.say('Joyi almashdi: «' + by[sw].t + '» va «' + c.t + '»'); }
        self.setState({ ksw: null }); return;
      }
      if (d0) d0(e);
    };
    const s0 = R && R.sp ? R.sp[c.k] : null;
    sp[c.k] = sw ? { z: 'auto', ol: sw === c.k ? '3px solid ' + P.b : '2px dashed ' + P.b } : cur && cur.k === c.k ? { z: '57', ol: '3px solid ' + P.b } : (s0 || { z: 'auto', ol: '0 solid transparent' });
  });
  D0.cards.forEach((c) => { if (!okc(c)) { cv[c.k] = { on: false, o: '0', f: '1 1 0px', x: {}, bars: [], lx: [] }; ko[c.k] = () => {}; } });
  const hid = D.cards.map((c) => c.k).filter((k) => (st.c[k] || {}).h);
  const out = {
    cv, ko, ksHid: hid.map((k) => ({ t: by[k].t, al: by[k].t + ' kartasini qaytarish', go: () => { upd(k, { h: null }); self.say('«' + by[k].t + '» kartasi qaytdi'); } })), ksHas: hid.length > 0,
    ksSw: !!sw, ksSwT: sw ? '«' + by[sw].t + '» bilan joy almashadigan kartani bosing' : '', ksSwNo: () => self.setState({ ksw: null }),
    ksOn: !!cur, ksNo: () => self.setState({ ks: null }), ksT: '', ksL: '0px', ksTop: '0px', ksMh: '80vh', ksPer: [], ksBr: [], ksV: [], ksW: [], ksHasPer: false, ksHasBr: false, ksHasV: false, ksHasMv: false
  };
  out.dt = Object.assign({}, R && R.dt, dt); out.sp = Object.assign({}, R && R.sp, sp);
  // batafsil oynasi: xodimga boshqa filial raqamlari chiqmaydi
  const dc = s.det && by[s.det];
  if (dc && R && R.det && !ega && dc.br && brs(dc).length < DB.length) out.det = Object.assign({}, R.det, { value: cv[dc.k].x.val || R.det.value, sub: DB.find((b) => b[0] === brs(dc)[0][0])[1], mLo: '', mHi: '', meter: '0%', why: 'Bu yerda faqat siz ishlaydigan joyning raqami koʻrsatilgan.', tips: [], hasLink: false });
  if (!cur) return out;
  const c = cur, o = st.c[c.k] || {}, G = 14, wW = 328;
  const vw = typeof window !== 'undefined' ? window.innerWidth : 1440, vh = typeof window !== 'undefined' ? window.innerHeight : 900;
  const r = s.ks.r || { x: 260, y: 140, w: 300, h: 150, vw, vh };
  const right = vw - (r.x + r.w) - G >= wW + 8, left = r.x - G >= wW + 8;
  const l = right ? r.x + r.w + G : left ? r.x - G - wW : Math.max(12, Math.min(vw - wW - 12, r.x + r.w / 2 - wW / 2));
  const est = 150 + (c.per ? 74 : 0) + (c.br ? 74 : 0) + ((c.v || []).length > 1 ? 92 : 0) + 130;
  const t = Math.max(12, Math.min(right || left ? r.y : r.y + Math.min(r.h, 120) + G, vh - est - 12));
  const seg = (vals, val, set) => vals.map(([v, label, ic]) => { const on = v === val; return { label, ic: ic || '', on: on ? 'true' : 'false', bg: on ? P.b : P.card2, fg: on ? P.onB : P.text, go: () => set(v) }; });
  const i = ord.indexOf(c.k);
  const mv = (d) => { let j = i + d; while (ord[j] && (st.c[ord[j]] || {}).h) j += d; if (!ord[j]) { self.say(d < 0 ? 'Bu karta eng boshida' : 'Bu karta eng oxirida'); return; } KS.swap(D.page, keys, c.k, ord[j]); self.setState({ ks: null, _ks: (s._ks || 0) + 1 }); self.say('«' + c.t + '» ' + (d < 0 ? 'oldinga' : 'keyinga') + ' surildi'); };
  return Object.assign(out, {
    ksHasMv: !c.solo, ksT: c.t, ksL: l + 'px', ksTop: t + 'px', ksMh: (vh - t - 12) + 'px', ksO: right ? 'left top' : left ? 'right top' : 'center top',
    ksHasPer: !!c.per, ksPer: c.per ? seg(c.per.map((p) => [p, (c.pn || KS_PER)[p] || p]), o.p || c.pd || c.per[0], (v) => upd(c.k, { p: v })) : [],
    ksHasBr: !!c.br && brs(c).length > 1, ksBr: c.br ? seg((brs(c).length < DB.length ? [] : [['*', 'Hammasi']]).concat(brs(c)), o.b || (brs(c).length < DB.length ? brs(c)[0][0] : '*'), (v) => upd(c.k, { b: v === '*' ? null : v })) : [],
    ksHasV: (c.v || []).length > 1, ksV: seg((c.v || ['asl']).map((v) => (c.vn && c.vn[v] ? [v, c.vn[v][0], c.vn[v][1]] : [v, KS_VIEW[v], KS_IC[v]])), cv[c.k].v, (v) => upd(c.k, { v: v === 'asl' && !c.lv ? null : v })),
    ksW: seg([['k', 'Kichik'], ['o', 'Oʻrta'], ['y', 'Yarim'], ['t', 'Toʻliq']], o.w || 'o', (v) => upd(c.k, { w: v === 'o' ? null : v })),
    ksPrev: () => mv(-1), ksNext: () => mv(1), ksPick: () => self.setState({ ks: null, ksw: c.k }),
    ksHide: () => { upd(c.k, { h: 1 }); self.setState({ ks: null }); self.say('«' + c.t + '» yashirildi — pastdagi «Yashirilgan kartalar» qatoridan qaytarasiz'); },
    ksRst: () => { const n = KS.get(D.page); const cc = Object.assign({}, n.c); delete cc[c.k]; KS.put(D.page, { ord: n.ord, c: cc }); self.setState({ ks: null, _ks: (s._ks || 0) + 1 }); self.say('«' + c.t + '» asl holatiga qaytdi'); },
    ksRstAll: () => { KS.put(D.page, null); self.setState({ ks: null, _ks: (s._ks || 0) + 1 }); self.say('Shu sahifadagi hamma karta asl holatiga qaytdi'); }
  });
}
function qoBosInit() {
  const W = typeof window !== 'undefined' ? window : null, D = typeof document !== 'undefined' ? document : null;
  if (!W || !D || W.__qoBos) return;
  W.__qoBos = 1;
  const MS = 480, MOVE = 12, SKIP = 'a,button:not(.qo-more),input,select,textarea,label,[role="switch"],[role="slider"],[data-qo-nobos]';
  let tm = 0, card = null, x0 = 0, y0 = 0, eat = 0, last = 0;
  const off = () => { clearTimeout(tm); if (card) card.classList.remove('qo-hold'); card = null; };
  const find = (e) => { const g = e.target; if (!g || !g.closest) return null; const c = g.closest('.qo-card'); if (!c || (g.closest(SKIP) && c.contains(g.closest(SKIP)))) return null; return c.querySelector('.qo-dots') ? c : null; };
  const fire = (c) => { const b = c.querySelector('.qo-dots'); last = Date.now(); if (b) b.click(); };
  D.addEventListener('pointerdown', (e) => {
    off();
    if (e.button) return;
    const c = find(e);
    if (!c) return;
    card = c; x0 = e.clientX; y0 = e.clientY; c.classList.add('qo-hold');
    tm = setTimeout(() => { const q = card; off(); if (!q) return; eat = 1; try { if (W.navigator.vibrate) W.navigator.vibrate(14); } catch (er) {} fire(q); }, MS);
  }, true);
  D.addEventListener('pointermove', (e) => { if (card && Math.abs(e.clientX - x0) + Math.abs(e.clientY - y0) > MOVE) off(); }, true);
  D.addEventListener('pointerup', () => { off(); if (eat === 1) eat = Date.now(); }, true);
  D.addEventListener('pointercancel', () => { off(); if (eat === 1) eat = Date.now(); }, true);
  D.addEventListener('scroll', off, true);
  W.addEventListener('blur', off);
  // bosib turilgandan keyin barmoq koʻtarilganda chiqadigan oddiy bosish hisobga olinmaydi
  D.addEventListener('click', (e) => { if (e.isTrusted && eat && (eat === 1 || Date.now() - eat < 450)) { e.preventDefault(); e.stopPropagation(); } if (e.isTrusted) eat = 0; }, true);
  D.addEventListener('contextmenu', (e) => { const c = find(e); if (!c) return; e.preventDefault(); if (Date.now() - last > 700) { off(); fire(c); } });
}
/*qo-karta:end*/
return { KS, KS_PER, KS_VIEW, KS_IC, ksVals, qoBosInit };
};
F["0c1f248f67"] = function () {
const { QX } = __qoU("5ff1af60b9"); const { QDB } = __qoU("b0bb713a94"); /*qo-amal:begin v1 — haqiqiy amallar bitta joyda. PC va mobil ekranlar bazaga shu yerdan yozadi; sinxron moduli (QSync) boʻlsa ham, boʻlmasa ham bir xil ishlaydi.
  Chaqirish: QOAmal.<amal>(X, o) → {ok, err, …}. ok boʻlmasa hech narsa yozilmagan, err — ekranga chiqadigan sabab (txt ham shu).
    X — xodimlar moduli (QX): kim, lavozimi, smenasi, qayerdan turib qilgani X.stamp dan, huquqi X.can dan olinadi. null boʻlsa huquq tekshirilmaydi, ism o.kim dan yoziladi.
    o.br — filial id si ('or', 'jm' …); yozilmasa X.here(). o.lines — [[kod, miqdor, narx?, {why, okD, okBy}?]…] yoki [{k, q, pr, why, okD, okBy}…]; narx yozilmasa narx qoidasidagi narx (umumiy/qo-narx.js; qoida yoʻq boʻlsa kartochkadagi).
  sotuv(X, {lines, cust, pay: 'naqd'|'karta'|'nasiya'|'aralash', tol?, okBy?, ry?, nd?, ndOk?})  → {no: chek raqami, sum, nas, n}; tol — «aralash» da hozir toʻlangan pul, qolgani qarzga yoziladi (nas)
                                 nasiya, chegirma yoki mijoz limiti toʻssa {ok: false, nasiya|chegirma|limit: 1}
                                 nd — kassada qoʻlda tanlangan mijoz turi ('', 'usta', 'ulg'); arzonlashtirsa va chegirma huquqi yetmasa {ok: false, chegirma: 1, nd: 1}, ndOk — ruxsat bergan odam
  kam(br, lines)                 → erkin qoldiqdan koʻp soʻralgan qatorlar [{k, nom, bor, kerak, u}] (sotuvni toʻsmaydi, ogohlantirish uchun)
  kassaga(X, {lines, cust, pay, nom, band?, nd?, ndOk?}) → {id}; band: 1 — tovari ham band qilinadi; kutgan(X, br) → kassada kutayotgan roʻyxatlar; roy(X, id, qaytar) → {r}: kassir ochadi (0) yoki yuborgan odam qaytarib oladi (1)
  hisob(lines, {cust, pay, tol, nd}) → chek hali yozilmagan holda uning hisobi · jami(lines, {cust, pay, nd}) → roʻyxat summasi · narxQoida(X, {usta, ulg, karta, nasiya, yax, nom?}) · narxMah(X, kod, {price, floor, wq, wp, chg, usta, ulg, karta, nasiya, mijoz: {id: narx}}) → {n}
  chek(no) → {no, at, cust, pay, by, sh, bk: {at, by, sid, why, okBy}|null, L: [{k, br, nom, u, pr, sot, qayt, q}], sum} yoki null; qaytar(X, {no, son?: {'kod|joy|narx': miqdor}}) → {sum, n}; son yozilmasa hammasi
  bekorMi(no, X) → {ok, txt, ruxsat: 1 — PIN bilan tasdiq kerak, joy: 1 — avval smena ochish kerak, C: chek}; bekor(X, {no, why, okBy?}) → {no, sum, n, br, qarzdan — pul qaytarilmaydigan (qarzga yozilgan) qismi}
  kirim(X, {lines, sup?}) · chiqim(X, {lines, why}) · sanoq(X, {son: {kod: sanalgan miqdor}}) → {n, farq: [{k, nom, a, b}]}
  buyurtma(X, {lines, yakun?}) → {id, st, n}: yakun boʻlmasa kunlik roʻyxatga yigʻiladi, boʻlsa tasdiqlangan (huquqi yetsa) yoki tasdiqqa ketgan boʻladi
  tasdiq(X, id, 1 tasdiqlash | 0 rad etish | -1 qarorni qaytarish, sabab?) → {st}
  buyQator(id, sup) → [{k, q, p}]; keldi(X, id, sup, {kod: kelgan miqdor}?) → buyurtmadagi yuk qabul qilinadi, qoldiq koʻpayadi
  kochir(X, {dan, br, lines, yubor?}) → {id, st}: «dan» filialidan «br» ga soʻrash; yubor — joʻnatuvchi joyning oʻzida yozilsa, darrov yoʻlga chiqadi
  kochirlar(X, br) → {kel: [shu joyga keladigan], ket: [shu joydan soʻralgan]}; jonat(X, id, {kod: miqdor}?) · qabulk(X, id, {kod: miqdor}?) · kochirrad(X, id)
  mijozlar(q?) → [{id, name, typ, tel, st, debt, limit, nx, tl, ol}] · mijoz(X, {id?, name, tel, typ, limit, nd}) → {id, bor?} · tolov(X, {id, sum, pay}) → {qarz}
  tarix(id, n = 12, tur?: 'xarid'|'tolov'|'qaytgan') → [{t: 'sale'|'ret'|'pul', at, chek, no, pay, by, br, n, sum, qs, bk?: {at, by, why}, L: [{k, nom, u, q, pr, qayt}]}] · tarixJami(id) → {n, sum, orta, oxir, top, toladi, qaytgan}
  taminotchilar() → [{id, nom, kun, tel, n}] · taminotchi(X, {id?, nom, kun, tel}) → {id} · buyQaytar(X, id) — oʻzi yozgan, hali tasdiqlanmagan buyurtmani qaytarib olish
    db.kochir[id] = {id, dan, br, lines: [{k, q}], st: 'kut'|'yolda'|'keldi'|'yoq'|'qaytdi', at, by, sid, role, at2, by2, at3, by3, got}*/
(function (W) {
  'use strict';
  if (W.QOAmal) return;
  const B = () => W.qoDB || (typeof QDB !== 'undefined' ? QDB : null), KUN = 864e5;
  const QN = () => W.QONarx;          // narx qoidalari: umumiy/qo-narx.js
  const bormi = (v) => v !== undefined && v !== null;
  const Y = () => W.qoYadro || (typeof QY !== 'undefined' ? QY : null);          // mijoz qarzi hisobi: umumiy/yadro.js (server ham shu bilan hisoblaydi)
  const r3 = (x) => Math.round((+x || 0) * 1000) / 1000;
  const pul = (n) => Math.round(+n || 0).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  const son = (n) => { const x = r3(n), b = Math.trunc(x), k = String(r3(Math.abs(x - b))).slice(2); return (x < 0 && b === 0 ? '-' : '') + pul(b) + (k ? ',' + k : ''); };
  const rad = (txt, o) => Object.assign({ ok: false, err: txt, txt }, o);
  const ha = (o) => Object.assign({ ok: true, err: '', txt: '' }, o);
  const vaqt = () => { const q = W.QSync; return q && q.ulangan && q.ulangan() ? q.soat() : Date.now(); };
  const kalit = (h) => h + vaqt().toString(36) + Math.random().toString(36).slice(2, 6);

  const joy = (X, db, i) => { const h = X && X.here(db); return (h && h.id) || (db.br[i || 0] || db.br[0] || {}).id || ''; };
  const iz = (X, db, k, kim) => (X ? X.stamp(db, k) : { by: kim || db.me || '' });
  const mumkin = (X, k, br, val) => { const r = X ? X.can(k, val === undefined ? { br } : { br, val }) : { ok: true, txt: '' }; return Object.assign({}, r, { err: r.ok ? '' : r.txt || 'Bu ishga huquqingiz yoʻq' }); };
  // boshqa odamning PIN kodi yordam beradimi: huquq berilmagan yoki chegara oshgan. Smena yopiq, tayinlov toʻxtagan boʻlsa — yoʻq
  const pinli = (R) => R.why === 'huquq' || R.why === 'kop';
  // qurilma yangilangan, asosiy kompyuter (server) esa hali yoʻq: u bekor qilishni, PIN bilan ruxsatni va yangi sohalarni bilmaydi, yozuvni rad etardi. Yangi server cfg/srv yozadi (sinxron.js, belgi)
  const eskiServer = (db) => { const q = W.QSync; return !!(q && q.ulangan && q.ulangan()) && !(+((db || B().load()).cfg || {}).srv >= 132); };
  const YANGILA = 'Asosiy kompyuterdagi dastur hali eski. Avval uni yangilang';
  const brNom = (db, br) => { const b = db.br.find((x) => x.id === br); return b ? b.name : br || ''; };
  const bor = (p, br) => +(B().bs(p, br).q) || 0;
  const erkin = (p, br) => { const s = B().bs(p, br); return r3((+s.q || 0) - (+s.band || 0)); };          // band qilinmagani
  const hs = (p, br) => !!(B().hisobsiz && B().hisobsiz(p, br));          // qoldigʻi hali yozilmagan: faqat kirim hisobni boshlaydi
  function bandYur(p, br, d) { const s = B().bs(p, br); if (d > 0 && hs(p, br)) return; p.s[br] = Object.assign({}, s, { band: Math.max(0, r3((+s.band || 0) + d)) }); }
  function yur(p, br, d, kir) { const s = B().bs(p, br); if (!kir && hs(p, br)) return 0; p.s[br] = Object.assign({}, s, { q: r3((+s.q || 0) + d), bh: 1 }); return p.s[br].q; }
  // [[kod, miqdor, narx?, {why, okBy}?]…] → bazada bor mahsulotlar
  const qator = (db, L) => (L || []).map((x) => (Array.isArray(x) ? { p: db.p[x[0]], q: r3(x[1]), pr: +x[2] > 0 ? +x[2] : 0, o: x[3] || {} } : { p: db.p[x.k], q: r3(x.q), pr: +x.pr > 0 ? +x.pr : 0, o: x })).filter((x) => x.p && x.q > 0);
  const jurnal = (X, db, t, kim, matn) => { if (X && X.jur) X.jur(db, { t, by: kim.sid, staff: kim.sid, txt: (kim.by || 'Xodim') + ' ' + matn }); };

  /* chek raqami: 1-qurilma eski qatorini davom ettiradi (namunada 1043 dan, haqiqiy doʻkonda 1 dan), boshqalarining oʻz qatori bor (2-qurilma: 200001, 200002 …),
     shuning uchun aloqasiz sotilganda ham ikki chek bir xil raqam olmaydi */
  function raqam(db) {
    const q = W.QSync, no = q && q.ulangan && q.ulangan() ? q.no() : 0; db = db || B().load();
    const top = (b, e) => { let m = b; const k = +db.seq.chek || 0; if (k > m && k < e) m = k; db.ev.forEach((x) => { const c = +x.chek; if (x.t === 'sale' && c > m && c < e) m = c; }); return m + 1 < e ? m + 1 : 0; };
    return (no > 1 ? top(no * 1e5, (no + 1) * 1e5) : top(B().HAQ ? 0 : 1042, 2e5)) || top((no + 1) * 1e8, (no + 2) * 1e8);
  }

  /* qoldiqdan koʻp soʻralgan qatorlar: sotuvni toʻsmaydi, xodim koʻrib tasdiqlaydi (tovar qoʻlida turgan boʻlishi mumkin) */
  function kam(br, L) {
    const db = B().load(), m = {};
    qator(db, L).forEach((x) => { m[x.p.id] = r3((m[x.p.id] || 0) + x.q); });
    return Object.keys(m).filter((k) => m[k] > erkin(db.p[k], br) && !hs(db.p[k], br)).map((k) => ({ k, nom: db.p[k].name, bor: Math.max(0, erkin(db.p[k], br)), kerak: m[k], u: db.p[k].unit }));
  }

  // chekning hisobi: qoida boʻyicha narxlar (toʻlov shakli narxni oʻzgartiradi; nd berilmasa — mijozning oʻz turi), summa va qarzga yoziladigan qismi
  function hisobla(db, L, o) {
    const soni = {}; L.forEach((x) => { soni[x.p.id] = r3((soni[x.p.id] || 0) + x.q); });
    const narx = (tl, nd) => L.map((x) => QN().ol(db, x.p, { q: soni[x.p.id], cust: o.cust || '', pay: tl, nd }));
    const yigindi = (NR) => L.reduce((a, x, i) => a + x.q * (x.pr || NR[i].pr), 0);
    let pay = o.pay || 'naqd', NR = narx(pay, o.nd), sum = yigindi(NR), S0 = Math.round(sum);
    const nas = Y() ? Y().nasiyasi(pay, S0, pay === 'aralash' && +o.tol >= 0 && o.tol !== '' && bormi(o.tol) ? S0 - Math.round(+o.tol) : undefined) : 0;
    if (pay === 'aralash' && !nas) { pay = 'naqd'; NR = narx(pay, o.nd); sum = yigindi(NR); S0 = Math.round(sum); }          // hammasi toʻlandi: naqd narxida
    return { pay, narx, NR, sum, S0, nas };
  }
  /* kassa sahifasi uchun, sotuv() bilan aynan bir xil hisob. o: {cust, pay, tol?, nd?} → {pay, sum, nas, L}; L[i] — lines[i] niki (mahsuloti yoʻq boʻlsa null):
     {k, q, pr: olinadigan narx, c0: qoida narxi, asl: kartochkadagi narx, qol: 1 — qoʻlda yozilgan, sum, tur, tolov, izoh} */
  function hisob(lines, o) {
    const db = B().load(), T = (lines || []).map((l) => qator(db, [l])[0] || null), H = hisobla(db, T.filter(Boolean), o || {}); let n = 0;
    return { pay: H.pay, sum: H.S0, nas: H.nas, L: T.map((x) => { if (!x) return null; const R = H.NR[n++], pr = x.pr || R.pr; return { k: x.p.id, q: x.q, pr, c0: R.pr, asl: R.asl, qol: x.pr ? 1 : 0, sum: x.q * pr, tur: R.tur, tolov: R.tolov, izoh: R.izoh }; }) };
  }

  /* o: {lines, cust, pay, tol?, br?, kim?, okBy?, limitOk?, ry?} */
  function sotuv(X, o) {
    const db = B().load(), br = o.br || joy(X, db), L = qator(db, o.lines);
    if (!L.length) return rad('Roʻyxat boʻsh');
    const R = mumkin(X, 'sotuv', br);
    if (!R.ok) return R;
    const nq = L.find((x) => !x.pr && !(x.p.price > 0)); if (nq) return rad(nq.p.name + ': narxi yozilmagan', { narx: 1, k: nq.p.id });          // oyna: QOIsh.narxsiz
    const { pay, narx, NR, sum, S0, nas } = hisobla(db, L, o);
    const qol = bormi(o.nd), tn = qol && QN().turi(db, o.cust, o.nd) !== QN().turi(db, o.cust) ? narx(pay) : null;
    const arzon = L.map((x, i) => !!tn && NR[i].pr < tn[i].pr);          // qoʻlda tanlangan tur shu qatorni arzonlashtirdi
    for (let i = 0; i < L.length; i++) {          // kelishilgan narx: chegarasidan oshsa tasdiq (okD yoki okBy) kerak
      const x = L[i], c0 = NR[i].pr, f = x.pr && x.pr < c0 ? Math.round(1000 * (c0 - x.pr) / c0) / 10 : 0;
      if (!f || x.o.okBy || +x.o.okD >= f) continue;
      const C = mumkin(X, 'chegirma', br, f);
      if (!C.ok) return Object.assign({}, C, { chegirma: 1, k: x.p.id });
      if (x.p.floor && x.pr < x.p.floor && !mumkin(X, 'minnarx', br).ok) return rad(x.p.name + ': minimal narx ' + pul(x.p.floor) + ' soʻm', { chegirma: 1, k: x.p.id });
    }
    for (let i = 0; i < L.length; i++) {          // tur qoʻlda tanlangan: mijozning oʻz narxidan jami chegirma (narx yozilgan boʻlsa ham) chegirma huquqidan oshmasin
      const x = L[i], pr = x.pr || NR[i].pr;
      if (!arzon[i] || o.ndOk || !(pr < tn[i].pr)) continue;
      const f = Math.round(1000 * (tn[i].pr - pr) / tn[i].pr) / 10;
      if (!f || (x.pr && (x.o.okBy || +x.o.okD >= f))) continue;
      const C = mumkin(X, 'chegirma', br, f);
      if (!C.ok) return Object.assign({}, C, { chegirma: 1, nd: 1, k: x.p.id });
    }
    // qarzga yoziladigan qismi
    if (pay === 'nasiya' || pay === 'aralash') {
      if (!o.cust) return rad('Nasiya uchun roʻyxatga mijoz biriktiring');
      const N = mumkin(X, 'nasiya', br, nas);
      if (!N.ok && !o.okBy) return Object.assign({}, N, { nasiya: 1 });
      const c = (db.cu || {})[o.cust], q = c ? (+c.qarz || 0) + nas : 0, t = c && !o.okBy && !o.limitOk ? qarzTosiq(c, q) : '';
      if (t) { const oz = mumkin(X, 'limit', '').ok; return rad(c.name + ': ' + t + (oz ? '' : '. Egasining ruxsati kerak'), oz ? { limit: 1 } : { limit: 1, nasiya: 1 }); }
    }
    const no = raqam(db), st = iz(X, db, 'sotuv', o.kim), ro = o.ry && (db.list || {})[o.ry]; let yig = 0, yoz = 0;
    const tuz = ro && ro.sid && ro.sid !== st.sid ? { rs: ro.sid, rr: ro.role || '' } : {};          // roʻyxatni boshqa xodim tuzgan: savdo uning natijasiga yoziladi
    L.forEach((x, i) => {
      const p = x.p, R1 = NR[i], pr = x.pr || R1.pr; yig += x.q * pr; const n1 = S0 > 0 ? Math.round(nas * yig / sum) : 0, bul = n1 - yoz; yoz = n1;
      const e = Object.assign({ t: 'sale', p: p.id, b: br, q: x.q, price: pr, cust: o.cust || '', chek: no, pay }, pay === 'aralash' ? { nas: bul } : {}, st, o.okBy ? { okBy: o.okBy } : arzon[i] && o.ndOk ? { okBy: o.ndOk } : {}, o.ry ? { ry: o.ry } : {}, tuz,
        !x.pr && R1.tur ? { nt: R1.tur } : {}, !x.pr && R1.tolov ? { tt: R1.tolov } : {}, qol ? { nk: 1 } : {});
      yur(p, br, -x.q); p.idle = 0;
      B().ev(db, e); hisobga(db, e, !i);
      if (x.pr && x.pr < R1.pr) B().ev(db, Object.assign({ t: 'pd', p: p.id, b: br, from: R1.pr, to: pr, why: x.o.why || 'boshqa', cust: o.cust || '', q: x.q }, st, x.o.okBy ? { okBy: x.o.okBy } : {}));
    });
    db.seq.chek = no;
    B().save(db, 'sale');
    return ha({ no, sum: S0, nas: pay === 'naqd' || pay === 'karta' ? 0 : nas, n: L.length, br });
  }
  // shu mijozga yana nasiya berishga nima toʻsiq: muddati oʻtgan qarz yoki limit (0 — limit qoʻyilmagan); q — sotuvdan keyingi qarzi
  function qarzTosiq(c, q) { return Y().cuHol(c, vaqt()) === 'qarz' ? 'muddati oʻtgan qarzi bor, ' + pul(c.qarz) + ' soʻm' : +c.limit > 0 && q > +c.limit ? 'qarzi ' + pul(q) + ' soʻm boʻladi, limiti ' + pul(c.limit) + ' soʻm' : ''; }

  /* roʻyxatni kassaga berish; o.nom — xaridorni tanish uchun yozuv («Xaridor 7», «Qizil mashina»). o.band — tovari boshqa xaridorga sotilib ketmasin:
     erkin qoldiqdan chiqadi, roʻyxat ochilganda yoki qaytarib olinganda oʻzi boʻshaydi */
  const OZ = {};          // shu qurilmada hozirgina yozilgan roʻyxatlar: ular haqida «yangi roʻyxat keldi» deyilmaydi
  function kassaga(X, o) {
    const db = B().load(), br = o.br || joy(X, db), L = qator(db, o.lines);
    if (!L.length) return rad('Roʻyxat boʻsh');
    const R = mumkin(X, 'royxat', br);
    if (!R.ok) return R;
    if (!db.list) db.list = {};
    const id = kalit('r');
    db.list[id] = Object.assign({ id, br, cust: o.cust || '', nom: String(o.nom || '').slice(0, 60), pay: o.pay || 'naqd', lines: L.map((x) => ({ k: x.p.id, q: x.q, pr: x.pr || null, why: x.o.why || '', okD: x.o.okD || 0, okBy: x.o.okBy || '' })), at: vaqt(), st: 'kut' }, bormi(o.nd) ? { nd: QN().turi(db, '', o.nd) } : {}, o.ndOk ? { ndOk: String(o.ndOk) } : {}, iz(X, db, 'royxat', o.kim));
    const yet = o.band ? kam(br, o.lines) : [];
    if (o.band) { db.list[id].band = 1; db.list[id].lines.forEach((l) => bandYur(db.p[l.k], br, l.q)); }
    Object.keys(db.list).forEach((k) => { if (db.list[k].st !== 'kut' && db.list[k].at < vaqt() - 7 * KUN) delete db.list[k]; });
    OZ[id] = 1; B().save(db, 'royxat');
    return ha({ id, br, n: L.length, kam: yet, sum: jami(L.map((x) => ({ k: x.p.id, q: x.q, pr: x.pr })), o) });
  }
  // roʻyxat summasi narx qoidasi bilan (kutayotgan roʻyxatlar ham shu bilan hisoblanadi)
  const jami = (lines, o) => QN().jami(B().load(), lines, o || {});
  // shu joy kassasida kutayotgan roʻyxatlar
  function kutgan(X, br) {
    const db = B().load(), j = br || joy(X, db);
    return Object.keys(db.list || {}).map((k) => db.list[k]).filter((r) => r.st === 'kut' && r.br === j).sort((a, b) => a.at - b.at);
  }
  /* kassir ochadi (qaytar=0) yoki yuborgan odam qaytarib oladi (qaytar=1) */
  function roy(X, id, qaytar) {
    const db = B().load(), r = db.list && db.list[id];
    if (!r) return rad('Roʻyxat topilmadi');
    if (r.st !== 'kut') return rad(r.st === 'olindi' ? 'Bu roʻyxatni kassa ochib boʻlgan' : 'Bu roʻyxat qaytarib olingan');
    if (!qaytar) { const R = mumkin(X, 'sotuv', r.br); if (!R.ok) return R; }
    r.st = qaytar ? 'qaytdi' : 'olindi'; r.by2 = X ? X.meId(db) : ''; r.at2 = vaqt();
    if (r.band) r.lines.forEach((l) => { if (db.p[l.k]) bandYur(db.p[l.k], r.br, -l.q); });
    B().save(db, 'royxat');
    return ha({ r });
  }

  /* chek raqami boʻyicha sotilgan qatorlar (qaytarilgani ayirilgan) */
  function chek(no, X, br) {
    const db = B().load(), n = +String(no).replace(/\D/g, ''), m = {}, T = [];
    let bk = null;
    if (!n) return null;
    db.ev.forEach((e) => {
      if (+e.chek !== n || e.demo || (e.t !== 'sale' && e.t !== 'ret') || (br && e.b !== br) || !db.p[e.p]) return;
      const k = e.p + '|' + e.b + '|' + e.price, x = m[k] || (m[k] = { k: e.p, br: e.b, nom: db.p[e.p].name, u: db.p[e.p].unit, pr: +e.price || 0, sot: 0, qayt: 0, nas: 0, nasQ: 0, e });
      if (e.t === 'ret' && e.bk && !bk) bk = { at: e.at, by: e.by || '', sid: e.sid || '', why: e.why || '', okBy: e.okBy || '' };
      if (e.t === 'sale') { if (x.e.t !== 'sale') x.e = e; x.sot = r3(x.sot + e.q); x.nas += +e.nas || 0; if (e.nas !== undefined) x.nasBor = 1; } else { x.qayt = r3(x.qayt + e.q); x.nasQ += +e.nas || 0; }
    });
    Object.keys(m).forEach((k) => { if (m[k].sot) T.push(Object.assign(m[k], { q: Math.max(0, r3(m[k].sot - m[k].qayt)) })); });
    if (!T.length) return null;
    const e = T[0].e;
    return { no: n, at: e.at, cust: e.cust || '', pay: e.pay || 'naqd', by: e.by, sid: e.sid, rs: e.rs || '', sh: e.sh || '', bk, L: T, sum: T.reduce((a, x) => a + x.q * x.pr, 0) };
  }
  // chek hech qachon oʻchirilmaydi: sotuv qilingan smena ochiq turganda bekor qilinadi (yozuvi qoladi), keyin faqat qaytarish
  const chekEv = (db, n) => (n ? db.ev.filter((e) => +e.chek === n && !e.demo && (e.t === 'sale' || e.t === 'ret')) : []);
  function bekorMi(no, X) {
    const db = B().load(), n = +String(no).replace(/\D/g, ''), E = chekEv(db, n), s = E.find((e) => e.t === 'sale'), C = chek(no, X);
    const yoq = (txt) => ({ ok: false, txt, ruxsat: 0, C });
    if (!s) return yoq('Chek №' + (n || no) + ' topilmadi');
    if (E.some((e) => e.t === 'ret' && e.bk)) return yoq('Bu chek bekor qilingan');
    if (E.some((e) => e.t === 'ret')) return yoq('Bu chekdan tovar qaytarilgan, endi faqat qaytarish mumkin');
    const sm = s.sh && (db.shift || {})[s.sh];          // smena yozuvi shu qurilmada yoʻq boʻlsa — faqat oʻsha kuni
    if (sm ? sm.to : Y().kunK(s.at) !== Y().kunK(vaqt())) return yoq(s.sh ? 'Smena yopilgan, endi faqat qaytarish mumkin' : 'Kun tugagan, endi faqat qaytarish mumkin');          // smenasiz sotilgan chek — shu kun tugaguncha
    if (eskiServer(db)) return Object.assign(yoq(YANGILA + ', hozircha tovarni qaytarib oling'), { joy: 1 });
    const R = mumkin(X, 'bekor', s.b);
    if (!R.ok && !pinli(R)) return Object.assign(yoq(R.err), { joy: 1 });          // huquqi bor, lekin smenasi ochiq emas
    return { ok: true, txt: '', ruxsat: R.ok ? 0 : 1, C };
  }
  /* o: {no, why, okBy?, kim?} — har bir sotuv qatoriga teskari 'ret' yozuvi (bk: 1): eski qurilmalarga oddiy qaytarish boʻlib koʻrinadi, qoldiq va jami ularda ham toʻgʻri */
  function bekor(X, o) {
    const db = B().load(), M = bekorMi(o.no, X);
    if (!M.ok) return rad(M.txt);
    const why = String(o.why || '').trim().slice(0, 80), S = chekEv(db, +String(o.no).replace(/\D/g, '')).filter((e) => e.t === 'sale'), br = S[0].b, no = S[0].chek, R = mumkin(X, 'bekor', br);
    if (!why) return rad('Sababini tanlang yoki yozing', { maydon: 'why' });
    if (!R.ok && !o.okBy) return Object.assign({}, R, { bekor: 1 });
    const st = iz(X, db, 'bekor', o.kim); let jami = 0, qarzdan = 0;
    S.forEach((s, i) => {
      const e = Object.assign({ t: 'ret', p: s.p, b: s.b, q: s.q, price: s.price, cust: s.cust || '', chek: no, pay: s.pay || 'naqd' }, s.nas !== undefined ? { nas: s.nas } : {}, st, o.okBy ? { okBy: o.okBy } : {},
        { bk: 1, why, at0: s.at, ks: s.sid || '', sh0: s.sh || '' }, s.rs ? { rs: s.rs, rr: s.rr || '' } : {});
      jami += e.q * e.price; qarzdan += Y().nasiyasi(e.pay, Math.round(e.q * e.price), e.nas);
      if (db.p[e.p]) yur(db.p[e.p], e.b, e.q);
      B().ev(db, e); hisobga(db, e, !i);
    });
    const sum = Math.round(jami), ruxsat = o.okBy && (db.staff || {})[o.okBy];
    jurnal(X, db, 'bekor', st, '№' + no + ' chekni bekor qildi: ' + pul(sum) + ' soʻm. Sababi: ' + why + (ruxsat ? '. ' + ruxsat.name + ' ruxsati bilan' : ''));
    B().save(db, 'bekor');
    return ha({ no, sum, n: S.length, br, qarzdan });
  }
  /* o: {no, son: {kod|joy|narx: miqdor}? (yoʻq boʻlsa — hammasi), kim?, okBy?} */
  function qaytar(X, o) {
    const db = B().load(), C = chek(o.no, X);
    if (!C) return rad('Chek №' + o.no + ' topilmadi');
    const L = C.L.map((x) => { const k = x.k + '|' + x.br + '|' + x.pr; return Object.assign({}, x, { n: o.son ? Math.min(x.q, r3(o.son[k])) : x.q }); }).filter((x) => x.n > 0);
    if (!L.length) return rad('Chek №' + C.no + ': qaytariladigan tovar qolmagan');
    const sum = L.reduce((a, x) => a + x.n * x.pr, 0), br = L[0].br, R = mumkin(X, 'qaytarish', br, sum);
    if (!R.ok && eskiServer(db)) return rad(R.err + '. ' + YANGILA + ' yoki qaytarishni huquqi bor odam qilsin');
    if (!R.ok && !o.okBy) return R;
    const st = iz(X, db, 'qaytarish', o.kim);
    L.forEach((x) => { if (x.nasBor) x.nasR = x.n >= x.q ? Math.max(0, x.nas - x.nasQ) : Math.min(Math.max(0, x.nas - x.nasQ), Math.round(x.nas * x.n / x.sot)); });          // «aralash» chek: qaytgan tovarning qarzga yozilgan qismi
    const c0 = (db.cu || {})[C.cust], qarzdan = c0 ? Math.min(Math.max(0, +c0.qarz || 0), L.reduce((a, x) => a + Y().nasiyasi(C.pay, Math.round(x.n * x.pr), x.nasR), 0)) : 0;          // nasiyaga olingan tovar qaytsa, avval qarzi kamayadi, qolgani qoʻliga beriladi
    L.forEach((x) => { const e = Object.assign({ t: 'ret', p: x.k, b: x.br, q: x.n, price: x.pr, cust: C.cust, chek: C.no, pay: C.pay }, x.nasBor ? { nas: x.nasR } : {}, st, o.okBy ? { okBy: o.okBy } : {}); yur(db.p[x.k], x.br, x.n); B().ev(db, e); hisobga(db, e); });
    const ruxsat = o.okBy && (db.staff || {})[o.okBy];
    jurnal(X, db, 'qaytarish', st, '№' + C.no + ' chekdan ' + L.length + ' ta mahsulotni qaytarib oldi: ' + pul(sum) + ' soʻm' + (ruxsat ? '. ' + ruxsat.name + ' ruxsati bilan' : ''));
    B().save(db, 'qaytarish');
    return ha({ no: C.no, sum, qarzdan, n: L.length, br });
  }

  /* tovar keldi. o: {lines, br?, sup?, buy?, kim?} */
  function kirim(X, o) {
    const db = B().load(), br = o.br || joy(X, db), L = qator(db, o.lines);
    if (!L.length) return rad('Qabul qilinadigan tovar yoʻq');
    const R = mumkin(X, 'qabul', br);
    if (!R.ok) return R;
    kirimYoz(X, db, br, L, iz(X, db, 'qabul', o.kim), o);
    B().save(db, 'kirim');
    return ha({ n: L.length, br, L: L.map((x) => ({ k: x.p.id, nom: x.p.name, u: x.p.unit, q: x.q, bor: bor(x.p, br) })) });
  }
  function kirimYoz(X, db, br, L, st, o) {
    L.forEach((x) => {
      const q = yur(x.p, br, x.q, 1);
      B().ev(db, Object.assign({ t: 'in', p: x.p.id, b: br, q: x.q, sup: o.sup || x.p.sup || '' }, o.buy ? { buy: o.buy } : {}, st));
      B().hist(x.p, st.by, 'Kirim · ' + brNom(db, br) + ': +' + son(x.q) + ' ' + x.p.unit + ', qoldiq ' + son(q));
    });
  }
  // tasdiqlangan buyurtmadan shu taʼminotchining qatorlari
  function buyQator(id, sup) { const db = B().load(), b = db.buy && db.buy[id]; return b ? b.lines.filter((l) => db.p[l.k] && (!sup || (db.p[l.k].sup || '') === sup)).map((l) => ({ k: l.k, q: l.q, p: db.p[l.k] })) : []; }
  /* buyurtma keldi. keldi: {kod: haqiqiy miqdor}; yozilmasa — buyurtmadagidek */
  function keldi(X, id, sup, son_, kim) {
    const db = B().load(), b = db.buy && db.buy[id];
    if (!b) return rad('Buyurtma topilmadi');
    if (b.st === 'kut') return rad('Bu buyurtma hali tasdiqlanmagan');
    if (b.st !== 'ok' || (b.got || {})[sup || '-']) return rad('Bu yuk allaqachon qabul qilingan');
    const R = mumkin(X, 'qabul', b.br);
    if (!R.ok) return R;
    const Q = buyQator(id, sup), L = Q.map((l) => ({ p: l.p, q: son_ && son_[l.k] !== undefined ? r3(son_[l.k]) : l.q })).filter((x) => x.q > 0), st = iz(X, db, 'qabul', kim);
    kirimYoz(X, db, b.br, L, st, { sup, buy: id });
    b.got = Object.assign({}, b.got, { [sup || '-']: vaqt() });
    const sups = {}; b.lines.forEach((l) => { if (db.p[l.k]) sups[db.p[l.k].sup || '-'] = 1; });
    if (Object.keys(sups).every((k) => b.got[k])) b.st = 'keldi';
    const F = Q.filter((l) => son_ && son_[l.k] !== undefined && r3(son_[l.k]) !== l.q);
    jurnal(X, db, 'qabul', st, 'buyurtmani qabul qildi: ' + L.length + ' ta mahsulot' + (F.length ? '. Farq: ' + F.map((l) => l.p.name + ': ' + son(l.q) + ' oʻrniga ' + son(son_[l.k])).join(', ') : ''));
    B().save(db, 'kirim');
    return ha({ n: L.length, farq: F.length, br: b.br });
  }

  /* singan, yaroqsiz tovar. o: {lines, br?, why?, kim?} */
  function chiqim(X, o) {
    const db = B().load(), br = o.br || joy(X, db), L = qator(db, o.lines);
    if (!L.length) return rad('Hisobdan chiqariladigan tovar yoʻq');
    const R = mumkin(X, 'hisobdan', br);
    if (!R.ok) return R;
    const st = iz(X, db, 'hisobdan', o.kim);
    L.forEach((x) => {
      const q = yur(x.p, br, -x.q);
      B().ev(db, Object.assign({ t: 'out', p: x.p.id, b: br, q: x.q, why: o.why || 'yaroqsiz' }, st));
      B().hist(x.p, st.by, 'Hisobdan chiqarildi · ' + brNom(db, br) + ': -' + son(x.q) + ' ' + x.p.unit + ', qoldiq ' + son(q));
    });
    jurnal(X, db, 'hisobdan', st, L.length + ' ta mahsulotni hisobdan chiqardi: ' + L.slice(0, 5).map((x) => x.p.name + ': ' + son(x.q) + ' ' + x.p.unit).join(', '));
    B().save(db, 'chiqim');
    return ha({ n: L.length, br, L: L.map((x) => ({ k: x.p.id, nom: x.p.name, u: x.p.unit, q: x.q, bor: bor(x.p, br) })) });
  }

  /* sanoq. o.son: {kod: sanalgan miqdor}; farqi borlari tuzatiladi va egasining jurnaliga yoziladi */
  function sanoq(X, o) {
    const db = B().load(), br = o.br || joy(X, db), K = Object.keys(o.son || {}).filter((k) => db.p[k]);
    if (!K.length) return rad('Avval tovarlarni sanang');
    const R = mumkin(X, 'sanoq', br);
    if (!R.ok) return R;
    const st = iz(X, db, 'sanoq', o.kim), F = [], t = vaqt();
    K.forEach((k) => {
      const p = db.p[k], a = bor(p, br), b = Math.max(0, r3(o.son[k]));
      p.s[br] = Object.assign({}, B().bs(p, br), { q: b, sn: t, bh: 1 });       // sn — oxirgi sanoq vaqti, bh — qoldiq hisobi boshlangan
      if (a === b) return;
      B().hist(p, st.by, 'Inventarizatsiya · ' + brNom(db, br) + ': ' + son(a) + ' → ' + son(b) + ' ' + p.unit);
      F.push({ k, nom: p.name, u: p.unit, a, b });
    });
    jurnal(X, db, 'sanoq', st, brNom(db, br) + ': ' + K.length + ' ta mahsulotni sanadi' + (F.length ? ', ' + F.length + ' tasida farq. ' + F.slice(0, 6).map((x) => x.nom + ': ' + son(x.a) + ' edi, ' + son(x.b) + ' chiqdi').join('; ') + (F.length > 6 ? ' va yana ' + (F.length - 6) + ' ta' : '') : ', farq yoʻq'));
    B().save(db, 'sanoq');
    return ha({ n: K.length, farq: F, br });
  }

  /* yetishmayotgan tovarlar roʻyxati: bir kun ichida shu odam yozgani bitta buyurtmaga yigʻiladi. o: {lines, br?, kim?, yakun?}
     yakun — roʻyxat tayyor: tasdiqlash huquqi va chegarasi yetsa, darrov tasdiqlangan boʻladi, yetmasa tasdiq kutadi */
  function buyurtma(X, o) {
    const db = B().load(), br = o.br || joy(X, db), L = qator(db, o.lines);
    if (!L.length) return rad('Roʻyxat boʻsh');
    const R = mumkin(X, 'buyurtma', br);
    if (!R.ok) return R;
    if (!db.buy) db.buy = {};
    const men = X ? X.meId(db) : '', st = iz(X, db, 'buyurtma', o.kim), K = Object.keys(db.buy).map((k) => db.buy[k]);
    let b = K.find((x) => x.st === 'kut' && x.br === br && (x.sid || '') === men && x.at > vaqt() - KUN), yangi = !b;
    if (yangi) { const id = kalit('b'); b = db.buy[id] = Object.assign({ id, br, lines: [], sum: 0, at: vaqt(), st: 'kut' }, st); }
    b.lines = b.lines.slice();
    L.forEach((x) => { const i = b.lines.findIndex((l) => l.k === x.p.id); if (i < 0) b.lines.push({ k: x.p.id, q: x.q }); else b.lines[i] = { k: x.p.id, q: x.q }; });
    b.sum = b.lines.reduce((a, l) => { const p = db.p[l.k] || {}; return a + l.q * (p.cost || Math.round((p.price || 0) * 0.82)); }, 0);
    if (o.yakun && mumkin(X, 'buyurtmaok', br, b.sum).ok) { b.st = 'ok'; b.by2 = men; b.at2 = vaqt(); }
    if (yangi || b.st === 'ok') jurnal(X, db, 'buyurtma', st, b.st === 'ok' ? 'buyurtma tuzdi: ' + b.lines.length + ' ta mahsulot' : 'yetishmayotgan tovarlar roʻyxatini ochdi, tasdiq kutmoqda');
    K.forEach((x) => { if (x.st !== 'kut' && x.st !== 'ok' && x.at < vaqt() - 30 * KUN) delete db.buy[x.id]; });
    B().save(db, 'buyurtma');
    return ha({ id: b.id, st: b.st, n: b.lines.length });
  }

  /* buyurtmani tasdiqlash (javob: 1), rad etish (0) yoki yuk kelmagan boʻlsa qarorni qaytarib olish (-1) */
  function tasdiq(X, id, javob, sabab, kim) {
    const db = B().load(), b = db.buy && db.buy[id];
    if (!b) return rad('Buyurtma topilmadi');
    if (javob >= 0 ? b.st !== 'kut' : (b.st !== 'ok' && b.st !== 'yoq') || Object.keys(b.got || {}).length) return rad('Bu buyurtma holati oʻzgarib boʻlgan');
    const R = mumkin(X, 'buyurtmaok', b.br, b.sum || 0);
    if (!R.ok) return R;
    const st = iz(X, db, 'buyurtmaok', kim);
    b.st = javob > 0 ? 'ok' : javob < 0 ? 'kut' : 'yoq'; b.by2 = X ? X.meId(db) : ''; b.at2 = vaqt();
    if (!javob && sabab) b.sabab = String(sabab).slice(0, 80); else delete b.sabab;
    jurnal(X, db, 'buyurtma', st, (b.by ? b.by + ' yozgan ' : '') + b.lines.length + ' ta mahsulotlik buyurtmani ' + (javob > 0 ? 'tasdiqladi' : javob < 0 ? 'qayta koʻrishga qaytardi' : 'rad etdi' + (sabab ? ': ' + sabab : '')));
    B().save(db, 'buyurtma');
    return ha({ id, st: b.st });
  }

  // ---------------------------------------------------------------- filiallar orasida koʻchirish: soʻraladi → joʻnatiladi (qoldiq kamayadi, «yoʻlda» koʻpayadi) → qabul qilinadi
  function yol(p, br, d) { const s = B().bs(p, br); p.s[br] = Object.assign({}, s, { way: Math.max(0, r3((+s.way || 0) + d)) }); }
  const ktop = (db, id) => db.kochir && db.kochir[id];
  function kochir(X, o) {
    const db = B().load(), br = o.br || joy(X, db), L = qator(db, o.lines);
    if (!L.length) return rad('Roʻyxat boʻsh');
    if (!o.dan || o.dan === br || !db.br.some((b) => b.id === o.dan) || !db.br.some((b) => b.id === br)) return rad('Qaysi filialdan olinishini tanlang');
    const R = mumkin(X, 'kochirish', br), R2 = R.ok ? R : mumkin(X, 'berish', o.dan);
    if (!R2.ok) return R;
    if (!db.kochir) db.kochir = {};
    const id = kalit('k'), st = iz(X, db, R.ok ? 'kochirish' : 'berish', o.kim);
    db.kochir[id] = Object.assign({ id, dan: o.dan, br, lines: L.map((x) => ({ k: x.p.id, q: x.q })), at: vaqt(), st: 'kut' }, st);
    Object.keys(db.kochir).forEach((k) => { const x = db.kochir[k]; if (x.st !== 'kut' && x.st !== 'yolda' && x.at < vaqt() - 30 * KUN) delete db.kochir[k]; });
    if (o.yubor && mumkin(X, 'berish', o.dan).ok) { jonatYoz(X, db, db.kochir[id], null, iz(X, db, 'berish', o.kim)); B().save(db, 'transfer'); return ha({ id, st: 'yolda', n: L.length }); }
    jurnal(X, db, 'kochirish', st, brNom(db, o.dan) + 'dan ' + brNom(db, br) + 'ga ' + L.length + ' ta mahsulot soʻradi');
    B().save(db, 'royxat');
    return ha({ id, st: 'kut', n: L.length });
  }
  function jonatYoz(X, db, x, son_, st) {
    x.lines = x.lines.map((l) => ({ k: l.k, q: son_ && son_[l.k] !== undefined ? Math.max(0, r3(son_[l.k])) : l.q })).filter((l) => l.q > 0 && db.p[l.k]);
    x.lines.forEach((l) => {
      const p = db.p[l.k], q = yur(p, x.dan, -l.q); yol(p, x.br, l.q);
      B().ev(db, Object.assign({ t: 'tr', p: l.k, b: x.dan, to: x.br, q: l.q, kid: x.id }, st));
      B().hist(p, st.by, 'Joʻnatildi · ' + brNom(db, x.dan) + 'dan ' + brNom(db, x.br) + 'ga: ' + son(l.q) + ' ' + p.unit + ', qoldiq ' + son(q));
    });
    x.st = 'yolda'; x.by2 = st.sid || st.by || ''; x.at2 = vaqt();
    jurnal(X, db, 'kochirish', st, brNom(db, x.dan) + 'dan ' + brNom(db, x.br) + 'ga ' + x.lines.length + ' ta mahsulot joʻnatdi');
  }
  function jonat(X, id, son_, kim) {
    const db = B().load(), x = ktop(db, id);
    if (!x || x.st !== 'kut') return rad('Bu soʻrov allaqachon yopilgan');
    const R = mumkin(X, 'berish', x.dan);
    if (!R.ok) return R;
    if (!x.lines.some((l) => db.p[l.k] && (son_ && son_[l.k] !== undefined ? r3(son_[l.k]) : l.q) > 0)) return rad('Joʻnatiladigan tovar yoʻq');
    jonatYoz(X, db, x, son_, iz(X, db, 'berish', kim));
    B().save(db, 'transfer');
    return ha({ id, st: 'yolda', n: x.lines.length });
  }
  function qabulk(X, id, son_, kim) {
    const db = B().load(), x = ktop(db, id);
    if (!x || x.st !== 'yolda') return rad(x && x.st === 'kut' ? 'Tovar hali joʻnatilmagan' : 'Bu yuk allaqachon qabul qilingan');
    const R = mumkin(X, 'qabul', x.br);
    if (!R.ok) return R;
    const st = iz(X, db, 'qabul', kim), F = [];
    x.got = {};
    x.lines.forEach((l) => {
      const p = db.p[l.k]; if (!p) return;
      const n = son_ && son_[l.k] !== undefined ? Math.max(0, r3(son_[l.k])) : l.q;
      yol(p, x.br, -l.q); x.got[l.k] = n;
      if (n) { const q = yur(p, x.br, n, 1); B().ev(db, Object.assign({ t: 'in', p: l.k, b: x.br, q: n, kid: x.id }, st)); B().hist(p, st.by, 'Koʻchirish keldi · ' + brNom(db, x.br) + ': +' + son(n) + ' ' + p.unit + ', qoldiq ' + son(q)); }
      if (n !== l.q) F.push(p.name + ': ' + son(l.q) + ' oʻrniga ' + son(n));
    });
    x.st = 'keldi'; x.by3 = st.sid || st.by || ''; x.at3 = vaqt();
    jurnal(X, db, 'kochirish', st, brNom(db, x.dan) + 'dan kelgan ' + x.lines.length + ' ta mahsulotni qabul qildi' + (F.length ? '. Farq: ' + F.join(', ') : ''));
    B().save(db, 'transfer');
    return ha({ id, st: 'keldi', n: x.lines.length, farq: F.length });
  }
  // soʻrov hali joʻnatilmagan boʻlsa: joʻnatuvchi rad etadi yoki soʻragan odam qaytarib oladi
  function kochirrad(X, id) {
    const db = B().load(), x = ktop(db, id), men = X ? X.meId(db) : '';
    if (!x || x.st !== 'kut') return rad('Bu soʻrov allaqachon yopilgan');
    const oz = (x.sid || '') === men;
    if (!oz) { const R = mumkin(X, 'berish', x.dan); if (!R.ok) return R; }
    x.st = oz ? 'qaytdi' : 'yoq'; x.by2 = men; x.at2 = vaqt();
    B().save(db, 'royxat');
    return ha({ id, st: x.st });
  }
  function kochirlar(X, br) {
    const db = B().load(), j = br || joy(X, db), L = Object.keys(db.kochir || {}).map((k) => db.kochir[k]).sort((a, b) => b.at - a.at);
    return { kel: L.filter((x) => x.br === j), ket: L.filter((x) => x.dan === j) };
  }

  // oʻzi yozgan, hali hech kim tasdiqlamagan buyurtmani qaytarib olish
  function buyQaytar(X, id) {
    const db = B().load(), b = db.buy && db.buy[id], men = X ? X.meId(db) : '';
    if (!b || b.st !== 'kut') return rad('Bu buyurtma holati oʻzgarib boʻlgan');
    if ((b.sid || '') !== men) return rad('Buyurtmani faqat yozgan odam qaytarib oladi');
    b.st = 'qaytdi'; b.by2 = men; b.at2 = vaqt();
    B().save(db, 'buyurtma');
    return ha({ id, st: b.st });
  }

  // ---------------------------------------------------------------- mijozlar: doʻkon ulangan boʻlsa haqiqiy roʻyxat (db.cu), qarzi sotuv va toʻlovlardan oʻzi chiqadi
  const ulangan = () => { const b = B(); return !!(b && b.haq && b.haq()); };          // haqiqiy roʻyxatlar: doʻkon ulangan yoki pilot ilovasi (QO_HAQ)
  // sotuv, qaytarish va toʻlov shu qurilmada darrov koʻrinishi uchun; aniq hisobni server yuritadi
  function hisobga(db, e, yangi) { const c = e.cust && db.cu && db.cu[e.cust]; if (c) Y().cuQosh(c, e, yangi); if (Y()) Y().xarYoz(db, e); }
  const telF = (t) => { let d = String(t || '').replace(/\D/g, ''); if (d.length === 9) d = '998' + d; return d.length === 12 && d.indexOf('998') === 0 ? '+998 ' + d.slice(3, 5) + ' ' + d.slice(5, 8) + ' ' + d.slice(8, 10) + ' ' + d.slice(10) : String(t || '').trim().slice(0, 24); };
  /* Mijoz statusi (toʻlov intizomi): nomi, belgisi, darajasi (yuz ifodasi) va rangi HAMMA joyda shu jadvaldan yoki shu bilan bir xil.
     Sahifalardagi STS, FLST va MJS jadvallari ham aynan shu qiymatlarda (test/toplam/holat.js tekshiradi). Statusning oʻzini yadro.js cuHol() hisoblaydi.
     Koʻrinishi — kanvasdagi «Mijoz statuslari» panelidagidek: rangli yorliqda belgi va nom, yonida yuz (dastur egasi, 28-dekabr 2026: «status iconi» hamma joyda shunday boʻlsin).
     [nomi, daraja 0–5, yozuv rangi, fon, halqa, tungi: yozuv, fon, halqa, belgi (24 px li chizma yoʻli)] */
  const HOLAT = {
    naqd: ['Doimo naqd', 5, '#0B6644', '#E8F7EF', '#1F9D69', '#22E0A1', 'rgba(34, 224, 161, 0.16)', '#22E0A1', 'M19 14V6c0-1.1-.9-2-2-2H3c-1.1 0-2 .9-2 2v8c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zm-9-1c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3zm13-6v11c0 1.1-.9 2-2 2H4v-2h17V7h2z'],
    vaqtida: ['Oʻz vaqtida toʻlaydi', 4, '#8A1F62', '#FDEEF6', '#CC4C97', '#FF5DB1', 'rgba(255, 93, 177, 0.16)', '#FF5DB1', 'M19 3h-1V1h-2v2H8V1H6v2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2zm-8.5 15.5L6.5 14.5l1.4-1.4 2.6 2.6 5.6-5.6 1.4 1.4z'],
    kech: ['Kechiktirib toʻlaydi', 2, '#8A4B00', '#FFF3E0', '#E08A00', '#FFC11F', 'rgba(255, 193, 31, 0.16)', '#FFC11F', 'M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm4.2 14.2L11 13V7h1.5v5.2l4.5 2.7-.8 1.3z'],
    qarz: ['Muddati oʻtgan qarz', 1, '#A8261F', '#FDECEA', '#D93A33', '#FF6464', 'rgba(255, 100, 100, 0.16)', '#FF6464', 'M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z'],
    yangi: ['Yangi mijoz', 0, '#4A5463', '#F4F5F7', '#9AA5B9', '#C5CCD5', '#2E343C', '#7D8793', 'M15 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm-9-2V7H4v3H1v2h3v3h2v-3h3v-2H6zm9 4c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z']
  };
  // yuzning ogʻzi: 5 — kulib turgan, 2 — toʻgʻri chiziq, 1 — xafa, 0 — hali baholanmagan (halqasi punktir)
  const OGIZ = { 5: 'M7 13.6 Q12 19.6 17 13.6', 4: 'M8 14.6 Q12 17.8 16 14.6', 3: 'M8.2 15.2 Q12 16.8 15.8 15.2', 2: 'M8.4 15.6 H15.6', 1: 'M8 17.2 Q12 13.4 16 17.2', 0: 'M10 15.6 H14' };
  const holat = (st) => { const k = HOLAT[st] ? st : 'yangi', h = HOLAT[k]; return { k, nom: h[0], lvl: h[1], fg: h[2], bg: h[3], dot: h[4], tfg: h[5], tbg: h[6], tdot: h[7], ic: h[8], ogiz: OGIZ[h[1]], uzuq: h[1] ? 'none' : '2.2 2', izoh: h[1] ? 'Toʻlov intizomi: ' + h[1] + ' / 5' : 'Toʻlov intizomi: hali baholanmagan' }; };
  const koz = (c, t) => ({ id: c.id, name: c.name || 'Nomsiz mijoz', typ: c.typ || 'Xaridor', tel: c.tel || '', phone: c.tel || '', st: Y().cuHol(c, t), debt: Math.max(0, +c.qarz || 0), av: Math.max(0, -(+c.qarz || 0)), limit: +c.limit || 0, nx: +c.nx || 0, tl: +c.tl || 0, ol: +c.ol || 0, eng: c.ns && c.ns[0] ? c.ns[0][0] : 0, nd: c.nd || '', chg: QN() && QN().shaxsiy ? QN().shaxsiy({ cu: { x: c } }, 'x') : 0 });
  function mijozlar(q) {
    if (!ulangan()) return B().CU.slice();
    const db = B().load(), t = vaqt(), N = B().norm, S = N(q || '').split(' ').filter(Boolean), D = String(q || '').replace(/\D/g, ''), T = W.QOTil, bor = (c, w) => N([c.name, c.typ].join(' ')).indexOf(w) >= 0 || !!(T && T.odam && (T.odam(N(c.name), w) || T.mos(w, c.typ || '')));          // «Бекзод» → Bekzod
    return Object.keys(db.cu || {}).map((k) => db.cu[k]).filter((c) => c && !c.del && (!S.length || S.every((w) => bor(c, w)) || (D.length > 2 && String(c.tel || '').replace(/\D/g, '').indexOf(D) >= 0)))
      .sort((a, b) => (+b.ol || +b.at || 0) - (+a.ol || +a.at || 0)).map((c) => koz(c, t));
  }
  const cuBor = (id) => { const c = (B().load().cu || {})[id]; return c ? koz(c, vaqt()) : B().CU.find((x) => x.id === id) || null; };
  /* o: {id?, name, tel, typ, limit?, nd?, chg?}; id yoʻq — yangi mijoz. Shu telefon bilan mijoz bor boʻlsa, oʻsha qaytadi (bor: 1).
     chg — mijozning shaxsiy chegirma foizi (qoʻlda yoziladi: «7», «2,5»; boʻsh yoki 0 — yoʻq) */
  function mijoz(X, o) {
    const db = B().load(), R = mumkin(X, 'mijoz', ''), nom = String(o.name || '').trim().slice(0, 80), tel = telF(o.tel), c0 = o.id ? (db.cu || {})[o.id] : null;
    if (!R.ok) return R;
    if (o.id && !c0) return rad('Mijoz topilmadi');
    if (!nom) return rad('Mijozning ismini yozing', { maydon: 'name' });
    if (o.tel && tel.replace(/\D/g, '').length < 9) return rad('Telefon raqamini toʻliq yozing', { maydon: 'tel' });
    if (!db.cu) db.cu = {};
    const bor_ = tel ? Object.keys(db.cu).map((k) => db.cu[k]).find((c) => c && !c.del && c.id !== o.id && c.tel === tel) : null;
    if (bor_) return o.id ? rad('Bu raqam «' + bor_.name + '» mijoziga yozilgan', { maydon: 'tel' }) : ha({ id: bor_.id, bor: 1, name: bor_.name });
    const id = o.id || kalit('c'), F = { name: nom, tel, typ: String(o.typ || '').trim().slice(0, 40) };
    if (o.limit !== undefined && (Math.round(+o.limit) || 0) !== ((c0 && +c0.limit) || 0)) { const L = mumkin(X, 'limit', ''); if (!L.ok) return L; F.limit = Math.max(0, Math.round(+o.limit) || 0); }
    // mijoz turi narxni oʻzgartiradi: huquqsiz odamda eskisi qoladi, qolgani saqlanadi
    if (o.nd !== undefined) { const nd = QN().turi(db, '', o.nd || ''); if (nd !== ((c0 && c0.nd) || '') && (mumkin(X, 'narx', '').ok || mumkin(X, 'limit', '').ok)) F.nd = nd; }
    // shaxsiy chegirma ham narxni oʻzgartiradi: tur bilan bir xil huquq
    if (o.chg !== undefined && (mumkin(X, 'narx', '').ok || mumkin(X, 'limit', '').ok)) {
      const n = raqamT(o.chg);
      if (!(n >= 0 && n <= 99)) return rad('Chegirma 0 dan 99 foizgacha boʻladi', { maydon: 'chg' });
      const v = Math.round(n * 100) / 100;
      if (v !== (c0 ? QN().shaxsiy({ cu: { x: c0 } }, 'x') : 0)) F.chg = v;
    }
    if (c0) Object.assign(c0, F); else db.cu[id] = Object.assign({ id, at: vaqt() }, F);
    B().save(db, 'mijoz');
    royxatlar();
    return ha({ id, name: nom, yangi: !c0 });
  }
  /* mijoz qarzini toʻladi. o: {id, sum, pay: 'naqd'|'karta', br?, kim?} */
  function tolov(X, o) {
    const db = B().load(), c = (db.cu || {})[o.id], br = o.br || joy(X, db), sum = Math.round(+o.sum || 0);
    if (!c) return rad('Mijoz topilmadi');
    if (!(sum > 0)) return rad('Toʻlov summasini yozing');
    const R = mumkin(X, 'qarz', br);
    if (!R.ok) return R;
    const e = Object.assign({ t: 'pul', cust: o.id, sum, b: br, pay: o.pay === 'karta' ? 'karta' : 'naqd' }, iz(X, db, 'qarz', o.kim));
    B().ev(db, e); hisobga(db, e);
    B().save(db, 'mijoz');
    royxatlar();
    return ha({ id: o.id, sum, qarz: Math.max(0, +c.qarz || 0), av: Math.max(0, -(+c.qarz || 0)) });
  }
  /* mijozning hamma maʼlum yozuvlari: db.xar va unga hali tushmagan hodisalar. Bitta chek bitta marta: miqdorning kattasi olinadi, qoʻshilmaydi
     (server xar bermasa yoki yozuvdan keyin boshqa qurilmadan qaytarish kelgan boʻlsa ham toʻgʻri) */
  function xarlar(id) {
    const db = B().load(), X = Y().xarTayyor(db), M = {}, kim = {}, E = db.ev.filter((e) => e.cust === id && Y().xarMi(e)).sort((a, b) => a.at - b.at);
    E.forEach((e) => { const k = Y().xarKalit((x) => M[x] || X[x], e); M[k] = Y().xarQosh(M[k], e, k); if (e.t === 'ret') kim[k] = e.by || ''; });
    Object.keys(X).forEach((k) => { if (X[k].cust === id) M[k] = M[k] ? birik(X[k], M[k]) : X[k]; });
    return Object.keys(M).map((k) => ({ r: M[k], kim: kim[k] || '' }));
  }
  function birik(a, b) {
    if (a.t) return a;
    const L = a.L.map((l) => l.slice()), sot = (x) => x.L.some((l) => l[1]), bosh = sot(a) || !sot(b) ? a : b;
    b.L.forEach((l) => {
      let x = L.find((m) => m[0] === l[0] && m[2] === l[2]);
      if (!x) L.push((x = [l[0], 0, l[2]]));
      x[1] = Math.max(x[1], l[1]);
      if (l[3]) x[3] = Math.max(x[3] || 0, l[3]);
    });
    const r = Object.assign({}, bosh, { L, sum: Math.max(a.sum, b.sum), nas: Math.max(a.nas || 0, b.nas || 0) });
    if (a.qs !== undefined || b.qs !== undefined) { r.qs = Math.max(a.qs || 0, b.qs || 0); r.qat = Math.max(a.qat || 0, b.qat || 0); }
    if (a.bk || b.bk) r.bk = a.bk || b.bk;
    return r;
  }
  /* mijozning xarid ('sale'), qaytarish va bekor qilish ('ret'), toʻlov ('pul') qatorlari, yangisi birinchi. tur: 'xarid' | 'tolov' | 'qaytgan' | '' — hammasi.
     Xarid qatorida sum — chekning toʻliq summasi, qs — shundan qaytgani; qaytarish qatorida sum — shu chekdan jami qaytgan summa */
  function tarix(id, n = 12, tur = '') {
    const db = B().load(), T = [];
    xarlar(id).forEach(({ r, kim }) => {
      if (r.t === 'pul') { T.push({ t: 'pul', at: r.at, chek: 0, no: 0, pay: r.pay, by: r.by, br: r.b, n: 1, sum: r.sum, L: [], qs: 0 }); return; }
      const no = parseInt(r.id, 10) || 0, L = r.L.map(([k, q, pr, qayt]) => { const p = db.p[k]; return { k, nom: p ? p.name : 'Oʻchirilgan mahsulot', u: p ? p.unit : '', q, pr, qayt: qayt || 0 }; });
      const x = Object.assign({ chek: no, no, pay: r.pay, br: r.b, L, qs: r.qs || 0 }, r.bk ? { bk: r.bk } : {}), S = L.filter((l) => l.q).length, Q = L.filter((l) => l.qayt).length;
      if (S) T.push(Object.assign({ t: 'sale', at: r.at, by: r.by, n: S, sum: r.sum }, x));
      if (Q) T.push(Object.assign({ t: 'ret', at: r.qat, by: r.bk ? r.bk.by : kim || (S ? '' : r.by), n: Q, sum: r.qs || 0 }, x));
    });
    const F = { xarid: 'sale', tolov: 'pul', qaytgan: 'ret' }[tur];
    return T.filter((x) => !F || x.t === F).sort((a, b) => b.at - a.at).slice(0, n || 12);
  }
  /* hamma maʼlum tarix boʻyicha, bekor qilingan cheklarsiz: n — xaridlar soni, sum — qaytgani ayirilgan summa, orta, oxir — oxirgi xarid vaqti,
     top — eng koʻp pullik 5 mahsulot, toladi — qarz toʻlovlari, qaytgan — qaytarilgan tovar summasi */
  function tarixJami(id) {
    const db = B().load(), M = {};
    let n = 0, sum = 0, oxir = 0, toladi = 0, qaytgan = 0;
    xarlar(id).forEach(({ r }) => {
      if (r.t === 'pul') { toladi += r.sum; return; }
      if (r.bk) return;
      qaytgan += r.qs || 0;
      if (!r.L.some((l) => l[1])) return;          // sotuvi maʼlum boʻlmagan eski chekdan qaytarish
      n++; sum += r.sum - (r.qs || 0); oxir = Math.max(oxir, r.at);
      r.L.forEach(([k, q, pr, qayt]) => { const x = M[k] || (M[k] = { q: 0, sum: 0 }); x.q = r3(x.q + q - (qayt || 0)); x.sum += Math.round(q * pr) - Math.round((qayt || 0) * pr); });
    });
    const top = Object.keys(M).filter((k) => M[k].q > 0).sort((a, b) => M[b].sum - M[a].sum || M[b].q - M[a].q).slice(0, 5).map((k) => ({ k, nom: db.p[k] ? db.p[k].name : 'Oʻchirilgan mahsulot', q: M[k].q, sum: M[k].sum }));
    return { n, sum, orta: n ? Math.round(sum / n) : 0, oxir, top, toladi, qaytgan };
  }

  // ---------------------------------------------------------------- taʼminotchilar: db.cfg['sup:<id>'] = {nom, kun, tel}
  function taminotchilar() {
    const db = B().load(), C = db.cfg || {}, n = {};
    B().list(db).forEach((p) => { const s = p.sup || 'QK'; n[s] = (n[s] || 0) + 1; });
    return Object.keys(B().SUP).map((id) => ({ id, nom: B().SUP[id][0], kun: B().SUP[id][1], tel: (C['sup:' + id] || {}).tel || '', n: n[id] || 0 }));
  }
  function taminotchi(X, o) {
    const db = B().load(), R0 = mumkin(X, 'taminot', ''), R = R0.ok ? R0 : mumkin(X, 'sozlama', ''), nom = String(o.nom || '').trim().slice(0, 60), kun = Math.round(+String(o.kun).replace(',', '.'));
    if (!R.ok) return R0;
    if (!nom) return rad('Taʼminotchi nomini yozing', { maydon: 'nom' });
    if (!(kun >= 0 && kun <= 90)) return rad('Necha kunda olib kelishini yozing (0 dan 90 gacha)', { maydon: 'kun' });
    if (Object.keys(B().SUP).some((k) => k !== o.id && B().norm(B().SUP[k][0]) === B().norm(nom))) return rad('Bunday nomli taʼminotchi bor', { maydon: 'nom' });
    const id = o.id || kalit('t');
    db.cfg = db.cfg || {}; db.cfg['sup:' + id] = { nom, kun, tel: telF(o.tel) };
    B().save(db, 'sozlama');
    royxatlar();
    return ha({ id, nom });
  }

  // ---------------------------------------------------------------- narx qoidalari: doʻkonniki db.cfg.narx, mahsulotniki kartochkada
  // oynadan kelgan son: «18 000», «2,5»; boʻsh — 0, notoʻgʻri — NaN
  const raqamT = (v) => { const s = String(bormi(v) ? v : '').replace(/\s/g, '').replace(',', '.').replace('−', '-'); return s === '' ? 0 : /^-?\d+(\.\d+)?$/.test(s) ? +s : NaN; };
  function narxQoida(X, o) {
    const db = B().load(), R = mumkin(X, 'sozlama', '');
    if (!R.ok) return R;
    const eski = (db.cfg || {}).narx || {}, V = Object.assign({}, eski);
    const F = [['usta', 0, 90, 'Usta chegirmasi'], ['ulg', 0, 90, 'Ulgurji chegirmasi'], ['karta', -50, 100, 'Karta foizi'], ['nasiya', -50, 100, 'Nasiya foizi']];
    for (const [k, a, b, nom] of F) {
      if (o[k] === undefined) continue;
      const v = raqamT(o[k]);
      if (!(v >= a && v <= b)) return rad(nom + ': ' + a + ' dan ' + b + ' gacha son yozing', { maydon: k });
      V[k] = v;
    }
    if (o.yax !== undefined) { const v = raqamT(o.yax); if (QN().QADAM.indexOf(v) < 0) return rad('Yaxlitlash: 0, 10, 50, 100, 500 yoki 1 000 soʻm', { maydon: 'yax' }); V.yax = v; }
    if (o.nom) { const M = Object.assign({}, V.nom); ['usta', 'ulg'].forEach((k) => { if (o.nom[k] === undefined) return; const v = String(o.nom[k] || '').trim().slice(0, 24); if (v) M[k] = v; else delete M[k]; }); V.nom = M; }
    if (JSON.stringify(V) === JSON.stringify(eski)) return ha({ n: 0 });
    db.cfg = db.cfg || {}; db.cfg.narx = V;
    const Q = QN().qoida(db);
    jurnal(X, db, 'sozlama', iz(X, db, 'sozlama', o.kim), 'narx qoidasini oʻzgartirdi: ' + Q.nom.usta + ' ' + son(Q.usta) + '%, ' + Q.nom.ulg + ' ' + son(Q.ulg) + '%, karta ' + son(Q.karta) + '%, nasiya ' + son(Q.nasiya) + '%, yaxlitlash ' + pul(Q.yax) + ' soʻm');
    B().save(db, 'sozlama');
    return ha({ n: 1 });
  }
  /* o: yozilmagan maydon oʻzgarmaydi, 0 yoki boʻsh — olib tashlanadi */
  function narxMah(X, k, o) {
    const db = B().load(), R = mumkin(X, 'narx', ''), p = db.p[k];
    if (!R.ok) return R;
    if (!p || p.del) return rad('Mahsulot topilmadi');
    const V = {}, MJ = {}; let xato = null;
    const oqi = (v, maydon, max, yax, txt) => { const n = raqamT(v); if (!(n >= 0 && n <= max)) { xato = xato || rad(txt || 'Narxni toʻgʻri yozing', { maydon }); return 0; } return yax(n); };
    ['price', 'floor', 'wp', 'usta', 'ulg', 'karta', 'nasiya'].forEach((f) => { if (o[f] !== undefined) V[f] = oqi(o[f], f, 1e12, Math.round); });
    if (o.wq !== undefined) V.wq = oqi(o.wq, 'wq', 1e9, r3, 'Miqdorni toʻgʻri yozing');
    if (o.chg !== undefined) V.chg = oqi(o.chg, 'chg', 99, (n) => Math.round(n * 100) / 100, 'Chegirma 0 dan 99 foizgacha boʻladi');
    Object.keys(o.mijoz || {}).forEach((id) => { if (id && id[0] !== '@') MJ[id] = oqi(o.mijoz[id], 'mijoz', 1e12, Math.round); });
    if (xato) return xato;
    const eski = (f) => +p[f] || 0, yangi = (f) => (V[f] === undefined ? eski(f) : V[f]), ozgar = (f) => yangi(f) !== eski(f);
    if (V.price === 0 && eski('price') > 0) return rad('Sotuv narxini yozing', { maydon: 'price' });
    if ((ozgar('price') || ozgar('floor')) && yangi('floor') > yangi('price')) return rad('Minimal narx sotuv narxidan katta boʻlmasin', { maydon: 'floor' });
    if ((ozgar('wq') || ozgar('wp')) && !!yangi('wq') !== !!yangi('wp')) return rad('Ulgurji uchun miqdor va narxni birga yozing', { maydon: yangi('wq') ? 'wp' : 'wq' });
    const L = [], cp = Object.assign({}, p.cp), sm = (v) => (v ? pul(v) : 'yoʻq'), yoz = (nom, a, b) => L.push(nom + ': ' + a + ' → ' + b);
    if (ozgar('price')) yoz('Narx', sm(eski('price')), sm(V.price));
    if (ozgar('floor')) yoz('Minimal narx', sm(eski('floor')), sm(V.floor));
    if (ozgar('wq') || ozgar('wp')) { const t = (q, v) => (q && v ? son(q) + ' ' + p.unit + 'dan ' + pul(v) : 'yoʻq'); yoz('Miqdordan narx', t(eski('wq'), eski('wp')), t(yangi('wq'), yangi('wp'))); }
    if (ozgar('chg')) yoz('Chegirma', son(eski('chg')) + '%', son(V.chg) + '%');
    const cpYoz = (key, v, nom) => { const a = +cp[key] || 0; if (v === a) return; if (v) cp[key] = v; else delete cp[key]; yoz(nom, sm(a), sm(v)); };
    ['usta', 'ulg', 'karta', 'nasiya'].forEach((f) => { if (V[f] !== undefined) cpYoz('@' + f, V[f], (f === 'usta' || f === 'ulg' ? QN().nomi(db, f) : f === 'karta' ? 'Karta' : 'Nasiya') + ' narxi'); });
    Object.keys(MJ).forEach((id) => { cpYoz(id, MJ[id], (((db.cu || {})[id] || {}).name || 'Mijoz') + ' uchun narx'); });
    if (!L.length) return ha({ k, n: 0 });
    ['price', 'floor', 'wq', 'wp'].forEach((f) => { if (ozgar(f)) p[f] = V[f]; });
    if (ozgar('chg')) { if (V.chg) p.chg = V.chg; else delete p.chg; }
    p.cp = cp;
    const st = iz(X, db, 'narx', o.kim);
    p.up = Date.now(); p.by = st.by;
    L.forEach((t) => B().hist(p, st.by, t));
    jurnal(X, db, 'narx', st, '«' + p.name + '» narxini oʻzgartirdi. ' + L.join('; '));
    B().save(db, 'narx');
    return ha({ k, n: L.length });
  }

  /* QDB.CU va QDB.SUP sahifalarda bir marta olingan havola, shuning uchun roʻyxat oʻsha obyektning oʻzida yangilanadi. Ulanmagan ilovada namuna qoladi */
  const ASL = new Map();
  function royxatlar() {
    const ul = ulangan();
    (W.qoDBs || (W.qoDB ? [W.qoDB] : [])).forEach((D) => {
      if (!ASL.has(D)) { if (!ul) return; const s = {}; Object.keys(D.SUP).forEach((k) => { s[k] = D.SUP[k]; }); ASL.set(D, { cu: D.CU.slice(), sup: s }); }
      const a = ASL.get(D), db = ul ? B().load() : null, S = Object.assign({}, a.sup);
      if (ul) Object.keys(db.cfg || {}).forEach((k) => { const v = db.cfg[k]; if (k.indexOf('sup:') === 0 && v && v.nom) S[k.slice(4)] = [v.nom, +v.kun || 0]; });
      Object.keys(D.SUP).forEach((k) => { if (!S[k]) delete D.SUP[k]; }); Object.keys(S).forEach((k) => { D.SUP[k] = S[k]; });
      const L = ul ? mijozlar() : a.cu;
      D.CU.length = 0; L.forEach((c) => D.CU.push(c));
    });
  }
  if (W.addEventListener) { W.addEventListener('qo-db', royxatlar); W.addEventListener('qo-sinx', (e) => { if (!e.detail || e.detail.t === 'holat' || e.detail.t === 'olindi') royxatlar(); }); }
  try { royxatlar(); } catch (x) { /* baza hali yoʻq */ }
  try { if (ulangan() && Y()) Y().xarTayyor(B().load()); } catch (x) { /* baza hali yoʻq */ }          // eski bazada tarix hodisalar qisqarmasidan oldin yigʻiladi

  W.QOAmal = { v: 1, ozimniki: (id) => !!OZ[id], nasiyasi: (pay, s, nas) => (Y() ? Y().nasiyasi(pay, s, nas) : 0), qarzTosiq: (id, q) => { const c = (B().load().cu || {})[id]; return c ? qarzTosiq(c, q) : ''; }, erkin: (k, br) => { const p = B().load().p[k]; return p ? erkin(p, br) : 0; }, royxatlar, mijozlar, mijoz, mijozi: cuBor, HOLAT, holat, tolov, tarix, tarixJami, telF, taminotchilar, taminotchi, buyQaytar, raqam, kochir, jonat, qabulk, kochirrad, kochirlar, joy, bor: (k, br) => { const p = B().load().p[k]; return p ? bor(p, br) : 0; }, brNom: (br) => brNom(B().load(), br), kam, sotuv, hisob, jami, narxQoida, narxMah, kassaga, kutgan, roy, chek, qaytar, bekorMi, bekor, eskiServer: () => eskiServer(), kirim, buyQator, keldi, chiqim, sanoq, buyurtma, tasdiq, mumkin, pinli, pul, son, r3 };
})(typeof window !== 'undefined' ? window : globalThis);
/*qo-amal:end*/
return {  };
};
F["d2adcb40f1"] = function () {
const { QX } = __qoU("6b10cf038b"); const { QDB } = __qoU("e479b8d4d4"); /*qo-amal:begin v1 — haqiqiy amallar bitta joyda. PC va mobil ekranlar bazaga shu yerdan yozadi; sinxron moduli (QSync) boʻlsa ham, boʻlmasa ham bir xil ishlaydi.
  Chaqirish: QOAmal.<amal>(X, o) → {ok, err, …}. ok boʻlmasa hech narsa yozilmagan, err — ekranga chiqadigan sabab (txt ham shu).
    X — xodimlar moduli (QX): kim, lavozimi, smenasi, qayerdan turib qilgani X.stamp dan, huquqi X.can dan olinadi. null boʻlsa huquq tekshirilmaydi, ism o.kim dan yoziladi.
    o.br — filial id si ('or', 'jm' …); yozilmasa X.here(). o.lines — [[kod, miqdor, narx?, {why, okD, okBy}?]…] yoki [{k, q, pr, why, okD, okBy}…]; narx yozilmasa narx qoidasidagi narx (umumiy/qo-narx.js; qoida yoʻq boʻlsa kartochkadagi).
  sotuv(X, {lines, cust, pay: 'naqd'|'karta'|'nasiya'|'aralash', tol?, okBy?, ry?, nd?, ndOk?})  → {no: chek raqami, sum, nas, n}; tol — «aralash» da hozir toʻlangan pul, qolgani qarzga yoziladi (nas)
                                 nasiya, chegirma yoki mijoz limiti toʻssa {ok: false, nasiya|chegirma|limit: 1}
                                 nd — kassada qoʻlda tanlangan mijoz turi ('', 'usta', 'ulg'); arzonlashtirsa va chegirma huquqi yetmasa {ok: false, chegirma: 1, nd: 1}, ndOk — ruxsat bergan odam
  kam(br, lines)                 → erkin qoldiqdan koʻp soʻralgan qatorlar [{k, nom, bor, kerak, u}] (sotuvni toʻsmaydi, ogohlantirish uchun)
  kassaga(X, {lines, cust, pay, nom, band?, nd?, ndOk?}) → {id}; band: 1 — tovari ham band qilinadi; kutgan(X, br) → kassada kutayotgan roʻyxatlar; roy(X, id, qaytar) → {r}: kassir ochadi (0) yoki yuborgan odam qaytarib oladi (1)
  hisob(lines, {cust, pay, tol, nd}) → chek hali yozilmagan holda uning hisobi · jami(lines, {cust, pay, nd}) → roʻyxat summasi · narxQoida(X, {usta, ulg, karta, nasiya, yax, nom?}) · narxMah(X, kod, {price, floor, wq, wp, chg, usta, ulg, karta, nasiya, mijoz: {id: narx}}) → {n}
  chek(no) → {no, at, cust, pay, by, sh, bk: {at, by, sid, why, okBy}|null, L: [{k, br, nom, u, pr, sot, qayt, q}], sum} yoki null; qaytar(X, {no, son?: {'kod|joy|narx': miqdor}}) → {sum, n}; son yozilmasa hammasi
  bekorMi(no, X) → {ok, txt, ruxsat: 1 — PIN bilan tasdiq kerak, joy: 1 — avval smena ochish kerak, C: chek}; bekor(X, {no, why, okBy?}) → {no, sum, n, br, qarzdan — pul qaytarilmaydigan (qarzga yozilgan) qismi}
  kirim(X, {lines, sup?}) · chiqim(X, {lines, why}) · sanoq(X, {son: {kod: sanalgan miqdor}}) → {n, farq: [{k, nom, a, b}]}
  buyurtma(X, {lines, yakun?}) → {id, st, n}: yakun boʻlmasa kunlik roʻyxatga yigʻiladi, boʻlsa tasdiqlangan (huquqi yetsa) yoki tasdiqqa ketgan boʻladi
  tasdiq(X, id, 1 tasdiqlash | 0 rad etish | -1 qarorni qaytarish, sabab?) → {st}
  buyQator(id, sup) → [{k, q, p}]; keldi(X, id, sup, {kod: kelgan miqdor}?) → buyurtmadagi yuk qabul qilinadi, qoldiq koʻpayadi
  kochir(X, {dan, br, lines, yubor?}) → {id, st}: «dan» filialidan «br» ga soʻrash; yubor — joʻnatuvchi joyning oʻzida yozilsa, darrov yoʻlga chiqadi
  kochirlar(X, br) → {kel: [shu joyga keladigan], ket: [shu joydan soʻralgan]}; jonat(X, id, {kod: miqdor}?) · qabulk(X, id, {kod: miqdor}?) · kochirrad(X, id)
  mijozlar(q?) → [{id, name, typ, tel, st, debt, limit, nx, tl, ol}] · mijoz(X, {id?, name, tel, typ, limit, nd}) → {id, bor?} · tolov(X, {id, sum, pay}) → {qarz}
  tarix(id, n = 12, tur?: 'xarid'|'tolov'|'qaytgan') → [{t: 'sale'|'ret'|'pul', at, chek, no, pay, by, br, n, sum, qs, bk?: {at, by, why}, L: [{k, nom, u, q, pr, qayt}]}] · tarixJami(id) → {n, sum, orta, oxir, top, toladi, qaytgan}
  taminotchilar() → [{id, nom, kun, tel, n}] · taminotchi(X, {id?, nom, kun, tel}) → {id} · buyQaytar(X, id) — oʻzi yozgan, hali tasdiqlanmagan buyurtmani qaytarib olish
    db.kochir[id] = {id, dan, br, lines: [{k, q}], st: 'kut'|'yolda'|'keldi'|'yoq'|'qaytdi', at, by, sid, role, at2, by2, at3, by3, got}*/
(function (W) {
  'use strict';
  if (W.QOAmal) return;
  const B = () => W.qoDB || (typeof QDB !== 'undefined' ? QDB : null), KUN = 864e5;
  const QN = () => W.QONarx;          // narx qoidalari: umumiy/qo-narx.js
  const bormi = (v) => v !== undefined && v !== null;
  const Y = () => W.qoYadro || (typeof QY !== 'undefined' ? QY : null);          // mijoz qarzi hisobi: umumiy/yadro.js (server ham shu bilan hisoblaydi)
  const r3 = (x) => Math.round((+x || 0) * 1000) / 1000;
  const pul = (n) => Math.round(+n || 0).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  const son = (n) => { const x = r3(n), b = Math.trunc(x), k = String(r3(Math.abs(x - b))).slice(2); return (x < 0 && b === 0 ? '-' : '') + pul(b) + (k ? ',' + k : ''); };
  const rad = (txt, o) => Object.assign({ ok: false, err: txt, txt }, o);
  const ha = (o) => Object.assign({ ok: true, err: '', txt: '' }, o);
  const vaqt = () => { const q = W.QSync; return q && q.ulangan && q.ulangan() ? q.soat() : Date.now(); };
  const kalit = (h) => h + vaqt().toString(36) + Math.random().toString(36).slice(2, 6);

  const joy = (X, db, i) => { const h = X && X.here(db); return (h && h.id) || (db.br[i || 0] || db.br[0] || {}).id || ''; };
  const iz = (X, db, k, kim) => (X ? X.stamp(db, k) : { by: kim || db.me || '' });
  const mumkin = (X, k, br, val) => { const r = X ? X.can(k, val === undefined ? { br } : { br, val }) : { ok: true, txt: '' }; return Object.assign({}, r, { err: r.ok ? '' : r.txt || 'Bu ishga huquqingiz yoʻq' }); };
  // boshqa odamning PIN kodi yordam beradimi: huquq berilmagan yoki chegara oshgan. Smena yopiq, tayinlov toʻxtagan boʻlsa — yoʻq
  const pinli = (R) => R.why === 'huquq' || R.why === 'kop';
  // qurilma yangilangan, asosiy kompyuter (server) esa hali yoʻq: u bekor qilishni, PIN bilan ruxsatni va yangi sohalarni bilmaydi, yozuvni rad etardi. Yangi server cfg/srv yozadi (sinxron.js, belgi)
  const eskiServer = (db) => { const q = W.QSync; return !!(q && q.ulangan && q.ulangan()) && !(+((db || B().load()).cfg || {}).srv >= 132); };
  const YANGILA = 'Asosiy kompyuterdagi dastur hali eski. Avval uni yangilang';
  const brNom = (db, br) => { const b = db.br.find((x) => x.id === br); return b ? b.name : br || ''; };
  const bor = (p, br) => +(B().bs(p, br).q) || 0;
  const erkin = (p, br) => { const s = B().bs(p, br); return r3((+s.q || 0) - (+s.band || 0)); };          // band qilinmagani
  const hs = (p, br) => !!(B().hisobsiz && B().hisobsiz(p, br));          // qoldigʻi hali yozilmagan: faqat kirim hisobni boshlaydi
  function bandYur(p, br, d) { const s = B().bs(p, br); if (d > 0 && hs(p, br)) return; p.s[br] = Object.assign({}, s, { band: Math.max(0, r3((+s.band || 0) + d)) }); }
  function yur(p, br, d, kir) { const s = B().bs(p, br); if (!kir && hs(p, br)) return 0; p.s[br] = Object.assign({}, s, { q: r3((+s.q || 0) + d), bh: 1 }); return p.s[br].q; }
  // [[kod, miqdor, narx?, {why, okBy}?]…] → bazada bor mahsulotlar
  const qator = (db, L) => (L || []).map((x) => (Array.isArray(x) ? { p: db.p[x[0]], q: r3(x[1]), pr: +x[2] > 0 ? +x[2] : 0, o: x[3] || {} } : { p: db.p[x.k], q: r3(x.q), pr: +x.pr > 0 ? +x.pr : 0, o: x })).filter((x) => x.p && x.q > 0);
  const jurnal = (X, db, t, kim, matn) => { if (X && X.jur) X.jur(db, { t, by: kim.sid, staff: kim.sid, txt: (kim.by || 'Xodim') + ' ' + matn }); };

  /* chek raqami: 1-qurilma eski qatorini davom ettiradi (namunada 1043 dan, haqiqiy doʻkonda 1 dan), boshqalarining oʻz qatori bor (2-qurilma: 200001, 200002 …),
     shuning uchun aloqasiz sotilganda ham ikki chek bir xil raqam olmaydi */
  function raqam(db) {
    const q = W.QSync, no = q && q.ulangan && q.ulangan() ? q.no() : 0; db = db || B().load();
    const top = (b, e) => { let m = b; const k = +db.seq.chek || 0; if (k > m && k < e) m = k; db.ev.forEach((x) => { const c = +x.chek; if (x.t === 'sale' && c > m && c < e) m = c; }); return m + 1 < e ? m + 1 : 0; };
    return (no > 1 ? top(no * 1e5, (no + 1) * 1e5) : top(B().HAQ ? 0 : 1042, 2e5)) || top((no + 1) * 1e8, (no + 2) * 1e8);
  }

  /* qoldiqdan koʻp soʻralgan qatorlar: sotuvni toʻsmaydi, xodim koʻrib tasdiqlaydi (tovar qoʻlida turgan boʻlishi mumkin) */
  function kam(br, L) {
    const db = B().load(), m = {};
    qator(db, L).forEach((x) => { m[x.p.id] = r3((m[x.p.id] || 0) + x.q); });
    return Object.keys(m).filter((k) => m[k] > erkin(db.p[k], br) && !hs(db.p[k], br)).map((k) => ({ k, nom: db.p[k].name, bor: Math.max(0, erkin(db.p[k], br)), kerak: m[k], u: db.p[k].unit }));
  }

  // chekning hisobi: qoida boʻyicha narxlar (toʻlov shakli narxni oʻzgartiradi; nd berilmasa — mijozning oʻz turi), summa va qarzga yoziladigan qismi
  function hisobla(db, L, o) {
    const soni = {}; L.forEach((x) => { soni[x.p.id] = r3((soni[x.p.id] || 0) + x.q); });
    const narx = (tl, nd) => L.map((x) => QN().ol(db, x.p, { q: soni[x.p.id], cust: o.cust || '', pay: tl, nd }));
    const yigindi = (NR) => L.reduce((a, x, i) => a + x.q * (x.pr || NR[i].pr), 0);
    let pay = o.pay || 'naqd', NR = narx(pay, o.nd), sum = yigindi(NR), S0 = Math.round(sum);
    const nas = Y() ? Y().nasiyasi(pay, S0, pay === 'aralash' && +o.tol >= 0 && o.tol !== '' && bormi(o.tol) ? S0 - Math.round(+o.tol) : undefined) : 0;
    if (pay === 'aralash' && !nas) { pay = 'naqd'; NR = narx(pay, o.nd); sum = yigindi(NR); S0 = Math.round(sum); }          // hammasi toʻlandi: naqd narxida
    return { pay, narx, NR, sum, S0, nas };
  }
  /* kassa sahifasi uchun, sotuv() bilan aynan bir xil hisob. o: {cust, pay, tol?, nd?} → {pay, sum, nas, L}; L[i] — lines[i] niki (mahsuloti yoʻq boʻlsa null):
     {k, q, pr: olinadigan narx, c0: qoida narxi, asl: kartochkadagi narx, qol: 1 — qoʻlda yozilgan, sum, tur, tolov, izoh} */
  function hisob(lines, o) {
    const db = B().load(), T = (lines || []).map((l) => qator(db, [l])[0] || null), H = hisobla(db, T.filter(Boolean), o || {}); let n = 0;
    return { pay: H.pay, sum: H.S0, nas: H.nas, L: T.map((x) => { if (!x) return null; const R = H.NR[n++], pr = x.pr || R.pr; return { k: x.p.id, q: x.q, pr, c0: R.pr, asl: R.asl, qol: x.pr ? 1 : 0, sum: x.q * pr, tur: R.tur, tolov: R.tolov, izoh: R.izoh }; }) };
  }

  /* o: {lines, cust, pay, tol?, br?, kim?, okBy?, limitOk?, ry?} */
  function sotuv(X, o) {
    const db = B().load(), br = o.br || joy(X, db), L = qator(db, o.lines);
    if (!L.length) return rad('Roʻyxat boʻsh');
    const R = mumkin(X, 'sotuv', br);
    if (!R.ok) return R;
    const nq = L.find((x) => !x.pr && !(x.p.price > 0)); if (nq) return rad(nq.p.name + ': narxi yozilmagan', { narx: 1, k: nq.p.id });          // oyna: QOIsh.narxsiz
    const { pay, narx, NR, sum, S0, nas } = hisobla(db, L, o);
    const qol = bormi(o.nd), tn = qol && QN().turi(db, o.cust, o.nd) !== QN().turi(db, o.cust) ? narx(pay) : null;
    const arzon = L.map((x, i) => !!tn && NR[i].pr < tn[i].pr);          // qoʻlda tanlangan tur shu qatorni arzonlashtirdi
    for (let i = 0; i < L.length; i++) {          // kelishilgan narx: chegarasidan oshsa tasdiq (okD yoki okBy) kerak
      const x = L[i], c0 = NR[i].pr, f = x.pr && x.pr < c0 ? Math.round(1000 * (c0 - x.pr) / c0) / 10 : 0;
      if (!f || x.o.okBy || +x.o.okD >= f) continue;
      const C = mumkin(X, 'chegirma', br, f);
      if (!C.ok) return Object.assign({}, C, { chegirma: 1, k: x.p.id });
      if (x.p.floor && x.pr < x.p.floor && !mumkin(X, 'minnarx', br).ok) return rad(x.p.name + ': minimal narx ' + pul(x.p.floor) + ' soʻm', { chegirma: 1, k: x.p.id });
    }
    for (let i = 0; i < L.length; i++) {          // tur qoʻlda tanlangan: mijozning oʻz narxidan jami chegirma (narx yozilgan boʻlsa ham) chegirma huquqidan oshmasin
      const x = L[i], pr = x.pr || NR[i].pr;
      if (!arzon[i] || o.ndOk || !(pr < tn[i].pr)) continue;
      const f = Math.round(1000 * (tn[i].pr - pr) / tn[i].pr) / 10;
      if (!f || (x.pr && (x.o.okBy || +x.o.okD >= f))) continue;
      const C = mumkin(X, 'chegirma', br, f);
      if (!C.ok) return Object.assign({}, C, { chegirma: 1, nd: 1, k: x.p.id });
    }
    // qarzga yoziladigan qismi
    if (pay === 'nasiya' || pay === 'aralash') {
      if (!o.cust) return rad('Nasiya uchun roʻyxatga mijoz biriktiring');
      const N = mumkin(X, 'nasiya', br, nas);
      if (!N.ok && !o.okBy) return Object.assign({}, N, { nasiya: 1 });
      const c = (db.cu || {})[o.cust], q = c ? (+c.qarz || 0) + nas : 0, t = c && !o.okBy && !o.limitOk ? qarzTosiq(c, q) : '';
      if (t) { const oz = mumkin(X, 'limit', '').ok; return rad(c.name + ': ' + t + (oz ? '' : '. Egasining ruxsati kerak'), oz ? { limit: 1 } : { limit: 1, nasiya: 1 }); }
    }
    const no = raqam(db), st = iz(X, db, 'sotuv', o.kim), ro = o.ry && (db.list || {})[o.ry]; let yig = 0, yoz = 0;
    const tuz = ro && ro.sid && ro.sid !== st.sid ? { rs: ro.sid, rr: ro.role || '' } : {};          // roʻyxatni boshqa xodim tuzgan: savdo uning natijasiga yoziladi
    L.forEach((x, i) => {
      const p = x.p, R1 = NR[i], pr = x.pr || R1.pr; yig += x.q * pr; const n1 = S0 > 0 ? Math.round(nas * yig / sum) : 0, bul = n1 - yoz; yoz = n1;
      const e = Object.assign({ t: 'sale', p: p.id, b: br, q: x.q, price: pr, cust: o.cust || '', chek: no, pay }, pay === 'aralash' ? { nas: bul } : {}, st, o.okBy ? { okBy: o.okBy } : arzon[i] && o.ndOk ? { okBy: o.ndOk } : {}, o.ry ? { ry: o.ry } : {}, tuz,
        !x.pr && R1.tur ? { nt: R1.tur } : {}, !x.pr && R1.tolov ? { tt: R1.tolov } : {}, qol ? { nk: 1 } : {});
      yur(p, br, -x.q); p.idle = 0;
      B().ev(db, e); hisobga(db, e, !i);
      if (x.pr && x.pr < R1.pr) B().ev(db, Object.assign({ t: 'pd', p: p.id, b: br, from: R1.pr, to: pr, why: x.o.why || 'boshqa', cust: o.cust || '', q: x.q }, st, x.o.okBy ? { okBy: x.o.okBy } : {}));
    });
    db.seq.chek = no;
    B().save(db, 'sale');
    return ha({ no, sum: S0, nas: pay === 'naqd' || pay === 'karta' ? 0 : nas, n: L.length, br });
  }
  // shu mijozga yana nasiya berishga nima toʻsiq: muddati oʻtgan qarz yoki limit (0 — limit qoʻyilmagan); q — sotuvdan keyingi qarzi
  function qarzTosiq(c, q) { return Y().cuHol(c, vaqt()) === 'qarz' ? 'muddati oʻtgan qarzi bor, ' + pul(c.qarz) + ' soʻm' : +c.limit > 0 && q > +c.limit ? 'qarzi ' + pul(q) + ' soʻm boʻladi, limiti ' + pul(c.limit) + ' soʻm' : ''; }

  /* roʻyxatni kassaga berish; o.nom — xaridorni tanish uchun yozuv («Xaridor 7», «Qizil mashina»). o.band — tovari boshqa xaridorga sotilib ketmasin:
     erkin qoldiqdan chiqadi, roʻyxat ochilganda yoki qaytarib olinganda oʻzi boʻshaydi */
  const OZ = {};          // shu qurilmada hozirgina yozilgan roʻyxatlar: ular haqida «yangi roʻyxat keldi» deyilmaydi
  function kassaga(X, o) {
    const db = B().load(), br = o.br || joy(X, db), L = qator(db, o.lines);
    if (!L.length) return rad('Roʻyxat boʻsh');
    const R = mumkin(X, 'royxat', br);
    if (!R.ok) return R;
    if (!db.list) db.list = {};
    const id = kalit('r');
    db.list[id] = Object.assign({ id, br, cust: o.cust || '', nom: String(o.nom || '').slice(0, 60), pay: o.pay || 'naqd', lines: L.map((x) => ({ k: x.p.id, q: x.q, pr: x.pr || null, why: x.o.why || '', okD: x.o.okD || 0, okBy: x.o.okBy || '' })), at: vaqt(), st: 'kut' }, bormi(o.nd) ? { nd: QN().turi(db, '', o.nd) } : {}, o.ndOk ? { ndOk: String(o.ndOk) } : {}, iz(X, db, 'royxat', o.kim));
    const yet = o.band ? kam(br, o.lines) : [];
    if (o.band) { db.list[id].band = 1; db.list[id].lines.forEach((l) => bandYur(db.p[l.k], br, l.q)); }
    Object.keys(db.list).forEach((k) => { if (db.list[k].st !== 'kut' && db.list[k].at < vaqt() - 7 * KUN) delete db.list[k]; });
    OZ[id] = 1; B().save(db, 'royxat');
    return ha({ id, br, n: L.length, kam: yet, sum: jami(L.map((x) => ({ k: x.p.id, q: x.q, pr: x.pr })), o) });
  }
  // roʻyxat summasi narx qoidasi bilan (kutayotgan roʻyxatlar ham shu bilan hisoblanadi)
  const jami = (lines, o) => QN().jami(B().load(), lines, o || {});
  // shu joy kassasida kutayotgan roʻyxatlar
  function kutgan(X, br) {
    const db = B().load(), j = br || joy(X, db);
    return Object.keys(db.list || {}).map((k) => db.list[k]).filter((r) => r.st === 'kut' && r.br === j).sort((a, b) => a.at - b.at);
  }
  /* kassir ochadi (qaytar=0) yoki yuborgan odam qaytarib oladi (qaytar=1) */
  function roy(X, id, qaytar) {
    const db = B().load(), r = db.list && db.list[id];
    if (!r) return rad('Roʻyxat topilmadi');
    if (r.st !== 'kut') return rad(r.st === 'olindi' ? 'Bu roʻyxatni kassa ochib boʻlgan' : 'Bu roʻyxat qaytarib olingan');
    if (!qaytar) { const R = mumkin(X, 'sotuv', r.br); if (!R.ok) return R; }
    r.st = qaytar ? 'qaytdi' : 'olindi'; r.by2 = X ? X.meId(db) : ''; r.at2 = vaqt();
    if (r.band) r.lines.forEach((l) => { if (db.p[l.k]) bandYur(db.p[l.k], r.br, -l.q); });
    B().save(db, 'royxat');
    return ha({ r });
  }

  /* chek raqami boʻyicha sotilgan qatorlar (qaytarilgani ayirilgan) */
  function chek(no, X, br) {
    const db = B().load(), n = +String(no).replace(/\D/g, ''), m = {}, T = [];
    let bk = null;
    if (!n) return null;
    db.ev.forEach((e) => {
      if (+e.chek !== n || e.demo || (e.t !== 'sale' && e.t !== 'ret') || (br && e.b !== br) || !db.p[e.p]) return;
      const k = e.p + '|' + e.b + '|' + e.price, x = m[k] || (m[k] = { k: e.p, br: e.b, nom: db.p[e.p].name, u: db.p[e.p].unit, pr: +e.price || 0, sot: 0, qayt: 0, nas: 0, nasQ: 0, e });
      if (e.t === 'ret' && e.bk && !bk) bk = { at: e.at, by: e.by || '', sid: e.sid || '', why: e.why || '', okBy: e.okBy || '' };
      if (e.t === 'sale') { if (x.e.t !== 'sale') x.e = e; x.sot = r3(x.sot + e.q); x.nas += +e.nas || 0; if (e.nas !== undefined) x.nasBor = 1; } else { x.qayt = r3(x.qayt + e.q); x.nasQ += +e.nas || 0; }
    });
    Object.keys(m).forEach((k) => { if (m[k].sot) T.push(Object.assign(m[k], { q: Math.max(0, r3(m[k].sot - m[k].qayt)) })); });
    if (!T.length) return null;
    const e = T[0].e;
    return { no: n, at: e.at, cust: e.cust || '', pay: e.pay || 'naqd', by: e.by, sid: e.sid, rs: e.rs || '', sh: e.sh || '', bk, L: T, sum: T.reduce((a, x) => a + x.q * x.pr, 0) };
  }
  // chek hech qachon oʻchirilmaydi: sotuv qilingan smena ochiq turganda bekor qilinadi (yozuvi qoladi), keyin faqat qaytarish
  const chekEv = (db, n) => (n ? db.ev.filter((e) => +e.chek === n && !e.demo && (e.t === 'sale' || e.t === 'ret')) : []);
  function bekorMi(no, X) {
    const db = B().load(), n = +String(no).replace(/\D/g, ''), E = chekEv(db, n), s = E.find((e) => e.t === 'sale'), C = chek(no, X);
    const yoq = (txt) => ({ ok: false, txt, ruxsat: 0, C });
    if (!s) return yoq('Chek №' + (n || no) + ' topilmadi');
    if (E.some((e) => e.t === 'ret' && e.bk)) return yoq('Bu chek bekor qilingan');
    if (E.some((e) => e.t === 'ret')) return yoq('Bu chekdan tovar qaytarilgan, endi faqat qaytarish mumkin');
    const sm = s.sh && (db.shift || {})[s.sh];          // smena yozuvi shu qurilmada yoʻq boʻlsa — faqat oʻsha kuni
    if (sm ? sm.to : Y().kunK(s.at) !== Y().kunK(vaqt())) return yoq(s.sh ? 'Smena yopilgan, endi faqat qaytarish mumkin' : 'Kun tugagan, endi faqat qaytarish mumkin');          // smenasiz sotilgan chek — shu kun tugaguncha
    if (eskiServer(db)) return Object.assign(yoq(YANGILA + ', hozircha tovarni qaytarib oling'), { joy: 1 });
    const R = mumkin(X, 'bekor', s.b);
    if (!R.ok && !pinli(R)) return Object.assign(yoq(R.err), { joy: 1 });          // huquqi bor, lekin smenasi ochiq emas
    return { ok: true, txt: '', ruxsat: R.ok ? 0 : 1, C };
  }
  /* o: {no, why, okBy?, kim?} — har bir sotuv qatoriga teskari 'ret' yozuvi (bk: 1): eski qurilmalarga oddiy qaytarish boʻlib koʻrinadi, qoldiq va jami ularda ham toʻgʻri */
  function bekor(X, o) {
    const db = B().load(), M = bekorMi(o.no, X);
    if (!M.ok) return rad(M.txt);
    const why = String(o.why || '').trim().slice(0, 80), S = chekEv(db, +String(o.no).replace(/\D/g, '')).filter((e) => e.t === 'sale'), br = S[0].b, no = S[0].chek, R = mumkin(X, 'bekor', br);
    if (!why) return rad('Sababini tanlang yoki yozing', { maydon: 'why' });
    if (!R.ok && !o.okBy) return Object.assign({}, R, { bekor: 1 });
    const st = iz(X, db, 'bekor', o.kim); let jami = 0, qarzdan = 0;
    S.forEach((s, i) => {
      const e = Object.assign({ t: 'ret', p: s.p, b: s.b, q: s.q, price: s.price, cust: s.cust || '', chek: no, pay: s.pay || 'naqd' }, s.nas !== undefined ? { nas: s.nas } : {}, st, o.okBy ? { okBy: o.okBy } : {},
        { bk: 1, why, at0: s.at, ks: s.sid || '', sh0: s.sh || '' }, s.rs ? { rs: s.rs, rr: s.rr || '' } : {});
      jami += e.q * e.price; qarzdan += Y().nasiyasi(e.pay, Math.round(e.q * e.price), e.nas);
      if (db.p[e.p]) yur(db.p[e.p], e.b, e.q);
      B().ev(db, e); hisobga(db, e, !i);
    });
    const sum = Math.round(jami), ruxsat = o.okBy && (db.staff || {})[o.okBy];
    jurnal(X, db, 'bekor', st, '№' + no + ' chekni bekor qildi: ' + pul(sum) + ' soʻm. Sababi: ' + why + (ruxsat ? '. ' + ruxsat.name + ' ruxsati bilan' : ''));
    B().save(db, 'bekor');
    return ha({ no, sum, n: S.length, br, qarzdan });
  }
  /* o: {no, son: {kod|joy|narx: miqdor}? (yoʻq boʻlsa — hammasi), kim?, okBy?} */
  function qaytar(X, o) {
    const db = B().load(), C = chek(o.no, X);
    if (!C) return rad('Chek №' + o.no + ' topilmadi');
    const L = C.L.map((x) => { const k = x.k + '|' + x.br + '|' + x.pr; return Object.assign({}, x, { n: o.son ? Math.min(x.q, r3(o.son[k])) : x.q }); }).filter((x) => x.n > 0);
    if (!L.length) return rad('Chek №' + C.no + ': qaytariladigan tovar qolmagan');
    const sum = L.reduce((a, x) => a + x.n * x.pr, 0), br = L[0].br, R = mumkin(X, 'qaytarish', br, sum);
    if (!R.ok && eskiServer(db)) return rad(R.err + '. ' + YANGILA + ' yoki qaytarishni huquqi bor odam qilsin');
    if (!R.ok && !o.okBy) return R;
    const st = iz(X, db, 'qaytarish', o.kim);
    L.forEach((x) => { if (x.nasBor) x.nasR = x.n >= x.q ? Math.max(0, x.nas - x.nasQ) : Math.min(Math.max(0, x.nas - x.nasQ), Math.round(x.nas * x.n / x.sot)); });          // «aralash» chek: qaytgan tovarning qarzga yozilgan qismi
    const c0 = (db.cu || {})[C.cust], qarzdan = c0 ? Math.min(Math.max(0, +c0.qarz || 0), L.reduce((a, x) => a + Y().nasiyasi(C.pay, Math.round(x.n * x.pr), x.nasR), 0)) : 0;          // nasiyaga olingan tovar qaytsa, avval qarzi kamayadi, qolgani qoʻliga beriladi
    L.forEach((x) => { const e = Object.assign({ t: 'ret', p: x.k, b: x.br, q: x.n, price: x.pr, cust: C.cust, chek: C.no, pay: C.pay }, x.nasBor ? { nas: x.nasR } : {}, st, o.okBy ? { okBy: o.okBy } : {}); yur(db.p[x.k], x.br, x.n); B().ev(db, e); hisobga(db, e); });
    const ruxsat = o.okBy && (db.staff || {})[o.okBy];
    jurnal(X, db, 'qaytarish', st, '№' + C.no + ' chekdan ' + L.length + ' ta mahsulotni qaytarib oldi: ' + pul(sum) + ' soʻm' + (ruxsat ? '. ' + ruxsat.name + ' ruxsati bilan' : ''));
    B().save(db, 'qaytarish');
    return ha({ no: C.no, sum, qarzdan, n: L.length, br });
  }

  /* tovar keldi. o: {lines, br?, sup?, buy?, kim?} */
  function kirim(X, o) {
    const db = B().load(), br = o.br || joy(X, db), L = qator(db, o.lines);
    if (!L.length) return rad('Qabul qilinadigan tovar yoʻq');
    const R = mumkin(X, 'qabul', br);
    if (!R.ok) return R;
    kirimYoz(X, db, br, L, iz(X, db, 'qabul', o.kim), o);
    B().save(db, 'kirim');
    return ha({ n: L.length, br, L: L.map((x) => ({ k: x.p.id, nom: x.p.name, u: x.p.unit, q: x.q, bor: bor(x.p, br) })) });
  }
  function kirimYoz(X, db, br, L, st, o) {
    L.forEach((x) => {
      const q = yur(x.p, br, x.q, 1);
      B().ev(db, Object.assign({ t: 'in', p: x.p.id, b: br, q: x.q, sup: o.sup || x.p.sup || '' }, o.buy ? { buy: o.buy } : {}, st));
      B().hist(x.p, st.by, 'Kirim · ' + brNom(db, br) + ': +' + son(x.q) + ' ' + x.p.unit + ', qoldiq ' + son(q));
    });
  }
  // tasdiqlangan buyurtmadan shu taʼminotchining qatorlari
  function buyQator(id, sup) { const db = B().load(), b = db.buy && db.buy[id]; return b ? b.lines.filter((l) => db.p[l.k] && (!sup || (db.p[l.k].sup || '') === sup)).map((l) => ({ k: l.k, q: l.q, p: db.p[l.k] })) : []; }
  /* buyurtma keldi. keldi: {kod: haqiqiy miqdor}; yozilmasa — buyurtmadagidek */
  function keldi(X, id, sup, son_, kim) {
    const db = B().load(), b = db.buy && db.buy[id];
    if (!b) return rad('Buyurtma topilmadi');
    if (b.st === 'kut') return rad('Bu buyurtma hali tasdiqlanmagan');
    if (b.st !== 'ok' || (b.got || {})[sup || '-']) return rad('Bu yuk allaqachon qabul qilingan');
    const R = mumkin(X, 'qabul', b.br);
    if (!R.ok) return R;
    const Q = buyQator(id, sup), L = Q.map((l) => ({ p: l.p, q: son_ && son_[l.k] !== undefined ? r3(son_[l.k]) : l.q })).filter((x) => x.q > 0), st = iz(X, db, 'qabul', kim);
    kirimYoz(X, db, b.br, L, st, { sup, buy: id });
    b.got = Object.assign({}, b.got, { [sup || '-']: vaqt() });
    const sups = {}; b.lines.forEach((l) => { if (db.p[l.k]) sups[db.p[l.k].sup || '-'] = 1; });
    if (Object.keys(sups).every((k) => b.got[k])) b.st = 'keldi';
    const F = Q.filter((l) => son_ && son_[l.k] !== undefined && r3(son_[l.k]) !== l.q);
    jurnal(X, db, 'qabul', st, 'buyurtmani qabul qildi: ' + L.length + ' ta mahsulot' + (F.length ? '. Farq: ' + F.map((l) => l.p.name + ': ' + son(l.q) + ' oʻrniga ' + son(son_[l.k])).join(', ') : ''));
    B().save(db, 'kirim');
    return ha({ n: L.length, farq: F.length, br: b.br });
  }

  /* singan, yaroqsiz tovar. o: {lines, br?, why?, kim?} */
  function chiqim(X, o) {
    const db = B().load(), br = o.br || joy(X, db), L = qator(db, o.lines);
    if (!L.length) return rad('Hisobdan chiqariladigan tovar yoʻq');
    const R = mumkin(X, 'hisobdan', br);
    if (!R.ok) return R;
    const st = iz(X, db, 'hisobdan', o.kim);
    L.forEach((x) => {
      const q = yur(x.p, br, -x.q);
      B().ev(db, Object.assign({ t: 'out', p: x.p.id, b: br, q: x.q, why: o.why || 'yaroqsiz' }, st));
      B().hist(x.p, st.by, 'Hisobdan chiqarildi · ' + brNom(db, br) + ': -' + son(x.q) + ' ' + x.p.unit + ', qoldiq ' + son(q));
    });
    jurnal(X, db, 'hisobdan', st, L.length + ' ta mahsulotni hisobdan chiqardi: ' + L.slice(0, 5).map((x) => x.p.name + ': ' + son(x.q) + ' ' + x.p.unit).join(', '));
    B().save(db, 'chiqim');
    return ha({ n: L.length, br, L: L.map((x) => ({ k: x.p.id, nom: x.p.name, u: x.p.unit, q: x.q, bor: bor(x.p, br) })) });
  }

  /* sanoq. o.son: {kod: sanalgan miqdor}; farqi borlari tuzatiladi va egasining jurnaliga yoziladi */
  function sanoq(X, o) {
    const db = B().load(), br = o.br || joy(X, db), K = Object.keys(o.son || {}).filter((k) => db.p[k]);
    if (!K.length) return rad('Avval tovarlarni sanang');
    const R = mumkin(X, 'sanoq', br);
    if (!R.ok) return R;
    const st = iz(X, db, 'sanoq', o.kim), F = [], t = vaqt();
    K.forEach((k) => {
      const p = db.p[k], a = bor(p, br), b = Math.max(0, r3(o.son[k]));
      p.s[br] = Object.assign({}, B().bs(p, br), { q: b, sn: t, bh: 1 });       // sn — oxirgi sanoq vaqti, bh — qoldiq hisobi boshlangan
      if (a === b) return;
      B().hist(p, st.by, 'Inventarizatsiya · ' + brNom(db, br) + ': ' + son(a) + ' → ' + son(b) + ' ' + p.unit);
      F.push({ k, nom: p.name, u: p.unit, a, b });
    });
    jurnal(X, db, 'sanoq', st, brNom(db, br) + ': ' + K.length + ' ta mahsulotni sanadi' + (F.length ? ', ' + F.length + ' tasida farq. ' + F.slice(0, 6).map((x) => x.nom + ': ' + son(x.a) + ' edi, ' + son(x.b) + ' chiqdi').join('; ') + (F.length > 6 ? ' va yana ' + (F.length - 6) + ' ta' : '') : ', farq yoʻq'));
    B().save(db, 'sanoq');
    return ha({ n: K.length, farq: F, br });
  }

  /* yetishmayotgan tovarlar roʻyxati: bir kun ichida shu odam yozgani bitta buyurtmaga yigʻiladi. o: {lines, br?, kim?, yakun?}
     yakun — roʻyxat tayyor: tasdiqlash huquqi va chegarasi yetsa, darrov tasdiqlangan boʻladi, yetmasa tasdiq kutadi */
  function buyurtma(X, o) {
    const db = B().load(), br = o.br || joy(X, db), L = qator(db, o.lines);
    if (!L.length) return rad('Roʻyxat boʻsh');
    const R = mumkin(X, 'buyurtma', br);
    if (!R.ok) return R;
    if (!db.buy) db.buy = {};
    const men = X ? X.meId(db) : '', st = iz(X, db, 'buyurtma', o.kim), K = Object.keys(db.buy).map((k) => db.buy[k]);
    let b = K.find((x) => x.st === 'kut' && x.br === br && (x.sid || '') === men && x.at > vaqt() - KUN), yangi = !b;
    if (yangi) { const id = kalit('b'); b = db.buy[id] = Object.assign({ id, br, lines: [], sum: 0, at: vaqt(), st: 'kut' }, st); }
    b.lines = b.lines.slice();
    L.forEach((x) => { const i = b.lines.findIndex((l) => l.k === x.p.id); if (i < 0) b.lines.push({ k: x.p.id, q: x.q }); else b.lines[i] = { k: x.p.id, q: x.q }; });
    b.sum = b.lines.reduce((a, l) => { const p = db.p[l.k] || {}; return a + l.q * (p.cost || Math.round((p.price || 0) * 0.82)); }, 0);
    if (o.yakun && mumkin(X, 'buyurtmaok', br, b.sum).ok) { b.st = 'ok'; b.by2 = men; b.at2 = vaqt(); }
    if (yangi || b.st === 'ok') jurnal(X, db, 'buyurtma', st, b.st === 'ok' ? 'buyurtma tuzdi: ' + b.lines.length + ' ta mahsulot' : 'yetishmayotgan tovarlar roʻyxatini ochdi, tasdiq kutmoqda');
    K.forEach((x) => { if (x.st !== 'kut' && x.st !== 'ok' && x.at < vaqt() - 30 * KUN) delete db.buy[x.id]; });
    B().save(db, 'buyurtma');
    return ha({ id: b.id, st: b.st, n: b.lines.length });
  }

  /* buyurtmani tasdiqlash (javob: 1), rad etish (0) yoki yuk kelmagan boʻlsa qarorni qaytarib olish (-1) */
  function tasdiq(X, id, javob, sabab, kim) {
    const db = B().load(), b = db.buy && db.buy[id];
    if (!b) return rad('Buyurtma topilmadi');
    if (javob >= 0 ? b.st !== 'kut' : (b.st !== 'ok' && b.st !== 'yoq') || Object.keys(b.got || {}).length) return rad('Bu buyurtma holati oʻzgarib boʻlgan');
    const R = mumkin(X, 'buyurtmaok', b.br, b.sum || 0);
    if (!R.ok) return R;
    const st = iz(X, db, 'buyurtmaok', kim);
    b.st = javob > 0 ? 'ok' : javob < 0 ? 'kut' : 'yoq'; b.by2 = X ? X.meId(db) : ''; b.at2 = vaqt();
    if (!javob && sabab) b.sabab = String(sabab).slice(0, 80); else delete b.sabab;
    jurnal(X, db, 'buyurtma', st, (b.by ? b.by + ' yozgan ' : '') + b.lines.length + ' ta mahsulotlik buyurtmani ' + (javob > 0 ? 'tasdiqladi' : javob < 0 ? 'qayta koʻrishga qaytardi' : 'rad etdi' + (sabab ? ': ' + sabab : '')));
    B().save(db, 'buyurtma');
    return ha({ id, st: b.st });
  }

  // ---------------------------------------------------------------- filiallar orasida koʻchirish: soʻraladi → joʻnatiladi (qoldiq kamayadi, «yoʻlda» koʻpayadi) → qabul qilinadi
  function yol(p, br, d) { const s = B().bs(p, br); p.s[br] = Object.assign({}, s, { way: Math.max(0, r3((+s.way || 0) + d)) }); }
  const ktop = (db, id) => db.kochir && db.kochir[id];
  function kochir(X, o) {
    const db = B().load(), br = o.br || joy(X, db), L = qator(db, o.lines);
    if (!L.length) return rad('Roʻyxat boʻsh');
    if (!o.dan || o.dan === br || !db.br.some((b) => b.id === o.dan) || !db.br.some((b) => b.id === br)) return rad('Qaysi filialdan olinishini tanlang');
    const R = mumkin(X, 'kochirish', br), R2 = R.ok ? R : mumkin(X, 'berish', o.dan);
    if (!R2.ok) return R;
    if (!db.kochir) db.kochir = {};
    const id = kalit('k'), st = iz(X, db, R.ok ? 'kochirish' : 'berish', o.kim);
    db.kochir[id] = Object.assign({ id, dan: o.dan, br, lines: L.map((x) => ({ k: x.p.id, q: x.q })), at: vaqt(), st: 'kut' }, st);
    Object.keys(db.kochir).forEach((k) => { const x = db.kochir[k]; if (x.st !== 'kut' && x.st !== 'yolda' && x.at < vaqt() - 30 * KUN) delete db.kochir[k]; });
    if (o.yubor && mumkin(X, 'berish', o.dan).ok) { jonatYoz(X, db, db.kochir[id], null, iz(X, db, 'berish', o.kim)); B().save(db, 'transfer'); return ha({ id, st: 'yolda', n: L.length }); }
    jurnal(X, db, 'kochirish', st, brNom(db, o.dan) + 'dan ' + brNom(db, br) + 'ga ' + L.length + ' ta mahsulot soʻradi');
    B().save(db, 'royxat');
    return ha({ id, st: 'kut', n: L.length });
  }
  function jonatYoz(X, db, x, son_, st) {
    x.lines = x.lines.map((l) => ({ k: l.k, q: son_ && son_[l.k] !== undefined ? Math.max(0, r3(son_[l.k])) : l.q })).filter((l) => l.q > 0 && db.p[l.k]);
    x.lines.forEach((l) => {
      const p = db.p[l.k], q = yur(p, x.dan, -l.q); yol(p, x.br, l.q);
      B().ev(db, Object.assign({ t: 'tr', p: l.k, b: x.dan, to: x.br, q: l.q, kid: x.id }, st));
      B().hist(p, st.by, 'Joʻnatildi · ' + brNom(db, x.dan) + 'dan ' + brNom(db, x.br) + 'ga: ' + son(l.q) + ' ' + p.unit + ', qoldiq ' + son(q));
    });
    x.st = 'yolda'; x.by2 = st.sid || st.by || ''; x.at2 = vaqt();
    jurnal(X, db, 'kochirish', st, brNom(db, x.dan) + 'dan ' + brNom(db, x.br) + 'ga ' + x.lines.length + ' ta mahsulot joʻnatdi');
  }
  function jonat(X, id, son_, kim) {
    const db = B().load(), x = ktop(db, id);
    if (!x || x.st !== 'kut') return rad('Bu soʻrov allaqachon yopilgan');
    const R = mumkin(X, 'berish', x.dan);
    if (!R.ok) return R;
    if (!x.lines.some((l) => db.p[l.k] && (son_ && son_[l.k] !== undefined ? r3(son_[l.k]) : l.q) > 0)) return rad('Joʻnatiladigan tovar yoʻq');
    jonatYoz(X, db, x, son_, iz(X, db, 'berish', kim));
    B().save(db, 'transfer');
    return ha({ id, st: 'yolda', n: x.lines.length });
  }
  function qabulk(X, id, son_, kim) {
    const db = B().load(), x = ktop(db, id);
    if (!x || x.st !== 'yolda') return rad(x && x.st === 'kut' ? 'Tovar hali joʻnatilmagan' : 'Bu yuk allaqachon qabul qilingan');
    const R = mumkin(X, 'qabul', x.br);
    if (!R.ok) return R;
    const st = iz(X, db, 'qabul', kim), F = [];
    x.got = {};
    x.lines.forEach((l) => {
      const p = db.p[l.k]; if (!p) return;
      const n = son_ && son_[l.k] !== undefined ? Math.max(0, r3(son_[l.k])) : l.q;
      yol(p, x.br, -l.q); x.got[l.k] = n;
      if (n) { const q = yur(p, x.br, n, 1); B().ev(db, Object.assign({ t: 'in', p: l.k, b: x.br, q: n, kid: x.id }, st)); B().hist(p, st.by, 'Koʻchirish keldi · ' + brNom(db, x.br) + ': +' + son(n) + ' ' + p.unit + ', qoldiq ' + son(q)); }
      if (n !== l.q) F.push(p.name + ': ' + son(l.q) + ' oʻrniga ' + son(n));
    });
    x.st = 'keldi'; x.by3 = st.sid || st.by || ''; x.at3 = vaqt();
    jurnal(X, db, 'kochirish', st, brNom(db, x.dan) + 'dan kelgan ' + x.lines.length + ' ta mahsulotni qabul qildi' + (F.length ? '. Farq: ' + F.join(', ') : ''));
    B().save(db, 'transfer');
    return ha({ id, st: 'keldi', n: x.lines.length, farq: F.length });
  }
  // soʻrov hali joʻnatilmagan boʻlsa: joʻnatuvchi rad etadi yoki soʻragan odam qaytarib oladi
  function kochirrad(X, id) {
    const db = B().load(), x = ktop(db, id), men = X ? X.meId(db) : '';
    if (!x || x.st !== 'kut') return rad('Bu soʻrov allaqachon yopilgan');
    const oz = (x.sid || '') === men;
    if (!oz) { const R = mumkin(X, 'berish', x.dan); if (!R.ok) return R; }
    x.st = oz ? 'qaytdi' : 'yoq'; x.by2 = men; x.at2 = vaqt();
    B().save(db, 'royxat');
    return ha({ id, st: x.st });
  }
  function kochirlar(X, br) {
    const db = B().load(), j = br || joy(X, db), L = Object.keys(db.kochir || {}).map((k) => db.kochir[k]).sort((a, b) => b.at - a.at);
    return { kel: L.filter((x) => x.br === j), ket: L.filter((x) => x.dan === j) };
  }

  // oʻzi yozgan, hali hech kim tasdiqlamagan buyurtmani qaytarib olish
  function buyQaytar(X, id) {
    const db = B().load(), b = db.buy && db.buy[id], men = X ? X.meId(db) : '';
    if (!b || b.st !== 'kut') return rad('Bu buyurtma holati oʻzgarib boʻlgan');
    if ((b.sid || '') !== men) return rad('Buyurtmani faqat yozgan odam qaytarib oladi');
    b.st = 'qaytdi'; b.by2 = men; b.at2 = vaqt();
    B().save(db, 'buyurtma');
    return ha({ id, st: b.st });
  }

  // ---------------------------------------------------------------- mijozlar: doʻkon ulangan boʻlsa haqiqiy roʻyxat (db.cu), qarzi sotuv va toʻlovlardan oʻzi chiqadi
  const ulangan = () => { const b = B(); return !!(b && b.haq && b.haq()); };          // haqiqiy roʻyxatlar: doʻkon ulangan yoki pilot ilovasi (QO_HAQ)
  // sotuv, qaytarish va toʻlov shu qurilmada darrov koʻrinishi uchun; aniq hisobni server yuritadi
  function hisobga(db, e, yangi) { const c = e.cust && db.cu && db.cu[e.cust]; if (c) Y().cuQosh(c, e, yangi); if (Y()) Y().xarYoz(db, e); }
  const telF = (t) => { let d = String(t || '').replace(/\D/g, ''); if (d.length === 9) d = '998' + d; return d.length === 12 && d.indexOf('998') === 0 ? '+998 ' + d.slice(3, 5) + ' ' + d.slice(5, 8) + ' ' + d.slice(8, 10) + ' ' + d.slice(10) : String(t || '').trim().slice(0, 24); };
  /* Mijoz statusi (toʻlov intizomi): nomi, belgisi, darajasi (yuz ifodasi) va rangi HAMMA joyda shu jadvaldan yoki shu bilan bir xil.
     Sahifalardagi STS, FLST va MJS jadvallari ham aynan shu qiymatlarda (test/toplam/holat.js tekshiradi). Statusning oʻzini yadro.js cuHol() hisoblaydi.
     Koʻrinishi — kanvasdagi «Mijoz statuslari» panelidagidek: rangli yorliqda belgi va nom, yonida yuz (dastur egasi, 28-dekabr 2026: «status iconi» hamma joyda shunday boʻlsin).
     [nomi, daraja 0–5, yozuv rangi, fon, halqa, tungi: yozuv, fon, halqa, belgi (24 px li chizma yoʻli)] */
  const HOLAT = {
    naqd: ['Doimo naqd', 5, '#0B6644', '#E8F7EF', '#1F9D69', '#22E0A1', 'rgba(34, 224, 161, 0.16)', '#22E0A1', 'M19 14V6c0-1.1-.9-2-2-2H3c-1.1 0-2 .9-2 2v8c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zm-9-1c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3zm13-6v11c0 1.1-.9 2-2 2H4v-2h17V7h2z'],
    vaqtida: ['Oʻz vaqtida toʻlaydi', 4, '#8A1F62', '#FDEEF6', '#CC4C97', '#FF5DB1', 'rgba(255, 93, 177, 0.16)', '#FF5DB1', 'M19 3h-1V1h-2v2H8V1H6v2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2zm-8.5 15.5L6.5 14.5l1.4-1.4 2.6 2.6 5.6-5.6 1.4 1.4z'],
    kech: ['Kechiktirib toʻlaydi', 2, '#8A4B00', '#FFF3E0', '#E08A00', '#FFC11F', 'rgba(255, 193, 31, 0.16)', '#FFC11F', 'M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm4.2 14.2L11 13V7h1.5v5.2l4.5 2.7-.8 1.3z'],
    qarz: ['Muddati oʻtgan qarz', 1, '#A8261F', '#FDECEA', '#D93A33', '#FF6464', 'rgba(255, 100, 100, 0.16)', '#FF6464', 'M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z'],
    yangi: ['Yangi mijoz', 0, '#4A5463', '#F4F5F7', '#9AA5B9', '#C5CCD5', '#2E343C', '#7D8793', 'M15 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm-9-2V7H4v3H1v2h3v3h2v-3h3v-2H6zm9 4c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z']
  };
  // yuzning ogʻzi: 5 — kulib turgan, 2 — toʻgʻri chiziq, 1 — xafa, 0 — hali baholanmagan (halqasi punktir)
  const OGIZ = { 5: 'M7 13.6 Q12 19.6 17 13.6', 4: 'M8 14.6 Q12 17.8 16 14.6', 3: 'M8.2 15.2 Q12 16.8 15.8 15.2', 2: 'M8.4 15.6 H15.6', 1: 'M8 17.2 Q12 13.4 16 17.2', 0: 'M10 15.6 H14' };
  const holat = (st) => { const k = HOLAT[st] ? st : 'yangi', h = HOLAT[k]; return { k, nom: h[0], lvl: h[1], fg: h[2], bg: h[3], dot: h[4], tfg: h[5], tbg: h[6], tdot: h[7], ic: h[8], ogiz: OGIZ[h[1]], uzuq: h[1] ? 'none' : '2.2 2', izoh: h[1] ? 'Toʻlov intizomi: ' + h[1] + ' / 5' : 'Toʻlov intizomi: hali baholanmagan' }; };
  const koz = (c, t) => ({ id: c.id, name: c.name || 'Nomsiz mijoz', typ: c.typ || 'Xaridor', tel: c.tel || '', phone: c.tel || '', st: Y().cuHol(c, t), debt: Math.max(0, +c.qarz || 0), av: Math.max(0, -(+c.qarz || 0)), limit: +c.limit || 0, nx: +c.nx || 0, tl: +c.tl || 0, ol: +c.ol || 0, eng: c.ns && c.ns[0] ? c.ns[0][0] : 0, nd: c.nd || '', chg: QN() && QN().shaxsiy ? QN().shaxsiy({ cu: { x: c } }, 'x') : 0 });
  function mijozlar(q) {
    if (!ulangan()) return B().CU.slice();
    const db = B().load(), t = vaqt(), N = B().norm, S = N(q || '').split(' ').filter(Boolean), D = String(q || '').replace(/\D/g, ''), T = W.QOTil, bor = (c, w) => N([c.name, c.typ].join(' ')).indexOf(w) >= 0 || !!(T && T.odam && (T.odam(N(c.name), w) || T.mos(w, c.typ || '')));          // «Бекзод» → Bekzod
    return Object.keys(db.cu || {}).map((k) => db.cu[k]).filter((c) => c && !c.del && (!S.length || S.every((w) => bor(c, w)) || (D.length > 2 && String(c.tel || '').replace(/\D/g, '').indexOf(D) >= 0)))
      .sort((a, b) => (+b.ol || +b.at || 0) - (+a.ol || +a.at || 0)).map((c) => koz(c, t));
  }
  const cuBor = (id) => { const c = (B().load().cu || {})[id]; return c ? koz(c, vaqt()) : B().CU.find((x) => x.id === id) || null; };
  /* o: {id?, name, tel, typ, limit?, nd?, chg?}; id yoʻq — yangi mijoz. Shu telefon bilan mijoz bor boʻlsa, oʻsha qaytadi (bor: 1).
     chg — mijozning shaxsiy chegirma foizi (qoʻlda yoziladi: «7», «2,5»; boʻsh yoki 0 — yoʻq) */
  function mijoz(X, o) {
    const db = B().load(), R = mumkin(X, 'mijoz', ''), nom = String(o.name || '').trim().slice(0, 80), tel = telF(o.tel), c0 = o.id ? (db.cu || {})[o.id] : null;
    if (!R.ok) return R;
    if (o.id && !c0) return rad('Mijoz topilmadi');
    if (!nom) return rad('Mijozning ismini yozing', { maydon: 'name' });
    if (o.tel && tel.replace(/\D/g, '').length < 9) return rad('Telefon raqamini toʻliq yozing', { maydon: 'tel' });
    if (!db.cu) db.cu = {};
    const bor_ = tel ? Object.keys(db.cu).map((k) => db.cu[k]).find((c) => c && !c.del && c.id !== o.id && c.tel === tel) : null;
    if (bor_) return o.id ? rad('Bu raqam «' + bor_.name + '» mijoziga yozilgan', { maydon: 'tel' }) : ha({ id: bor_.id, bor: 1, name: bor_.name });
    const id = o.id || kalit('c'), F = { name: nom, tel, typ: String(o.typ || '').trim().slice(0, 40) };
    if (o.limit !== undefined && (Math.round(+o.limit) || 0) !== ((c0 && +c0.limit) || 0)) { const L = mumkin(X, 'limit', ''); if (!L.ok) return L; F.limit = Math.max(0, Math.round(+o.limit) || 0); }
    // mijoz turi narxni oʻzgartiradi: huquqsiz odamda eskisi qoladi, qolgani saqlanadi
    if (o.nd !== undefined) { const nd = QN().turi(db, '', o.nd || ''); if (nd !== ((c0 && c0.nd) || '') && (mumkin(X, 'narx', '').ok || mumkin(X, 'limit', '').ok)) F.nd = nd; }
    // shaxsiy chegirma ham narxni oʻzgartiradi: tur bilan bir xil huquq
    if (o.chg !== undefined && (mumkin(X, 'narx', '').ok || mumkin(X, 'limit', '').ok)) {
      const n = raqamT(o.chg);
      if (!(n >= 0 && n <= 99)) return rad('Chegirma 0 dan 99 foizgacha boʻladi', { maydon: 'chg' });
      const v = Math.round(n * 100) / 100;
      if (v !== (c0 ? QN().shaxsiy({ cu: { x: c0 } }, 'x') : 0)) F.chg = v;
    }
    if (c0) Object.assign(c0, F); else db.cu[id] = Object.assign({ id, at: vaqt() }, F);
    B().save(db, 'mijoz');
    royxatlar();
    return ha({ id, name: nom, yangi: !c0 });
  }
  /* mijoz qarzini toʻladi. o: {id, sum, pay: 'naqd'|'karta', br?, kim?} */
  function tolov(X, o) {
    const db = B().load(), c = (db.cu || {})[o.id], br = o.br || joy(X, db), sum = Math.round(+o.sum || 0);
    if (!c) return rad('Mijoz topilmadi');
    if (!(sum > 0)) return rad('Toʻlov summasini yozing');
    const R = mumkin(X, 'qarz', br);
    if (!R.ok) return R;
    const e = Object.assign({ t: 'pul', cust: o.id, sum, b: br, pay: o.pay === 'karta' ? 'karta' : 'naqd' }, iz(X, db, 'qarz', o.kim));
    B().ev(db, e); hisobga(db, e);
    B().save(db, 'mijoz');
    royxatlar();
    return ha({ id: o.id, sum, qarz: Math.max(0, +c.qarz || 0), av: Math.max(0, -(+c.qarz || 0)) });
  }
  /* mijozning hamma maʼlum yozuvlari: db.xar va unga hali tushmagan hodisalar. Bitta chek bitta marta: miqdorning kattasi olinadi, qoʻshilmaydi
     (server xar bermasa yoki yozuvdan keyin boshqa qurilmadan qaytarish kelgan boʻlsa ham toʻgʻri) */
  function xarlar(id) {
    const db = B().load(), X = Y().xarTayyor(db), M = {}, kim = {}, E = db.ev.filter((e) => e.cust === id && Y().xarMi(e)).sort((a, b) => a.at - b.at);
    E.forEach((e) => { const k = Y().xarKalit((x) => M[x] || X[x], e); M[k] = Y().xarQosh(M[k], e, k); if (e.t === 'ret') kim[k] = e.by || ''; });
    Object.keys(X).forEach((k) => { if (X[k].cust === id) M[k] = M[k] ? birik(X[k], M[k]) : X[k]; });
    return Object.keys(M).map((k) => ({ r: M[k], kim: kim[k] || '' }));
  }
  function birik(a, b) {
    if (a.t) return a;
    const L = a.L.map((l) => l.slice()), sot = (x) => x.L.some((l) => l[1]), bosh = sot(a) || !sot(b) ? a : b;
    b.L.forEach((l) => {
      let x = L.find((m) => m[0] === l[0] && m[2] === l[2]);
      if (!x) L.push((x = [l[0], 0, l[2]]));
      x[1] = Math.max(x[1], l[1]);
      if (l[3]) x[3] = Math.max(x[3] || 0, l[3]);
    });
    const r = Object.assign({}, bosh, { L, sum: Math.max(a.sum, b.sum), nas: Math.max(a.nas || 0, b.nas || 0) });
    if (a.qs !== undefined || b.qs !== undefined) { r.qs = Math.max(a.qs || 0, b.qs || 0); r.qat = Math.max(a.qat || 0, b.qat || 0); }
    if (a.bk || b.bk) r.bk = a.bk || b.bk;
    return r;
  }
  /* mijozning xarid ('sale'), qaytarish va bekor qilish ('ret'), toʻlov ('pul') qatorlari, yangisi birinchi. tur: 'xarid' | 'tolov' | 'qaytgan' | '' — hammasi.
     Xarid qatorida sum — chekning toʻliq summasi, qs — shundan qaytgani; qaytarish qatorida sum — shu chekdan jami qaytgan summa */
  function tarix(id, n = 12, tur = '') {
    const db = B().load(), T = [];
    xarlar(id).forEach(({ r, kim }) => {
      if (r.t === 'pul') { T.push({ t: 'pul', at: r.at, chek: 0, no: 0, pay: r.pay, by: r.by, br: r.b, n: 1, sum: r.sum, L: [], qs: 0 }); return; }
      const no = parseInt(r.id, 10) || 0, L = r.L.map(([k, q, pr, qayt]) => { const p = db.p[k]; return { k, nom: p ? p.name : 'Oʻchirilgan mahsulot', u: p ? p.unit : '', q, pr, qayt: qayt || 0 }; });
      const x = Object.assign({ chek: no, no, pay: r.pay, br: r.b, L, qs: r.qs || 0 }, r.bk ? { bk: r.bk } : {}), S = L.filter((l) => l.q).length, Q = L.filter((l) => l.qayt).length;
      if (S) T.push(Object.assign({ t: 'sale', at: r.at, by: r.by, n: S, sum: r.sum }, x));
      if (Q) T.push(Object.assign({ t: 'ret', at: r.qat, by: r.bk ? r.bk.by : kim || (S ? '' : r.by), n: Q, sum: r.qs || 0 }, x));
    });
    const F = { xarid: 'sale', tolov: 'pul', qaytgan: 'ret' }[tur];
    return T.filter((x) => !F || x.t === F).sort((a, b) => b.at - a.at).slice(0, n || 12);
  }
  /* hamma maʼlum tarix boʻyicha, bekor qilingan cheklarsiz: n — xaridlar soni, sum — qaytgani ayirilgan summa, orta, oxir — oxirgi xarid vaqti,
     top — eng koʻp pullik 5 mahsulot, toladi — qarz toʻlovlari, qaytgan — qaytarilgan tovar summasi */
  function tarixJami(id) {
    const db = B().load(), M = {};
    let n = 0, sum = 0, oxir = 0, toladi = 0, qaytgan = 0;
    xarlar(id).forEach(({ r }) => {
      if (r.t === 'pul') { toladi += r.sum; return; }
      if (r.bk) return;
      qaytgan += r.qs || 0;
      if (!r.L.some((l) => l[1])) return;          // sotuvi maʼlum boʻlmagan eski chekdan qaytarish
      n++; sum += r.sum - (r.qs || 0); oxir = Math.max(oxir, r.at);
      r.L.forEach(([k, q, pr, qayt]) => { const x = M[k] || (M[k] = { q: 0, sum: 0 }); x.q = r3(x.q + q - (qayt || 0)); x.sum += Math.round(q * pr) - Math.round((qayt || 0) * pr); });
    });
    const top = Object.keys(M).filter((k) => M[k].q > 0).sort((a, b) => M[b].sum - M[a].sum || M[b].q - M[a].q).slice(0, 5).map((k) => ({ k, nom: db.p[k] ? db.p[k].name : 'Oʻchirilgan mahsulot', q: M[k].q, sum: M[k].sum }));
    return { n, sum, orta: n ? Math.round(sum / n) : 0, oxir, top, toladi, qaytgan };
  }

  // ---------------------------------------------------------------- taʼminotchilar: db.cfg['sup:<id>'] = {nom, kun, tel}
  function taminotchilar() {
    const db = B().load(), C = db.cfg || {}, n = {};
    B().list(db).forEach((p) => { const s = p.sup || 'QK'; n[s] = (n[s] || 0) + 1; });
    return Object.keys(B().SUP).map((id) => ({ id, nom: B().SUP[id][0], kun: B().SUP[id][1], tel: (C['sup:' + id] || {}).tel || '', n: n[id] || 0 }));
  }
  function taminotchi(X, o) {
    const db = B().load(), R0 = mumkin(X, 'taminot', ''), R = R0.ok ? R0 : mumkin(X, 'sozlama', ''), nom = String(o.nom || '').trim().slice(0, 60), kun = Math.round(+String(o.kun).replace(',', '.'));
    if (!R.ok) return R0;
    if (!nom) return rad('Taʼminotchi nomini yozing', { maydon: 'nom' });
    if (!(kun >= 0 && kun <= 90)) return rad('Necha kunda olib kelishini yozing (0 dan 90 gacha)', { maydon: 'kun' });
    if (Object.keys(B().SUP).some((k) => k !== o.id && B().norm(B().SUP[k][0]) === B().norm(nom))) return rad('Bunday nomli taʼminotchi bor', { maydon: 'nom' });
    const id = o.id || kalit('t');
    db.cfg = db.cfg || {}; db.cfg['sup:' + id] = { nom, kun, tel: telF(o.tel) };
    B().save(db, 'sozlama');
    royxatlar();
    return ha({ id, nom });
  }

  // ---------------------------------------------------------------- narx qoidalari: doʻkonniki db.cfg.narx, mahsulotniki kartochkada
  // oynadan kelgan son: «18 000», «2,5»; boʻsh — 0, notoʻgʻri — NaN
  const raqamT = (v) => { const s = String(bormi(v) ? v : '').replace(/\s/g, '').replace(',', '.').replace('−', '-'); return s === '' ? 0 : /^-?\d+(\.\d+)?$/.test(s) ? +s : NaN; };
  function narxQoida(X, o) {
    const db = B().load(), R = mumkin(X, 'sozlama', '');
    if (!R.ok) return R;
    const eski = (db.cfg || {}).narx || {}, V = Object.assign({}, eski);
    const F = [['usta', 0, 90, 'Usta chegirmasi'], ['ulg', 0, 90, 'Ulgurji chegirmasi'], ['karta', -50, 100, 'Karta foizi'], ['nasiya', -50, 100, 'Nasiya foizi']];
    for (const [k, a, b, nom] of F) {
      if (o[k] === undefined) continue;
      const v = raqamT(o[k]);
      if (!(v >= a && v <= b)) return rad(nom + ': ' + a + ' dan ' + b + ' gacha son yozing', { maydon: k });
      V[k] = v;
    }
    if (o.yax !== undefined) { const v = raqamT(o.yax); if (QN().QADAM.indexOf(v) < 0) return rad('Yaxlitlash: 0, 10, 50, 100, 500 yoki 1 000 soʻm', { maydon: 'yax' }); V.yax = v; }
    if (o.nom) { const M = Object.assign({}, V.nom); ['usta', 'ulg'].forEach((k) => { if (o.nom[k] === undefined) return; const v = String(o.nom[k] || '').trim().slice(0, 24); if (v) M[k] = v; else delete M[k]; }); V.nom = M; }
    if (JSON.stringify(V) === JSON.stringify(eski)) return ha({ n: 0 });
    db.cfg = db.cfg || {}; db.cfg.narx = V;
    const Q = QN().qoida(db);
    jurnal(X, db, 'sozlama', iz(X, db, 'sozlama', o.kim), 'narx qoidasini oʻzgartirdi: ' + Q.nom.usta + ' ' + son(Q.usta) + '%, ' + Q.nom.ulg + ' ' + son(Q.ulg) + '%, karta ' + son(Q.karta) + '%, nasiya ' + son(Q.nasiya) + '%, yaxlitlash ' + pul(Q.yax) + ' soʻm');
    B().save(db, 'sozlama');
    return ha({ n: 1 });
  }
  /* o: yozilmagan maydon oʻzgarmaydi, 0 yoki boʻsh — olib tashlanadi */
  function narxMah(X, k, o) {
    const db = B().load(), R = mumkin(X, 'narx', ''), p = db.p[k];
    if (!R.ok) return R;
    if (!p || p.del) return rad('Mahsulot topilmadi');
    const V = {}, MJ = {}; let xato = null;
    const oqi = (v, maydon, max, yax, txt) => { const n = raqamT(v); if (!(n >= 0 && n <= max)) { xato = xato || rad(txt || 'Narxni toʻgʻri yozing', { maydon }); return 0; } return yax(n); };
    ['price', 'floor', 'wp', 'usta', 'ulg', 'karta', 'nasiya'].forEach((f) => { if (o[f] !== undefined) V[f] = oqi(o[f], f, 1e12, Math.round); });
    if (o.wq !== undefined) V.wq = oqi(o.wq, 'wq', 1e9, r3, 'Miqdorni toʻgʻri yozing');
    if (o.chg !== undefined) V.chg = oqi(o.chg, 'chg', 99, (n) => Math.round(n * 100) / 100, 'Chegirma 0 dan 99 foizgacha boʻladi');
    Object.keys(o.mijoz || {}).forEach((id) => { if (id && id[0] !== '@') MJ[id] = oqi(o.mijoz[id], 'mijoz', 1e12, Math.round); });
    if (xato) return xato;
    const eski = (f) => +p[f] || 0, yangi = (f) => (V[f] === undefined ? eski(f) : V[f]), ozgar = (f) => yangi(f) !== eski(f);
    if (V.price === 0 && eski('price') > 0) return rad('Sotuv narxini yozing', { maydon: 'price' });
    if ((ozgar('price') || ozgar('floor')) && yangi('floor') > yangi('price')) return rad('Minimal narx sotuv narxidan katta boʻlmasin', { maydon: 'floor' });
    if ((ozgar('wq') || ozgar('wp')) && !!yangi('wq') !== !!yangi('wp')) return rad('Ulgurji uchun miqdor va narxni birga yozing', { maydon: yangi('wq') ? 'wp' : 'wq' });
    const L = [], cp = Object.assign({}, p.cp), sm = (v) => (v ? pul(v) : 'yoʻq'), yoz = (nom, a, b) => L.push(nom + ': ' + a + ' → ' + b);
    if (ozgar('price')) yoz('Narx', sm(eski('price')), sm(V.price));
    if (ozgar('floor')) yoz('Minimal narx', sm(eski('floor')), sm(V.floor));
    if (ozgar('wq') || ozgar('wp')) { const t = (q, v) => (q && v ? son(q) + ' ' + p.unit + 'dan ' + pul(v) : 'yoʻq'); yoz('Miqdordan narx', t(eski('wq'), eski('wp')), t(yangi('wq'), yangi('wp'))); }
    if (ozgar('chg')) yoz('Chegirma', son(eski('chg')) + '%', son(V.chg) + '%');
    const cpYoz = (key, v, nom) => { const a = +cp[key] || 0; if (v === a) return; if (v) cp[key] = v; else delete cp[key]; yoz(nom, sm(a), sm(v)); };
    ['usta', 'ulg', 'karta', 'nasiya'].forEach((f) => { if (V[f] !== undefined) cpYoz('@' + f, V[f], (f === 'usta' || f === 'ulg' ? QN().nomi(db, f) : f === 'karta' ? 'Karta' : 'Nasiya') + ' narxi'); });
    Object.keys(MJ).forEach((id) => { cpYoz(id, MJ[id], (((db.cu || {})[id] || {}).name || 'Mijoz') + ' uchun narx'); });
    if (!L.length) return ha({ k, n: 0 });
    ['price', 'floor', 'wq', 'wp'].forEach((f) => { if (ozgar(f)) p[f] = V[f]; });
    if (ozgar('chg')) { if (V.chg) p.chg = V.chg; else delete p.chg; }
    p.cp = cp;
    const st = iz(X, db, 'narx', o.kim);
    p.up = Date.now(); p.by = st.by;
    L.forEach((t) => B().hist(p, st.by, t));
    jurnal(X, db, 'narx', st, '«' + p.name + '» narxini oʻzgartirdi. ' + L.join('; '));
    B().save(db, 'narx');
    return ha({ k, n: L.length });
  }

  /* QDB.CU va QDB.SUP sahifalarda bir marta olingan havola, shuning uchun roʻyxat oʻsha obyektning oʻzida yangilanadi. Ulanmagan ilovada namuna qoladi */
  const ASL = new Map();
  function royxatlar() {
    const ul = ulangan();
    (W.qoDBs || (W.qoDB ? [W.qoDB] : [])).forEach((D) => {
      if (!ASL.has(D)) { if (!ul) return; const s = {}; Object.keys(D.SUP).forEach((k) => { s[k] = D.SUP[k]; }); ASL.set(D, { cu: D.CU.slice(), sup: s }); }
      const a = ASL.get(D), db = ul ? B().load() : null, S = Object.assign({}, a.sup);
      if (ul) Object.keys(db.cfg || {}).forEach((k) => { const v = db.cfg[k]; if (k.indexOf('sup:') === 0 && v && v.nom) S[k.slice(4)] = [v.nom, +v.kun || 0]; });
      Object.keys(D.SUP).forEach((k) => { if (!S[k]) delete D.SUP[k]; }); Object.keys(S).forEach((k) => { D.SUP[k] = S[k]; });
      const L = ul ? mijozlar() : a.cu;
      D.CU.length = 0; L.forEach((c) => D.CU.push(c));
    });
  }
  if (W.addEventListener) { W.addEventListener('qo-db', royxatlar); W.addEventListener('qo-sinx', (e) => { if (!e.detail || e.detail.t === 'holat' || e.detail.t === 'olindi') royxatlar(); }); }
  try { royxatlar(); } catch (x) { /* baza hali yoʻq */ }
  try { if (ulangan() && Y()) Y().xarTayyor(B().load()); } catch (x) { /* baza hali yoʻq */ }          // eski bazada tarix hodisalar qisqarmasidan oldin yigʻiladi

  W.QOAmal = { v: 1, ozimniki: (id) => !!OZ[id], nasiyasi: (pay, s, nas) => (Y() ? Y().nasiyasi(pay, s, nas) : 0), qarzTosiq: (id, q) => { const c = (B().load().cu || {})[id]; return c ? qarzTosiq(c, q) : ''; }, erkin: (k, br) => { const p = B().load().p[k]; return p ? erkin(p, br) : 0; }, royxatlar, mijozlar, mijoz, mijozi: cuBor, HOLAT, holat, tolov, tarix, tarixJami, telF, taminotchilar, taminotchi, buyQaytar, raqam, kochir, jonat, qabulk, kochirrad, kochirlar, joy, bor: (k, br) => { const p = B().load().p[k]; return p ? bor(p, br) : 0; }, brNom: (br) => brNom(B().load(), br), kam, sotuv, hisob, jami, narxQoida, narxMah, kassaga, kutgan, roy, chek, qaytar, bekorMi, bekor, eskiServer: () => eskiServer(), kirim, buyQator, keldi, chiqim, sanoq, buyurtma, tasdiq, mumkin, pinli, pul, son, r3 };
})(typeof window !== 'undefined' ? window : globalThis);
/*qo-amal:end*/
return {  };
};
F["53235cca7b"] = function () {
/*qo-qr:begin v1 — QR kod chizish (internetsiz, kutubxonasiz). QOQR.svg(matn, oʻlcham) → <svg …> matni; QOQR.matrix(matn) → [[0|1]].
  Bayt rejimi (UTF-8), 1–40 versiya, xatoni tuzatish darajasi L, M, Q, H (standart M). ISO/IEC 18004 boʻyicha.*/
const QOQR = (function () {
  const EC = { L: 0, M: 1, Q: 2, H: 3 }, FMT = [1, 0, 3, 2];
  // har versiya uchun bitta blokdagi tuzatish baytlari va bloklar soni
  const CW = [
    [0, 7, 10, 15, 20, 26, 18, 20, 24, 30, 18, 20, 24, 26, 30, 22, 24, 28, 30, 28, 28, 28, 28, 30, 30, 26, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
    [0, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24, 28, 28, 26, 26, 26, 26, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28],
    [0, 13, 22, 18, 26, 18, 24, 18, 22, 20, 24, 28, 26, 24, 20, 30, 24, 28, 28, 26, 30, 28, 30, 30, 30, 30, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
    [0, 17, 28, 22, 16, 22, 28, 26, 26, 24, 28, 24, 28, 22, 24, 24, 30, 28, 28, 26, 28, 30, 24, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30]];
  const BL = [
    [0, 1, 1, 1, 1, 1, 2, 2, 2, 2, 4, 4, 4, 4, 4, 6, 6, 6, 6, 7, 8, 8, 9, 9, 10, 12, 12, 12, 13, 14, 15, 16, 17, 18, 19, 19, 20, 21, 22, 24, 25],
    [0, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10, 10, 11, 13, 14, 16, 17, 17, 18, 20, 21, 23, 25, 26, 28, 29, 31, 33, 35, 37, 38, 40, 43, 45, 47, 49],
    [0, 1, 1, 2, 2, 4, 4, 6, 6, 8, 8, 8, 10, 12, 16, 12, 17, 16, 18, 21, 20, 23, 23, 25, 27, 29, 34, 34, 35, 38, 40, 43, 45, 48, 51, 53, 56, 59, 62, 65, 68],
    [0, 1, 1, 2, 4, 4, 4, 5, 6, 8, 8, 11, 11, 16, 16, 18, 16, 19, 21, 25, 25, 25, 34, 30, 32, 35, 37, 40, 42, 45, 48, 51, 54, 57, 60, 63, 66, 70, 74, 77, 81]];

  function raw(v) {         // maʼlumot uchun ajratilgan katakchalar soni
    let r = (16 * v + 128) * v + 64;
    if (v >= 2) { const a = Math.floor(v / 7) + 2; r -= (25 * a - 10) * a - 55; if (v >= 7) r -= 36; }
    return r;
  }
  const cap = (v, e) => Math.floor(raw(v) / 8) - CW[e][v] * BL[e][v];
  function mul(x, y) { let z = 0; for (let i = 7; i >= 0; i--) { z = (z << 1) ^ ((z >>> 7) * 0x11D); z ^= ((y >>> i) & 1) * x; } return z & 255; }
  function divisor(n) { const r = new Array(n).fill(0); r[n - 1] = 1; let root = 1; for (let i = 0; i < n; i++) { for (let j = 0; j < n; j++) { r[j] = mul(r[j], root); if (j + 1 < n) r[j] ^= r[j + 1]; } root = mul(root, 2); } return r; }
  function rem(data, div) { const r = div.map(() => 0); data.forEach((b) => { const f = b ^ r.shift(); r.push(0); div.forEach((c, i) => { r[i] ^= mul(c, f); }); }); return r; }
  function utf8(s) {
    if (typeof TextEncoder !== 'undefined') return Array.from(new TextEncoder().encode(s));
    return unescape(encodeURIComponent(s)).split('').map((c) => c.charCodeAt(0));
  }
  function aligns(v) {
    if (v === 1) return [];
    const n = Math.floor(v / 7) + 2, step = v === 32 ? 26 : Math.ceil((v * 4 + 4) / (n * 2 - 2)) * 2, out = [6];
    for (let p = v * 4 + 10; out.length < n; p -= step) out.splice(1, 0, p);
    return out;
  }

  function matrix(text, level) {
    let e = EC[level || 'M'];
    if (e === undefined) e = 1;
    const data = utf8(String(text));
    let v = 1;
    const need = (x) => 4 + (x < 10 ? 8 : 16) + data.length * 8;
    while (v <= 40 && cap(v, e) * 8 < need(v)) v++;
    if (v > 40) throw new Error('QR uchun matn juda uzun');
    if (!level) while (e < 3 && cap(v, e + 1) * 8 >= need(v)) e++;   // joy boʻlsa, chidamliroq daraja
    // --- bitlar
    const bits = [];
    const put = (x, n) => { for (let i = n - 1; i >= 0; i--) bits.push((x >>> i) & 1); };
    put(4, 4); put(data.length, v < 10 ? 8 : 16); data.forEach((b) => put(b, 8));
    const total = cap(v, e) * 8;
    put(0, Math.min(4, total - bits.length));
    while (bits.length % 8) bits.push(0);
    const cw = [];
    for (let i = 0; i < bits.length; i += 8) cw.push(parseInt(bits.slice(i, i + 8).join(''), 2));
    for (let pad = 0xEC; cw.length < total / 8; pad ^= 0xEC ^ 0x11) cw.push(pad);
    // --- bloklar va tuzatish baytlari
    const nb = BL[e][v], ecl = CW[e][v], rc = Math.floor(raw(v) / 8), short = nb - (rc % nb), slen = Math.floor(rc / nb), div = divisor(ecl), blocks = [];
    for (let i = 0, k = 0; i < nb; i++) { const d = cw.slice(k, k + slen - ecl + (i < short ? 0 : 1)); k += d.length; const c = rem(d, div); if (i < short) d.push(-1); blocks.push(d.concat(c)); }
    const seq = [];
    for (let i = 0; i < blocks[0].length; i++) blocks.forEach((b) => { if (b[i] !== -1) seq.push(b[i]); });
    // --- shakl
    const n = v * 4 + 17, m = [], f = [];
    for (let y = 0; y < n; y++) { m.push(new Array(n).fill(0)); f.push(new Array(n).fill(0)); }
    const set = (x, y, on) => { m[y][x] = on ? 1 : 0; f[y][x] = 1; };
    for (let i = 0; i < n; i++) { set(6, i, i % 2 === 0); set(i, 6, i % 2 === 0); }
    const finder = (cx, cy) => { for (let dy = -4; dy <= 4; dy++) for (let dx = -4; dx <= 4; dx++) { const d = Math.max(Math.abs(dx), Math.abs(dy)), x = cx + dx, y = cy + dy; if (x >= 0 && x < n && y >= 0 && y < n) set(x, y, d !== 2 && d !== 4); } };
    finder(3, 3); finder(n - 4, 3); finder(3, n - 4);
    const al = aligns(v), L = al.length;
    al.forEach((ax, i) => al.forEach((ay, j) => { if ((i === 0 && j === 0) || (i === 0 && j === L - 1) || (i === L - 1 && j === 0)) return; for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) set(ax + dx, ay + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1); }));
    const format = (mask) => {
      const d = (FMT[e] << 3) | mask; let r = d; for (let i = 0; i < 10; i++) r = (r << 1) ^ ((r >>> 9) * 0x537);
      const b = ((d << 10) | r) ^ 0x5412, g = (i) => (b >>> i) & 1;
      for (let i = 0; i <= 5; i++) set(8, i, g(i));
      set(8, 7, g(6)); set(8, 8, g(7)); set(7, 8, g(8));
      for (let i = 9; i < 15; i++) set(14 - i, 8, g(i));
      for (let i = 0; i < 8; i++) set(n - 1 - i, 8, g(i));
      for (let i = 8; i < 15; i++) set(8, n - 15 + i, g(i));
      set(8, n - 8, 1);
    };
    format(0);
    if (v >= 7) { let r = v; for (let i = 0; i < 12; i++) r = (r << 1) ^ ((r >>> 11) * 0x1F25); const b = (v << 12) | r; for (let i = 0; i < 18; i++) { const on = (b >>> i) & 1, a = n - 11 + (i % 3), c = Math.floor(i / 3); set(a, c, on); set(c, a, on); } }
    let k = 0;
    for (let right = n - 1; right >= 1; right -= 2) {
      if (right === 6) right = 5;
      for (let vert = 0; vert < n; vert++) for (let j = 0; j < 2; j++) {
        const x = right - j, up = ((right + 1) & 2) === 0, y = up ? n - 1 - vert : vert;
        if (!f[y][x] && k < seq.length * 8) { m[y][x] = (seq[k >>> 3] >>> (7 - (k & 7))) & 1; k++; }
      }
    }
    // --- niqob: eng kam jarimali
    const M = [(x, y) => (x + y) % 2, (x, y) => y % 2, (x) => x % 3, (x, y) => (x + y) % 3, (x, y) => (Math.floor(x / 3) + Math.floor(y / 2)) % 2, (x, y) => ((x * y) % 2) + ((x * y) % 3), (x, y) => (((x * y) % 2) + ((x * y) % 3)) % 2, (x, y) => (((x + y) % 2) + ((x * y) % 3)) % 2];
    const flip = (k0) => { for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (!f[y][x] && M[k0](x, y) === 0) m[y][x] ^= 1; };
    const score = () => {
      let p = 0, dark = 0;
      const line = (get) => { let run = 0, c = -1, h = [0, 0, 0, 0, 0, 0, 0]; const push = (r) => { if (h[0] === 0) r += n; h.pop(); h.unshift(r); }; const cnt = () => { const q = h[1], core = q > 0 && h[2] === q && h[3] === q * 3 && h[4] === q && h[5] === q; return (core && h[0] >= q * 4 && h[6] >= q ? 1 : 0) + (core && h[6] >= q * 4 && h[0] >= q ? 1 : 0); };
        c = 0; for (let i = 0; i < n; i++) { const b = get(i); if (b === c) { run++; if (run === 5) p += 3; else if (run > 5) p++; } else { push(run); if (!c) p += cnt() * 40; c = b; run = 1; } }
        if (c) { push(run); run = 0; } run += n; push(run); p += cnt() * 40; };
      for (let y = 0; y < n; y++) line((i) => m[y][i]);
      for (let x = 0; x < n; x++) line((i) => m[i][x]);
      for (let y = 0; y < n - 1; y++) for (let x = 0; x < n - 1; x++) { const c = m[y][x]; if (c === m[y][x + 1] && c === m[y + 1][x] && c === m[y + 1][x + 1]) p += 3; }
      m.forEach((r) => r.forEach((c) => { dark += c; }));
      const t = n * n; p += (Math.ceil(Math.abs(dark * 20 - t * 10) / t) - 1) * 10;
      return p;
    };
    let best = 0, min = Infinity;
    for (let i = 0; i < 8; i++) { flip(i); format(i); const s = score(); if (s < min) { min = s; best = i; } flip(i); }
    flip(best); format(best);
    return m;
  }

  /* svg(matn, oʻlcham, {level, pad, fg, bg, label}) — chetida oq hoshiya (pad katak), skaner tungi rejimda ham oʻqishi uchun fon doim och. */
  function svg(text, size, o) {
    o = o || {};
    const m = matrix(text, o.level), p = o.pad === undefined ? 4 : o.pad, n = m.length + p * 2, px = size || 240;
    let d = '';
    m.forEach((r, y) => { for (let x = 0; x < r.length; x++) if (r[x]) { let w = 1; while (r[x + w]) w++; d += 'M' + (x + p) + ' ' + (y + p) + 'h' + w + 'v1h-' + w + 'z'; x += w; } });
    const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    return '<svg xmlns="http://www.w3.org/2000/svg" width="' + px + '" height="' + px + '" viewBox="0 0 ' + n + ' ' + n + '" shape-rendering="crispEdges" role="img" aria-label="' + esc(o.label || 'QR kod') + '"><rect width="' + n + '" height="' + n + '" fill="' + esc(o.bg || 'rgb(255,255,255)') + '"/><path d="' + d + '" fill="' + esc(o.fg || 'rgb(20,26,46)') + '"/></svg>';
  }
  const uri = (text, size, o) => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg(text, size, o));
  return { v: 1, matrix, svg, uri };
})();
/*qo-qr:end*/
return { QOQR };
};
window.__qoX = function () { return window.__qoU("5ff1af60b9").QX; };
})();
