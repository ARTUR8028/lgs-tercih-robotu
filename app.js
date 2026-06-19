// =========================
// GLOBAL
// =========================
let secilenYil = 2026;
let secilenOkullar = [];
let sonFiltreSonuclari = [];

// =========================
// SAYFA YÜKLENİNCE
// =========================
document.addEventListener("DOMContentLoaded", function () {
    populateCityDropdown();
    populateTypeDropdown();
    populateLanguageDropdown();
    updateDataStats();
    updateYearStatus();
    setupEventListeners();
    resetInputFields();
    hesaplaNetler();
    tercihleriGoster();
});

// =========================
// DROPDOWN'LAR
// =========================
function populateCityDropdown() {
    const select = document.getElementById("sehir");
    if (!select) return;

    select.innerHTML = '<option value="">Tüm Şehirler</option>';

    sehirListesi.forEach((sehir) => {
        const option = document.createElement("option");
        option.value = sehir;
        option.textContent = sehir;
        select.appendChild(option);
    });
}

function populateTypeDropdown() {
    const select = document.getElementById("okulTuru");
    if (!select) return;

    select.innerHTML = '<option value="">Tüm Türler</option>';

    turListesi.forEach((tur) => {
        const option = document.createElement("option");
        option.value = tur;
        option.textContent = tur;
        select.appendChild(option);
    });
}

function populateLanguageDropdown() {
    const select = document.getElementById("yabanciDil");
    if (!select) return;

    select.innerHTML = '<option value="">Tüm Diller</option>';

    dilListesi.forEach((dil) => {
        const option = document.createElement("option");
        option.value = dil;
        option.textContent = dil;
        select.appendChild(option);
    });
}

// =========================
// VERİ İSTATİSTİKLERİ
// =========================
function updateDataStats() {
    const statsEl = document.getElementById("veriStats");
    if (statsEl && typeof veriIstatistik !== "undefined") {
        statsEl.textContent = `📊 ${veriIstatistik.toplamOkul} okul • ${veriIstatistik.sehirSayisi} il • ${veriIstatistik.kaynak}`;
    }
}

// =========================
// INPUT BAŞLANGIÇ
// =========================
function resetInputFields() {
    document.querySelectorAll(".net-table input").forEach((input) => {
        input.value = "";
    });

    const yuzdelikRange = document.getElementById("yuzdelikRange");
    const yuzdelikInput = document.getElementById("yuzdelikInput");
    const sliderDisplay = document.getElementById("sliderDisplay");

    if (yuzdelikRange) yuzdelikRange.value = 5;
    if (yuzdelikInput) yuzdelikInput.value = "5.00";
    if (sliderDisplay) sliderDisplay.textContent = "5.00";
}

