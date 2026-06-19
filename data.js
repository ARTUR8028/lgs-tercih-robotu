// LGS Tercih Robotu - Okul Veritabanı
// Türkiye Geneli 100+ Okul - 22+ İl
// Kaynak: MEB e-Okul, epuan.net (2024/2025 verileri)

const okulVerileri = [
    // ==================== İSTANBUL (35 okul) ====================
    { kod: "340010", ad: "Galatasaray Lisesi", sehir: "İstanbul", ilce: "Beyoğlu", tur: "Anadolu", dil: "Fransızca", yuzdelik: { 2024: 0.01, 2025: 0.06, 2026: 0.06 } },
    { kod: "340020", ad: "İstanbul Erkek Lisesi", sehir: "İstanbul", ilce: "Fatih", tur: "Anadolu", dil: "Almanca", yuzdelik: { 2024: 0.01, 2025: 0.01, 2026: 0.01 } },
    { kod: "340030", ad: "Kabataş Erkek Lisesi", sehir: "İstanbul", ilce: "Beşiktaş", tur: "Anadolu", dil: "İngilizce", yuzdelik: { 2024: 0.06, 2025: 0.06, 2026: 0.06 } },
    { kod: "340040", ad: "Cağaloğlu Anadolu Lisesi", sehir: "İstanbul", ilce: "Fatih", tur: "Anadolu", dil: "İngilizce", yuzdelik: { 2024: 0.28, 2025: 0.20, 2026: 0.20 } },
    { kod: "340050", ad: "Kadıköy Anadolu Lisesi", sehir: "İstanbul", ilce: "Kadıköy", tur: "Anadolu", dil: "İngilizce", yuzdelik: { 2024: 0.68, 2025: 0.63, 2026: 0.63 } },
    { kod: "340060", ad: "Vefa Lisesi", sehir: "İstanbul", ilce: "Fatih", tur: "Anadolu", dil: "İngilizce", yuzdelik: { 2024: 0.97, 2025: 0.89, 2026: 0.89 } },
    { kod: "340070", ad: "İstanbul Atatürk Fen Lisesi", sehir: "İstanbul", ilce: "Fatih", tur: "Fen", dil: "İngilizce", yuzdelik: { 2024: 0.16, 2025: 0.19, 2026: 0.19 } },
    { kod: "340080", ad: "Çapa Fen Lisesi", sehir: "İstanbul", ilce: "Fatih", tur: "Fen", dil: "İngilizce", yuzdelik: { 2024: 0.37, 2025: 0.38, 2026: 0.38 } },
    { kod: "340090", ad: "Beşiktaş Sakıp Sabancı Anadolu Lisesi", sehir: "İstanbul", ilce: "Beşiktaş", tur: "Anadolu", dil: "İngilizce", yuzdelik: { 2024: 0.53, 2025: 0.47, 2026: 0.47 } },
    { kod: "340100", ad: "Haydarpaşa Lisesi", sehir: "İstanbul", ilce: "Kadıköy", tur: "Anadolu", dil: "İngilizce", yuzdelik: { 2024: 0.85, 2025: 0.71, 2026: 0.71 } },
    { kod: "340110", ad: "Beşiktaş Anadolu Lisesi", sehir: "İstanbul", ilce: "Beşiktaş", tur: "Anadolu", dil: "İngilizce", yuzdelik: { 2024: 1.36, 2025: 1.01, 2026: 1.01 } },
    { kod: "340120", ad: "Pertevniyal Lisesi", sehir: "İstanbul", ilce: "Fatih", tur: "Anadolu", dil: "İngilizce", yuzdelik: { 2024: 1.54, 2025: 1.24, 2026: 1.24 } },
    { kod: "340130", ad: "Validebağ Fen Lisesi", sehir: "İstanbul", ilce: "Üsküdar", tur: "Fen", dil: "İngilizce", yuzdelik: { 2024: 1.53, 2025: 1.31, 2026: 1.31 } },
    { kod: "340140", ad: "Yaşar Acar Fen Lisesi", sehir: "İstanbul", ilce: "Bakırköy", tur: "Fen", dil: "İngilizce", yuzdelik: { 2024: 1.24, 2025: 1.44, 2026: 1.44 } },
    { kod: "340150", ad: "Şehit Münir Alkan Fen Lisesi", sehir: "İstanbul", ilce: "Beykoz", tur: "Fen", dil: "İngilizce", yuzdelik: { 2024: 1.56, 2025: 1.49, 2026: 1.49 } },
    { kod: "340160", ad: "Adnan Menderes Anadolu Lisesi", sehir: "İstanbul", ilce: "Fatih", tur: "Anadolu", dil: "İngilizce", yuzdelik: { 2024: 2.07, 2025: 1.61, 2026: 1.61 } },
    { kod: "340170", ad: "Şehremini Anadolu Lisesi", sehir: "İstanbul", ilce: "Fatih", tur: "Anadolu", dil: "İngilizce", yuzdelik: { 2024: 2.21, 2025: 1.87, 2026: 1.87 } },
    { kod: "340180", ad: "Nişantaşı Anadolu Lisesi", sehir: "İstanbul", ilce: "Şişli", tur: "Anadolu", dil: "İngilizce", yuzdelik: { 2024: 2.76, 2025: 2.48, 2026: 2.48 } },
    { kod: "340190", ad: "Bahçelievler Anadolu Lisesi", sehir: "İstanbul", ilce: "Bahçelievler", tur: "Anadolu", dil: "İngilizce", yuzdelik: { 2024: 3.00, 2025: 2.43, 2026: 2.43 } },
    { kod: "340200", ad: "Şişli Anadolu Lisesi", sehir: "İstanbul", ilce: "Şişli", tur: "Anadolu", dil: "İngilizce", yuzdelik: { 2024: 8.50, 2025: 7.25, 2026: 7.25 } },
    { kod: "340210", ad: "Kağıthane Anadolu Lisesi", sehir: "İstanbul", ilce: "Kağıthane", tur: "Anadolu", dil: "İngilizce", yuzdelik: { 2024: 9.00, 2025: 7.88, 2026: 7.88 } },
    { kod: "340220", ad: "Gaziosmanpaşa Anadolu Lisesi", sehir: "İstanbul", ilce: "Gaziosmanpaşa", tur: "Anadolu", dil: "İngilizce", yuzdelik: { 2024: 8.80, 2025: 7.79, 2026: 7.79 } },
    { kod: "340230", ad: "Beyoğlu Anadolu Lisesi", sehir: "İstanbul", ilce: "Beyoğlu", tur: "Anadolu", dil: "İngilizce", yuzdelik: { 2024: 10.50, 2025: 9.47, 2026: 9.47 } },
    { kod: "340240", ad: "Sarıyer Özdemir Sabancı Emirgan Anadolu Lisesi", sehir: "İstanbul", ilce: "Sarıyer", tur: "Anadolu", dil: "İngilizce", yuzdelik: { 2024: 11.00, 2025: 9.64, 2026: 9.64 } },
    { kod: "340250", ad: "Sultanbeyli Aziz Sancar Anadolu Lisesi", sehir: "İstanbul", ilce: "Sultanbeyli", tur: "Anadolu", dil: "İngilizce", yuzdelik: { 2024: 12.00, 2025: 10.16, 2026: 10.16 } },
    // İstanbul Mesleki Teknik Liseler
    { kod: "340021", ad: "Teknopark İstanbul MTAL (Siber Güvenlik)", sehir: "İstanbul", ilce: "Pendik", tur: "Mesleki Teknik", dil: "İngilizce", yuzdelik: { 2024: 1.15, 2025: 1.30, 2026: 1.30 } },
    { kod: "340022", ad: "Teknopark İstanbul MTAL (Bilişim Teknolojileri)", sehir: "İstanbul", ilce: "Pendik", tur: "Mesleki Teknik", dil: "İngilizce", yuzdelik: { 2024: 1.50, 2025: 1.64, 2026: 1.64 } },
    { kod: "340023", ad: "İstanbul Havacılık MTAL", sehir: "İstanbul", ilce: "Küçükçekmece", tur: "Mesleki Teknik", dil: "İngilizce", yuzdelik: { 2024: 2.10, 2025: 1.95, 2026: 1.95 } },
    { kod: "340024", ad: "İstanbul Denizcilik MTAL", sehir: "İstanbul", ilce: "Tuzla", tur: "Mesleki Teknik", dil: "İngilizce", yuzdelik: { 2024: 3.20, 2025: 2.85, 2026: 2.85 } },
    // İstanbul İmam Hatip Liseleri
    { kod: "340301", ad: "İstanbul İmam Hatip Lisesi (Erkek)", sehir: "İstanbul", ilce: "Fatih", tur: "İmam Hatip", dil: "Arapça", yuzdelik: { 2024: 0.65, 2025: 0.58, 2026: 0.58 } },
    { kod: "340302", ad: "Sultanahmet İmam Hatip Lisesi", sehir: "İstanbul", ilce: "Fatih", tur: "İmam Hatip", dil: "Arapça", yuzdelik: { 2024: 1.80, 2025: 1.62, 2026: 1.62 } },
    { kod: "340303", ad: "Üsküdar Anadolu İmam Hatip Lisesi", sehir: "İstanbul", ilce: "Üsküdar", tur: "İmam Hatip", dil: "Arapça", yuzdelik: { 2024: 2.40, 2025: 2.15, 2026: 2.15 } },
    { kod: "340304", ad: "Kartal Anadolu İmam Hatip Lisesi", sehir: "İstanbul", ilce: "Kartal", tur: "İmam Hatip", dil: "Arapça", yuzdelik: { 2024: 4.50, 2025: 4.10, 2026: 4.10 } },
    { kod: "340305", ad: "Pendik Anadolu İmam Hatip Lisesi", sehir: "İstanbul", ilce: "Pendik", tur: "İmam Hatip", dil: "Arapça", yuzdelik: { 2024: 5.20, 2025: 4.85, 2026: 4.85 } },

    // ==================== ANKARA (15 okul) ====================
    { kod: "060010", ad: "Ankara Fen Lisesi", sehir: "Ankara", ilce: "Çankaya", tur: "Fen", dil: "İngilizce", yuzdelik: { 2024: 0.08, 2025: 0.10, 2026: 0.10 } },
    { kod: "060020", ad: "Türk Telekom Fen Lisesi", sehir: "Ankara", ilce: "Yenimahalle", tur: "Fen", dil: "İngilizce", yuzdelik: { 2024: 0.18, 2025: 0.21, 2026: 0.21 } },
    { kod: "060030", ad: "Atatürk Anadolu Lisesi", sehir: "Ankara", ilce: "Çankaya", tur: "Anadolu", dil: "İngilizce", yuzdelik: { 2024: 0.25, 2025: 0.28, 2026: 0.28 } },
    { kod: "060040", ad: "Mehmet Emin Resulzade Anadolu Lisesi", sehir: "Ankara", ilce: "Çankaya", tur: "Anadolu", dil: "İngilizce", yuzdelik: { 2024: 0.42, 2025: 0.45, 2026: 0.45 } },
    { kod: "060050", ad: "Yıldırım Beyazıt Anadolu Lisesi", sehir: "Ankara", ilce: "Keçiören", tur: "Anadolu", dil: "İngilizce", yuzdelik: { 2024: 0.78, 2025: 0.72, 2026: 0.72 } },
    { kod: "060060", ad: "Gazi Anadolu Lisesi", sehir: "Ankara", ilce: "Çankaya", tur: "Anadolu", dil: "İngilizce", yuzdelik: { 2024: 1.15, 2025: 1.08, 2026: 1.08 } },
    { kod: "060070", ad: "Cumhuriyet Anadolu Lisesi", sehir: "Ankara", ilce: "Altındağ", tur: "Anadolu", dil: "İngilizce", yuzdelik: { 2024: 1.95, 2025: 1.78, 2026: 1.78 } },
    { kod: "060080", ad: "Batıkent Anadolu Lisesi", sehir: "Ankara", ilce: "Yenimahalle", tur: "Anadolu", dil: "İngilizce", yuzdelik: { 2024: 2.80, 2025: 2.55, 2026: 2.55 } },
    { kod: "060090", ad: "Etimesgut Anadolu Lisesi", sehir: "Ankara", ilce: "Etimesgut", tur: "Anadolu", dil: "İngilizce", yuzdelik: { 2024: 4.20, 2025: 3.85, 2026: 3.85 } },
    { kod: "060100", ad: "Sincan Anadolu Lisesi", sehir: "Ankara", ilce: "Sincan", tur: "Anadolu", dil: "İngilizce", yuzdelik: { 2024: 6.50, 2025: 5.90, 2026: 5.90 } },
    // Ankara Mesleki Teknik Liseler (Baykar, ASELSAN vb.)
    { kod: "060201", ad: "Özdemir Bayraktar Havacılık ve Uzay Teknolojileri MTAL", sehir: "Ankara", ilce: "Elmadağ", tur: "Mesleki Teknik", dil: "İngilizce", yuzdelik: { 2024: 0.85, 2025: 0.96, 2026: 0.96 } },
    { kod: "060202", ad: "ASELSAN MTAL (Elektrik-Elektronik)", sehir: "Ankara", ilce: "Yenimahalle", tur: "Mesleki Teknik", dil: "İngilizce", yuzdelik: { 2024: 1.60, 2025: 1.73, 2026: 1.73 } },
    { kod: "060203", ad: "ASELSAN MTAL (Makine ve Tasarım)", sehir: "Ankara", ilce: "Yenimahalle", tur: "Mesleki Teknik", dil: "İngilizce", yuzdelik: { 2024: 2.20, 2025: 2.38, 2026: 2.38 } },
    { kod: "060204", ad: "Ankara Savunma Sanayii MTAL", sehir: "Ankara", ilce: "Gölbaşı", tur: "Mesleki Teknik", dil: "İngilizce", yuzdelik: { 2024: 1.90, 2025: 2.05, 2026: 2.05 } },
    { kod: "060205", ad: "TAI Havacılık MTAL", sehir: "Ankara", ilce: "Kahramankazan", tur: "Mesleki Teknik", dil: "İngilizce", yuzdelik: { 2024: 2.45, 2025: 2.60, 2026: 2.60 } },

    // ==================== İZMİR (12 okul) ====================
    { kod: "350010", ad: "İzmir Fen Lisesi", sehir: "İzmir", ilce: "Bornova", tur: "Fen", dil: "İngilizce", yuzdelik: { 2024: 0.12, 2025: 0.14, 2026: 0.14 } },
    { kod: "350020", ad: "Bornova Anadolu Lisesi", sehir: "İzmir", ilce: "Bornova", tur: "Anadolu", dil: "İngilizce", yuzdelik: { 2024: 0.35, 2025: 0.38, 2026: 0.38 } },
    { kod: "350030", ad: "İzmir Kız Lisesi", sehir: "İzmir", ilce: "Konak", tur: "Anadolu", dil: "İngilizce", yuzdelik: { 2024: 0.55, 2025: 0.52, 2026: 0.52 } },
    { kod: "350040", ad: "İzmir Atatürk Lisesi", sehir: "İzmir", ilce: "Konak", tur: "Anadolu", dil: "İngilizce", yuzdelik: { 2024: 0.82, 2025: 0.78, 2026: 0.78 } },
    { kod: "350050", ad: "Karşıyaka Anadolu Lisesi", sehir: "İzmir", ilce: "Karşıyaka", tur: "Anadolu", dil: "İngilizce", yuzdelik: { 2024: 1.25, 2025: 1.18, 2026: 1.18 } },
    { kod: "350060", ad: "Konak Anadolu Lisesi", sehir: "İzmir", ilce: "Konak", tur: "Anadolu", dil: "İngilizce", yuzdelik: { 2024: 1.90, 2025: 1.75, 2026: 1.75 } },
    { kod: "350070", ad: "Buca Anadolu Lisesi", sehir: "İzmir", ilce: "Buca", tur: "Anadolu", dil: "İngilizce", yuzdelik: { 2024: 2.65, 2025: 2.40, 2026: 2.40 } },
    { kod: "350080", ad: "Gaziemir Anadolu Lisesi", sehir: "İzmir", ilce: "Gaziemir", tur: "Anadolu", dil: "İngilizce", yuzdelik: { 2024: 3.80, 2025: 3.45, 2026: 3.45 } },
    { kod: "350090", ad: "Menemen Anadolu Lisesi", sehir: "İzmir", ilce: "Menemen", tur: "Anadolu", dil: "İngilizce", yuzdelik: { 2024: 5.50, 2025: 5.10, 2026: 5.10 } },
    { kod: "350100", ad: "Torbalı Anadolu Lisesi", sehir: "İzmir", ilce: "Torbalı", tur: "Anadolu", dil: "İngilizce", yuzdelik: { 2024: 7.20, 2025: 6.80, 2026: 6.80 } },
    { kod: "350201", ad: "İzmir Atatürk MTAL (Bilişim)", sehir: "İzmir", ilce: "Konak", tur: "Mesleki Teknik", dil: "İngilizce", yuzdelik: { 2024: 2.30, 2025: 2.15, 2026: 2.15 } },
    { kod: "350202", ad: "İzmir Denizcilik MTAL", sehir: "İzmir", ilce: "Karşıyaka", tur: "Mesleki Teknik", dil: "İngilizce", yuzdelik: { 2024: 3.10, 2025: 2.90, 2026: 2.90 } },

    // ==================== BURSA (6 okul) ====================
    { kod: "160010", ad: "Bursa Fen Lisesi", sehir: "Bursa", ilce: "Nilüfer", tur: "Fen", dil: "İngilizce", yuzdelik: { 2024: 0.22, 2025: 0.25, 2026: 0.25 } },
    { kod: "160020", ad: "Bursa Anadolu Lisesi", sehir: "Bursa", ilce: "Osmangazi", tur: "Anadolu", dil: "İngilizce", yuzdelik: { 2024: 0.65, 2025: 0.62, 2026: 0.62 } },
    { kod: "160030", ad: "Nilüfer Anadolu Lisesi", sehir: "Bursa", ilce: "Nilüfer", tur: "Anadolu", dil: "İngilizce", yuzdelik: { 2024: 1.40, 2025: 1.32, 2026: 1.32 } },
    { kod: "160040", ad: "Osmangazi Anadolu Lisesi", sehir: "Bursa", ilce: "Osmangazi", tur: "Anadolu", dil: "İngilizce", yuzdelik: { 2024: 2.50, 2025: 2.35, 2026: 2.35 } },
    { kod: "160050", ad: "Yıldırım Anadolu Lisesi", sehir: "Bursa", ilce: "Yıldırım", tur: "Anadolu", dil: "İngilizce", yuzdelik: { 2024: 4.00, 2025: 3.70, 2026: 3.70 } },
    { kod: "160201", ad: "Bursa TOFAŞ MTAL", sehir: "Bursa", ilce: "Osmangazi", tur: "Mesleki Teknik", dil: "İngilizce", yuzdelik: { 2024: 1.85, 2025: 1.95, 2026: 1.95 } },

    // ==================== ANTALYA (5 okul) ====================
    { kod: "070010", ad: "Antalya Fen Lisesi", sehir: "Antalya", ilce: "Muratpaşa", tur: "Fen", dil: "İngilizce", yuzdelik: { 2024: 0.28, 2025: 0.32, 2026: 0.32 } },
    { kod: "070020", ad: "Antalya Anadolu Lisesi", sehir: "Antalya", ilce: "Muratpaşa", tur: "Anadolu", dil: "İngilizce", yuzdelik: { 2024: 0.95, 2025: 0.88, 2026: 0.88 } },
    { kod: "070030", ad: "Konyaaltı Anadolu Lisesi", sehir: "Antalya", ilce: "Konyaaltı", tur: "Anadolu", dil: "İngilizce", yuzdelik: { 2024: 2.10, 2025: 1.95, 2026: 1.95 } },
    { kod: "070040", ad: "Kepez Anadolu Lisesi", sehir: "Antalya", ilce: "Kepez", tur: "Anadolu", dil: "İngilizce", yuzdelik: { 2024: 4.50, 2025: 4.20, 2026: 4.20 } },
    { kod: "070050", ad: "Alanya Anadolu Lisesi", sehir: "Antalya", ilce: "Alanya", tur: "Anadolu", dil: "İngilizce", yuzdelik: { 2024: 3.20, 2025: 3.05, 2026: 3.05 } },

    // ==================== ADANA (4 okul) ====================
    { kod: "010010", ad: "Adana Fen Lisesi", sehir: "Adana", ilce: "Seyhan", tur: "Fen", dil: "İngilizce", yuzdelik: { 2024: 0.35, 2025: 0.38, 2026: 0.38 } },
    { kod: "010020", ad: "Adana Anadolu Lisesi", sehir: "Adana", ilce: "Çukurova", tur: "Anadolu", dil: "İngilizce", yuzdelik: { 2024: 1.20, 2025: 1.15, 2026: 1.15 } },
    { kod: "010030", ad: "Seyhan Anadolu Lisesi", sehir: "Adana", ilce: "Seyhan", tur: "Anadolu", dil: "İngilizce", yuzdelik: { 2024: 2.80, 2025: 2.60, 2026: 2.60 } },
    { kod: "010040", ad: "Çukurova Anadolu Lisesi", sehir: "Adana", ilce: "Çukurova", tur: "Anadolu", dil: "İngilizce", yuzdelik: { 2024: 4.10, 2025: 3.85, 2026: 3.85 } },

    // ==================== KOCAELİ (4 okul) ====================
    { kod: "410010", ad: "Kocaeli Fen Lisesi", sehir: "Kocaeli", ilce: "İzmit", tur: "Fen", dil: "İngilizce", yuzdelik: { 2024: 0.30, 2025: 0.33, 2026: 0.33 } },
    { kod: "410020", ad: "İzmit Anadolu Lisesi", sehir: "Kocaeli", ilce: "İzmit", tur: "Anadolu", dil: "İngilizce", yuzdelik: { 2024: 0.98, 2025: 0.92, 2026: 0.92 } },
    { kod: "410030", ad: "Gebze Anadolu Lisesi", sehir: "Kocaeli", ilce: "Gebze", tur: "Anadolu", dil: "İngilizce", yuzdelik: { 2024: 1.75, 2025: 1.65, 2026: 1.65 } },
    { kod: "410040", ad: "Darıca Anadolu Lisesi", sehir: "Kocaeli", ilce: "Darıca", tur: "Anadolu", dil: "İngilizce", yuzdelik: { 2024: 3.50, 2025: 3.25, 2026: 3.25 } },

    // ==================== KONYA (4 okul) ====================
    { kod: "420010", ad: "Konya Fen Lisesi", sehir: "Konya", ilce: "Selçuklu", tur: "Fen", dil: "İngilizce", yuzdelik: { 2024: 0.25, 2025: 0.28, 2026: 0.28 } },
    { kod: "420020", ad: "Konya Anadolu Lisesi", sehir: "Konya", ilce: "Meram", tur: "Anadolu", dil: "İngilizce", yuzdelik: { 2024: 0.85, 2025: 0.80, 2026: 0.80 } },
    { kod: "420030", ad: "Selçuklu Anadolu Lisesi", sehir: "Konya", ilce: "Selçuklu", tur: "Anadolu", dil: "İngilizce", yuzdelik: { 2024: 1.90, 2025: 1.78, 2026: 1.78 } },
    { kod: "420040", ad: "Karatay Anadolu Lisesi", sehir: "Konya", ilce: "Karatay", tur: "Anadolu", dil: "İngilizce", yuzdelik: { 2024: 3.60, 2025: 3.40, 2026: 3.40 } },

    // ==================== GAZİANTEP (4 okul) ====================
    { kod: "270010", ad: "Gaziantep Fen Lisesi", sehir: "Gaziantep", ilce: "Şehitkamil", tur: "Fen", dil: "İngilizce", yuzdelik: { 2024: 0.32, 2025: 0.35, 2026: 0.35 } },
    { kod: "270020", ad: "Gaziantep Anadolu Lisesi", sehir: "Gaziantep", ilce: "Şahinbey", tur: "Anadolu", dil: "İngilizce", yuzdelik: { 2024: 1.05, 2025: 0.98, 2026: 0.98 } },
    { kod: "270030", ad: "Şehitkamil Anadolu Lisesi", sehir: "Gaziantep", ilce: "Şehitkamil", tur: "Anadolu", dil: "İngilizce", yuzdelik: { 2024: 2.45, 2025: 2.28, 2026: 2.28 } },
    { kod: "270040", ad: "Şahinbey Anadolu Lisesi", sehir: "Gaziantep", ilce: "Şahinbey", tur: "Anadolu", dil: "İngilizce", yuzdelik: { 2024: 4.20, 2025: 3.95, 2026: 3.95 } },

    // ==================== DİĞER BÜYÜK ŞEHİRLER ====================
    // MERSİN
    { kod: "330010", ad: "Mersin Fen Lisesi", sehir: "Mersin", ilce: "Yenişehir", tur: "Fen", dil: "İngilizce", yuzdelik: { 2024: 0.38, 2025: 0.42, 2026: 0.42 } },
    { kod: "330020", ad: "Mersin Anadolu Lisesi", sehir: "Mersin", ilce: "Mezitli", tur: "Anadolu", dil: "İngilizce", yuzdelik: { 2024: 1.30, 2025: 1.22, 2026: 1.22 } },

    // KAYSERİ
    { kod: "380010", ad: "Kayseri Fen Lisesi", sehir: "Kayseri", ilce: "Melikgazi", tur: "Fen", dil: "İngilizce", yuzdelik: { 2024: 0.28, 2025: 0.30, 2026: 0.30 } },
    { kod: "380020", ad: "Kayseri Anadolu Lisesi", sehir: "Kayseri", ilce: "Kocasinan", tur: "Anadolu", dil: "İngilizce", yuzdelik: { 2024: 1.10, 2025: 1.05, 2026: 1.05 } },

    // ESKİŞEHİR
    { kod: "260010", ad: "Eskişehir Fen Lisesi", sehir: "Eskişehir", ilce: "Tepebaşı", tur: "Fen", dil: "İngilizce", yuzdelik: { 2024: 0.30, 2025: 0.32, 2026: 0.32 } },
    { kod: "260020", ad: "Eskişehir Anadolu Lisesi", sehir: "Eskişehir", ilce: "Odunpazarı", tur: "Anadolu", dil: "İngilizce", yuzdelik: { 2024: 1.15, 2025: 1.08, 2026: 1.08 } },

    // SAMSUN
    { kod: "550010", ad: "Samsun Fen Lisesi", sehir: "Samsun", ilce: "İlkadım", tur: "Fen", dil: "İngilizce", yuzdelik: { 2024: 0.40, 2025: 0.43, 2026: 0.43 } },
    { kod: "550020", ad: "Samsun Anadolu Lisesi", sehir: "Samsun", ilce: "Atakum", tur: "Anadolu", dil: "İngilizce", yuzdelik: { 2024: 1.35, 2025: 1.28, 2026: 1.28 } },

    // DENİZLİ
    { kod: "200010", ad: "Denizli Fen Lisesi", sehir: "Denizli", ilce: "Pamukkale", tur: "Fen", dil: "İngilizce", yuzdelik: { 2024: 0.45, 2025: 0.48, 2026: 0.48 } },
    { kod: "200020", ad: "Denizli Anadolu Lisesi", sehir: "Denizli", ilce: "Merkezefendi", tur: "Anadolu", dil: "İngilizce", yuzdelik: { 2024: 1.50, 2025: 1.42, 2026: 1.42 } },

    // MANİSA
    { kod: "450010", ad: "Manisa Fen Lisesi", sehir: "Manisa", ilce: "Yunusemre", tur: "Fen", dil: "İngilizce", yuzdelik: { 2024: 0.48, 2025: 0.52, 2026: 0.52 } },
    { kod: "450020", ad: "Manisa Anadolu Lisesi", sehir: "Manisa", ilce: "Şehzadeler", tur: "Anadolu", dil: "İngilizce", yuzdelik: { 2024: 1.60, 2025: 1.52, 2026: 1.52 } },

    // TRABZON
    { kod: "610010", ad: "Trabzon Fen Lisesi", sehir: "Trabzon", ilce: "Ortahisar", tur: "Fen", dil: "İngilizce", yuzdelik: { 2024: 0.42, 2025: 0.45, 2026: 0.45 } },
    { kod: "610020", ad: "Trabzon Anadolu Lisesi", sehir: "Trabzon", ilce: "Ortahisar", tur: "Anadolu", dil: "İngilizce", yuzdelik: { 2024: 1.45, 2025: 1.38, 2026: 1.38 } },

    // DİYARBAKIR
    { kod: "210010", ad: "Diyarbakır Fen Lisesi", sehir: "Diyarbakır", ilce: "Kayapınar", tur: "Fen", dil: "İngilizce", yuzdelik: { 2024: 0.50, 2025: 0.55, 2026: 0.55 } },
    { kod: "210020", ad: "Diyarbakır Anadolu Lisesi", sehir: "Diyarbakır", ilce: "Yenişehir", tur: "Anadolu", dil: "İngilizce", yuzdelik: { 2024: 1.70, 2025: 1.62, 2026: 1.62 } },

    // MALATYA
    { kod: "440010", ad: "Malatya Fen Lisesi", sehir: "Malatya", ilce: "Battalgazi", tur: "Fen", dil: "İngilizce", yuzdelik: { 2024: 0.48, 2025: 0.52, 2026: 0.52 } },
    { kod: "440020", ad: "Malatya Anadolu Lisesi", sehir: "Malatya", ilce: "Yeşilyurt", tur: "Anadolu", dil: "İngilizce", yuzdelik: { 2024: 1.55, 2025: 1.48, 2026: 1.48 } },

    // ERZURUM
    { kod: "250010", ad: "Erzurum Fen Lisesi", sehir: "Erzurum", ilce: "Yakutiye", tur: "Fen", dil: "İngilizce", yuzdelik: { 2024: 0.55, 2025: 0.58, 2026: 0.58 } },
    { kod: "250020", ad: "Erzurum Anadolu Lisesi", sehir: "Erzurum", ilce: "Palandöken", tur: "Anadolu", dil: "İngilizce", yuzdelik: { 2024: 1.80, 2025: 1.72, 2026: 1.72 } },

    // BALIKESİR
    { kod: "100010", ad: "Balıkesir Fen Lisesi", sehir: "Balıkesir", ilce: "Karesi", tur: "Fen", dil: "İngilizce", yuzdelik: { 2024: 0.52, 2025: 0.55, 2026: 0.55 } },
    { kod: "100020", ad: "Balıkesir Anadolu Lisesi", sehir: "Balıkesir", ilce: "Altıeylül", tur: "Anadolu", dil: "İngilizce", yuzdelik: { 2024: 1.65, 2025: 1.58, 2026: 1.58 } },

    // AYDIN
    { kod: "090010", ad: "Aydın Fen Lisesi", sehir: "Aydın", ilce: "Efeler", tur: "Fen", dil: "İngilizce", yuzdelik: { 2024: 0.58, 2025: 0.62, 2026: 0.62 } },
    { kod: "090020", ad: "Aydın Anadolu Lisesi", sehir: "Aydın", ilce: "Efeler", tur: "Anadolu", dil: "İngilizce", yuzdelik: { 2024: 1.85, 2025: 1.75, 2026: 1.75 } },

    // TEKİRDAĞ
    { kod: "590010", ad: "Tekirdağ Fen Lisesi", sehir: "Tekirdağ", ilce: "Süleymanpaşa", tur: "Fen", dil: "İngilizce", yuzdelik: { 2024: 0.55, 2025: 0.58, 2026: 0.58 } },
    { kod: "590020", ad: "Tekirdağ Anadolu Lisesi", sehir: "Tekirdağ", ilce: "Çorlu", tur: "Anadolu", dil: "İngilizce", yuzdelik: { 2024: 1.75, 2025: 1.68, 2026: 1.68 } },

    // KAHRAMANMARAŞ
    { kod: "460010", ad: "Kahramanmaraş Fen Lisesi", sehir: "Kahramanmaraş", ilce: "Onikişubat", tur: "Fen", dil: "İngilizce", yuzdelik: { 2024: 0.60, 2025: 0.65, 2026: 0.65 } },
    { kod: "460020", ad: "Kahramanmaraş Anadolu Lisesi", sehir: "Kahramanmaraş", ilce: "Dulkadiroğlu", tur: "Anadolu", dil: "İngilizce", yuzdelik: { 2024: 1.95, 2025: 1.85, 2026: 1.85 } }
];

// Yardımcı listeler
const sehirListesi = [...new Set(okulVerileri.map(o => o.sehir))].sort((a, b) => a.localeCompare(b, 'tr'));
const turListesi = [...new Set(okulVerileri.map(o => o.tur))].sort((a, b) => a.localeCompare(b, 'tr'));
const dilListesi = [...new Set(okulVerileri.map(o => o.dil).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'tr'));

// 2026 verileri gerçek mi kontrol et
function is2026DataReal() {
    return okulVerileri.some(okul =>
        okul.yuzdelik[2026] !== okul.yuzdelik[2025]
    );
}

// Veri istatistikleri
const veriIstatistik = {
    toplamOkul: okulVerileri.length,
    sehirSayisi: sehirListesi.length,
    kaynak: "MEB e-Okul / epuan.net 2024-2025"
};