// =========================
// EVENTLER
// =========================
function setupEventListeners() {
    // Yıl butonları
    document.querySelectorAll(".year-btn").forEach((btn) => {
        btn.addEventListener("click", function () {
            document.querySelectorAll(".year-btn").forEach((b) => b.classList.remove("active"));
            this.classList.add("active");
            secilenYil = parseInt(this.dataset.year, 10);
            updateYearStatus();

            // Son sonuçlar varsa yılı değiştirince tekrar hesapla
            okullariListele();
        });
    });

    // Net inputları
    document.querySelectorAll(".net-table input").forEach((input) => {
        input.addEventListener("input", hesaplaNetler);
    });

    // Slider + number sync
    const yuzdelikRange = document.getElementById("yuzdelikRange");
    const yuzdelikInput = document.getElementById("yuzdelikInput");
    const sliderDisplay = document.getElementById("sliderDisplay");

    if (yuzdelikRange && yuzdelikInput && sliderDisplay) {
        yuzdelikRange.addEventListener("input", function () {
            const val = formatPercent(this.value);
            yuzdelikInput.value = val;
            sliderDisplay.textContent = val;
        });

        yuzdelikInput.addEventListener("input", function () {
            let value = parseFloat(this.value);

            if (isNaN(value)) {
                sliderDisplay.textContent = "0.00";
                return;
            }

            if (value < 0) value = 0;
            if (value > 100) value = 100;

            this.value = value;
            yuzdelikRange.value = value;
            sliderDisplay.textContent = formatPercent(value);
        });

        yuzdelikInput.addEventListener("blur", function () {
            let value = parseFloat(this.value);
            if (isNaN(value)) value = 0;
            if (value < 0) value = 0;
            if (value > 100) value = 100;

            this.value = formatPercent(value);
            yuzdelikRange.value = value;
            sliderDisplay.textContent = formatPercent(value);
        });
    }

    // Listele
    const hesaplaBtn = document.getElementById("hesaplaBtn");
    if (hesaplaBtn) {
        hesaplaBtn.addEventListener("click", okullariListele);
    }

    // Filtre değişince otomatik listele
    ["sehir", "okulTuru", "yabanciDil"].forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.addEventListener("change", okullariListele);
    });

    // Enter ile listele
    if (yuzdelikInput) {
        yuzdelikInput.addEventListener("keypress", function (e) {
            if (e.key === "Enter") {
                okullariListele();
            }
        });
    }

    // Sonuç kartlarında "Tercihe Ekle"
    const sonuclarEl = document.getElementById("sonuclar");
    if (sonuclarEl) {
        sonuclarEl.addEventListener("click", function (e) {
            const btn = e.target.closest(".add-pref-btn");
            if (!btn) return;

            const kod = btn.dataset.kod;
            const okul = sonFiltreSonuclari.find((o) => o.kod === kod);

            if (okul) {
                okulEkle(okul);
            }
        });
    }

    // Tercih listesi aksiyonları
    const tercihListesiEl = document.getElementById("tercihListesi");
    if (tercihListesiEl) {
        tercihListesiEl.addEventListener("click", function (e) {
            const moveUpBtn = e.target.closest(".move-up");
            const moveDownBtn = e.target.closest(".move-down");
            const removeBtn = e.target.closest(".remove-pref");

            if (moveUpBtn) {
                const index = parseInt(moveUpBtn.dataset.index, 10);
                tercihYukari(index);
            }

            if (moveDownBtn) {
                const index = parseInt(moveDownBtn.dataset.index, 10);
                tercihAsagi(index);
            }

            if (removeBtn) {
                const index = parseInt(removeBtn.dataset.index, 10);
                tercihSil(index);
            }
        });
    }

    // Yazdır
    const printBtn = document.getElementById("printBtn");
    if (printBtn) {
        printBtn.addEventListener("click", function () {
            window.print();
        });
    }

    // Temizle
    const clearPrefsBtn = document.getElementById("clearPrefsBtn");
    if (clearPrefsBtn) {
        clearPrefsBtn.addEventListener("click", function () {
            secilenOkullar = [];
            tercihleriGoster();
            renderSonuclar(sonFiltreSonuclari, getYuzdelikValue());
        });
    }
}

// =========================
// YIL DURUMU
// =========================
function updateYearStatus() {
    const statusEl = document.getElementById("yearStatus");
    if (!statusEl) return;

    const is2026Real = is2026DataReal();

    if (secilenYil === 2026) {
        if (is2026Real) {
            statusEl.textContent = "✅ 2026: MEB Verileri Aktif";
            statusEl.className = "year-status success";
        } else {
            statusEl.textContent = "⚠️ 2026: 2025 verileri kullanılıyor";
            statusEl.className = "year-status warning";
        }
    } else if (secilenYil === 2025) {
        statusEl.textContent = "✅ Aktif: 2025 MEB Verileri";
        statusEl.className = "year-status success";
    } else {
        statusEl.textContent = "✅ Aktif: 2024 MEB Verileri";
        statusEl.className = "year-status success";
    }
}

// =========================
// NET HESAPLAMA
// =========================
function hesaplaNetler() {
    let toplamNet = 0;
    let toplamAgirlikli = 0;

    document.querySelectorAll(".net-table tbody tr").forEach((row) => {
        const dogruInput = row.querySelector(".dogru");
        const yanlisInput = row.querySelector(".yanlis");

        let dogru = parseFloat(dogruInput.value) || 0;
        let yanlis = parseFloat(yanlisInput.value) || 0;

        const katsayi = parseInt(row.dataset.katsayi, 10);
        const maxSoru = parseInt(row.dataset.max, 10);

        // sınırla
        if (dogru < 0) dogru = 0;
        if (yanlis < 0) yanlis = 0;
        if (dogru > maxSoru) dogru = maxSoru;
        if (yanlis > maxSoru) yanlis = maxSoru;

        // doğru + yanlış toplamı sınırı
        if (dogru + yanlis > maxSoru) {
            yanlis = maxSoru - dogru;
            if (yanlis < 0) yanlis = 0;
        }

        dogruInput.value = dogru || "";
        yanlisInput.value = yanlis || "";

        const net = dogru - (yanlis / 3);
        const agirlikli = net * katsayi;

        row.querySelector(".net").textContent = net.toFixed(2);
        row.querySelector(".agirlikli").textContent = agirlikli.toFixed(2);

        toplamNet += net;
        toplamAgirlikli += agirlikli;
    });

    document.getElementById("toplamNet").textContent = toplamNet.toFixed(2);
    document.getElementById("toplamAgirlikli").textContent = toplamAgirlikli.toFixed(2);

    const lgsPuan = (toplamAgirlikli / 270) * 500;
    document.getElementById("lgsPuan").textContent = lgsPuan.toFixed(2);
}

// =========================
// YÜZDELİK OKUMA
// =========================
function getYuzdelikValue() {
    const input = document.getElementById("yuzdelikInput");
    let value = parseFloat(input.value);

    if (isNaN(value)) value = 0;
    if (value < 0) value = 0;
    if (value > 100) value = 100;

    return value;
}

function formatPercent(value) {
    const num = parseFloat(value);
    if (isNaN(num)) return "0.00";
    return num.toFixed(2);
}

// =========================
// OKULLARI LİSTELE
// =========================
function okullariListele() {
    const yuzdelik = getYuzdelikValue();
    const sehir = document.getElementById("sehir").value;
    const okulTuru = document.getElementById("okulTuru").value;
    const yabanciDil = document.getElementById("yabanciDil").value;

    let filtrelenmisOkullar = okulVerileri.filter((okul) => {
        if (sehir && okul.sehir !== sehir) return false;
        if (okulTuru && okul.tur !== okulTuru) return false;
        if (yabanciDil && okul.dil !== yabanciDil) return false;
        return true;
    });

    filtrelenmisOkullar = filtrelenmisOkullar.map((okul) => {
        const tabanYuzdelik = okul.yuzdelik[secilenYil] ?? okul.yuzdelik[2025];
        const fark = tabanYuzdelik - yuzdelik;

        let durum = "uygun";
        if (fark <= -0.10) {
            durum = "riskli";
        } else if (fark < 0.10) {
            durum = "sinirda";
        } else {
            durum = "uygun";
        }

        return {
            ...okul,
            tabanYuzdelik,
            fark,
            durum
        };
    });

    // düşük yüzdelik = daha zor okul, yukarıda görünsün
    filtrelenmisOkullar.sort((a, b) => a.tabanYuzdelik - b.tabanYuzdelik);

    sonFiltreSonuclari = filtrelenmisOkullar;
    renderSonuclar(filtrelenmisOkullar, yuzdelik);
}

// =========================
// SONUÇLARI GÖSTER
// =========================
function renderSonuclar(okullar, yuzdelik) {
    const container = document.getElementById("sonuclar");
    const sayiEl = document.getElementById("okulSayisi");

    if (!container || !sayiEl) return;

    sayiEl.textContent = okullar.length;

    if (!okullar.length) {
        container.innerHTML = '<p class="empty-state">Seçilen kriterlere uygun okul bulunamadı.</p>';
        return;
    }

    let html = "";

    okullar.forEach((okul, index) => {
        const farkStr = okul.fark >= 0 ? `+${okul.fark.toFixed(2)}` : okul.fark.toFixed(2);

        const durumText =
            okul.durum === "uygun" ? "Uygun" :
            okul.durum === "sinirda" ? "Sınırda" :
            "Riskli";

        const farkClass =
            okul.fark >= 0.10 ? "positive" :
            okul.fark < 0 ? "negative" :
            "neutral";

        const zatenEkli = secilenOkullar.some((o) => o.kod === okul.kod);
        const btnText = zatenEkli ? "✅ Eklendi" : "➕ Tercihe Ekle";

        html += `
            <div class="okul-card ${okul.durum}">
                <div class="okul-header">
                    <span class="okul-ad">${index + 1}. ${okul.ad}</span>
                    <span class="okul-kod">${okul.kod}</span>
                </div>

                <div class="okul-detay">
                    <span>🏙️ ${okul.sehir}${okul.ilce ? " / " + okul.ilce : ""}</span>
                    <span>🏫 ${okul.tur}</span>
                    ${okul.dil ? `<span>🌐 ${okul.dil}</span>` : ""}
                </div>

                <div class="okul-stats">
                    <div class="stat-item">
                        <span class="stat-label">Taban %</span>
                        <span class="stat-value">${okul.tabanYuzdelik.toFixed(2)}</span>
                    </div>

                    <div class="stat-item">
                        <span class="stat-label">Fark</span>
                        <span class="stat-value ${farkClass}">${farkStr}</span>
                    </div>

                    <div class="stat-item">
                        <span class="stat-label">Durum</span>
                        <span class="durum-badge ${okul.durum}">${durumText}</span>
                    </div>
                </div>

                <div class="card-actions">
                    <button
                        type="button"
                        class="add-pref-btn"
                        data-kod="${okul.kod}"
                        ${zatenEkli ? "disabled" : ""}
                    >
                        ${btnText}
                    </button>
                </div>
            </div>
        `;
    });

    container.innerHTML = html;
}

// =========================
// TERCİH EKLE / LİSTE
// =========================
function okulEkle(okul) {
    if (secilenOkullar.length >= 10) {
        alert("En fazla 10 tercih yapabilirsiniz!");
        return;
    }

    if (secilenOkullar.some((o) => o.kod === okul.kod)) {
        alert("Bu okul zaten tercih listesinde.");
        return;
    }

    secilenOkullar.push(okul);
    tercihleriGoster();
    renderSonuclar(sonFiltreSonuclari, getYuzdelikValue());
}

function tercihleriGoster() {
    const liste = document.getElementById("tercihListesi");
    const tercihSayisi = document.getElementById("tercihSayisi");

    if (!liste || !tercihSayisi) return;

    tercihSayisi.textContent = secilenOkullar.length;

    if (!secilenOkullar.length) {
        liste.innerHTML = '<p class="empty-state">Henüz tercih eklenmedi.</p>';
        return;
    }

    let html = "";

    secilenOkullar.forEach((okul, index) => {
        html += `
            <div class="pref-card">
                <div class="pref-card-left">
                    <div class="pref-title">${index + 1}. ${okul.ad}</div>
                    <div class="pref-sub">
                        ${okul.sehir}${okul.ilce ? " / " + okul.ilce : ""} • ${okul.tur}${okul.dil ? " • " + okul.dil : ""}
                    </div>
                </div>

                <div class="pref-actions">
                    <button type="button" class="pref-btn move-up" data-index="${index}" ${index === 0 ? "disabled" : ""}>↑</button>
                    <button type="button" class="pref-btn move-down" data-index="${index}" ${index === secilenOkullar.length - 1 ? "disabled" : ""}>↓</button>
                    <button type="button" class="pref-btn remove remove-pref" data-index="${index}">Sil</button>
                </div>
            </div>
        `;
    });

    liste.innerHTML = html;
}

function tercihYukari(index) {
    if (index <= 0) return;
    [secilenOkullar[index - 1], secilenOkullar[index]] = [secilenOkullar[index], secilenOkullar[index - 1]];
    tercihleriGoster();
}

function tercihAsagi(index) {
    if (index >= secilenOkullar.length - 1) return;
    [secilenOkullar[index + 1], secilenOkullar[index]] = [secilenOkullar[index], secilenOkullar[index + 1]];
    tercihleriGoster();
}

function tercihSil(index) {
    secilenOkullar.splice(index, 1);
    tercihleriGoster();
    renderSonuclar(sonFiltreSonuclari, getYuzdelikValue());
}