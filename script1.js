// ==================== ARAMA FONKSİYONU ====================
const tarifler = [
    { ad: "Patates Kızartması", link: "x.patateskizartmasi.html" },
    { ad: "Mini Pizzalar", link: "x.minipizzalar.html" },
    { ad: "Soğan Halkası", link: "x.soganhalkasi.html" },
    { ad: "Kabak Mücver", link: "x.kabakmücver.html" },
    { ad: "Havuç Tarator", link: "x.havuctarator.html" },
    { ad: "Mercimek Köftesi", link: "x.mercimekkoftesi.html" },
    { ad: "Tuzlu Çörek", link: "x.tuzlucorek.html" },
    { ad: "Akdeniz Tostu", link: "x.akdeniztost.html" },
    { ad: "Simit Sandviç", link: "x.simitsandvic.html" },
    { ad: "Pişi", link: "x.pisi.html" },
    { ad: "Patates Kroket", link: "x.patateskroket.html" },
    { ad: "Etsiz Çiğ Köfte", link: "x.etsizcigkofte.html" },
    { ad: "Patates Cips", link: "x.patatescips.html" },
    { ad: "Peynirli Kabak Sandal", link: "x.peynirlikabaksandal.html" },
    { ad: "Patates Püresi", link: "x.patatespüresi.html" },
    { ad: "Ton Balıklı Salata", link: "x.tonbaliklisalata.html" },
    { ad: "Avokadolu Tam Buğday Tost", link: "x.avokadolutambugdaytost.html" },
    { ad: "Tam Buğdaylı Sebzeli Makarna", link: "x.tambugdaylisebzelimakarna.html" },
    { ad: "Zeytinyağlı Brokoli Salatası", link: "x.zeytinyaglibrokolisalatasi.html" },
    { ad: "Sebzeli Omlet", link: "x.sebzeliomlet.html" },
    { ad: "Meyveli Yulaf Lapası", link: "x.meyveliyulaflapasi.html" },
    { ad: "Yoğurtlu Semizotu Salatası", link: "x.yogurtlusemizotusalatasi.html" },
    { ad: "Zerdeçallı Sebze Çorbası", link: "x.zerdecallisebzecorbasi.html" },
    { ad: "Zeytinyağlı Enginar", link: "x.zeytinyaglienginar.html" },
    { ad: "Fırın Buharında Pişmiş Somon", link: "x.somon.html" },
    { ad: "Tavuk Yahnisi", link: "x.tavukyahnisi.html" },
    { ad: "Kağıtta Palamut Kebabı", link: "x.palamut.html" },
    { ad: "Glutensiz Kek", link: "x.glutensizkek.html" },
    { ad: "Fit Poğaça", link: "x.fitpogaca.html" },
    { ad: "Menemen", link: "x.menemen.html" },
    { ad: "Patatesli Gözleme", link: "x.patatesligozleme.html" },
    { ad: "Krep", link: "x.krep.html" },
    { ad: "Serpme Börek", link: "x.serpmeborek.html" },
    { ad: "Pankek", link: "x.pankek.html" },
    { ad: "Mıhlama", link: "x.mihlama.html" },
    { ad: "Paçanga Böreği", link: "x.pacangaboregi.html" },
    { ad: "Omlet", link: "x.omlet.html" },
    { ad: "Milföy", link: "x.milföy.html" },
    { ad: "Pamuk Poğaça", link: "x.pamukpogaca.html" },
    { ad: "Fırında Ekmek Pizza", link: "x.firindaekmekpizza.html" },
    { ad: "Kıymalı Börek", link: "x.kiymaliborek.html" },
    { ad: "Yoğurtlu Yuvalama Çorbası", link: "x.yogurtluyuvalamacorbasi.html" },
    { ad: "Mercimek Çorbası", link: "x.mercimekcorbasi.html" },
    { ad: "Domates Çorbası", link: "x.domatescorbasi.html" },
    { ad: "Ezogelin Çorbası", link: "x.ezogelincorbasi.html" },
    { ad: "Yayla Çorbası", link: "x.yaylacorbasi.html" },
    { ad: "Yoğurtlu Tarhana Çorbası", link: "x.yogurtlutarhanacorbasi.html" },
    { ad: "Kellepaça Çorbası", link: "x.kellepacacorbasi.html" },
    { ad: "Düğün Çorbası", link: "x.dügüncorbasi.html" },
    { ad: "İşkembe Çorbası", link: "x.iskembecorbasi.html" },
    { ad: "Un Çorbası", link: "x.uncorbasi.html" },
    { ad: "Beyran Çorbası", link: "x.beyrancorbasi.html" },
    { ad: "Sebze Çorbası", link: "x.sebzecorbasi.html" },
    { ad: "Mahluta Çorbası", link: "x.mahlutacorbasi.html" },
    { ad: "Ayran Aşı Çorbası", link: "x.ayranasicorbasi.html" },
    { ad: "Arpa Şehriye Çorbası", link: "x.arpasehriyecorbasi.html" },
    { ad: "İçli Köfte", link: "x.iclikofte.html" },
    { ad: "Çökertme Kebabı", link: "x.cokertmekebabi.html" },
    { ad: "Ali Nazik Kebabı", link: "x.alinazikkebabi.html" },
    { ad: "İskender", link: "x.iskender.html" },
    { ad: "Cağ Kebabı", link: "x.cagkebabi.html" },
    { ad: "Lahmacun", link: "x.lahmacun.html" },
    { ad: "Yörük Kebabı", link: "x.yorukkebabi.html" },
    { ad: "Frigya Biber Dolması", link: "x.frigyabiberdolmasi.html" },
    { ad: "Simit Kebabı", link: "x.simitkebabi.html" },
    { ad: "Alanya Bohçası", link: "x.alanyabohcasi.html" },
    { ad: "Laba Dolması", link: "x.labadolmasi.html" },
    { ad: "Patlıcan Kebabı", link: "x.patlicankebabi.html" },
    { ad: "Enginarlı Girit Kebabı", link: "x.enginarligiritkebabi.html" },
    { ad: "Mantı", link: "x.manti.html" },
    { ad: "Zeytinyağlı Yaprak Sarma", link: "x.zeytinyagliyapraksarma.html" },
    { ad: "Fıstıklı Kadayıf", link: "x.fistiklikadayif.html" },
    { ad: "Magnolia", link: "x.magnolia.html" },
    { ad: "Arap Kadayıfı", link: "x.arapkadayifi.html" },
    { ad: "Şöbiyet Tatlısı", link: "x.sobiyet.html" },
    { ad: "Cillincop Tahinli Un Helvası", link: "x.cillincop.html" },
    { ad: "Kabak Tatlısı", link: "x.kabaktatlisi.html" },
    { ad: "Babata Keki", link: "x.babatakeki.html" },
    { ad: "Baklava", link: "x.baklava.html" },
    { ad: "Sütlaç", link: "x.sutlac.html" },
    { ad: "Bülbül Yuvası Tatlısı", link: "x.bulbulyuvasitatlisi.html" },
    { ad: "Kazandibi", link: "x.kazandibi.html" },
    { ad: "Ağlayan Pasta", link: "x.aglayanpasta.html" },
    { ad: "Sufle", link: "x.sufle.html" },
    { ad: "Muhallebili Kadayıf", link: "x.muhallebilikadayif.html" },
    { ad: "Waffle", link: "x.waffle.html" },
    { ad: "Limonata", link: "x.limonata.html" },
    { ad: "Soğuk Kahve", link: "x.sogukkahve.html" },
    { ad: "Çilekli Smoothie", link: "x.cileklismoothie.html" },
    { ad: "Sıcak Çikolata", link: "x.sicakcikolata.html" },
    { ad: "Karpuzlu Naneli Soğuk İçecek", link: "x.karpuzlunanelisogukicecek.html" },
    { ad: "Vişne Kompostosu", link: "x.visnekompostosu.html" },
    { ad: "Çilekli Hibiskus Soğuk Çay", link: "x.hibiskus.html" },
    { ad: "Cool Lime", link: "x.coollime.html" },
    { ad: "Karpuz Frozen", link: "x.karpuzfrozen.html" },
    { ad: "Bubble Tea", link: "x.bubbletea.html" },
    { ad: "Salep", link: "x.salep.html" },
    { ad: "Çilekli Milkshake", link: "x.cileklimilkshake.html" },
    { ad: "Kakaolu Süt", link: "x.kakaolusut.html" },
    { ad: "Frappe", link: "x.frappe.html" },
    { ad: "Kızılcık Şerbeti", link: "x.kizilcikserbeti.html" },
];

function normalize(str) {
    return str
        .toLocaleLowerCase('tr-TR') // Türkçe küçük harf dönüştürme
        .normalize("NFD")           // Unicode ayrıştırma
        .replace(/[\u0300-\u036f]/g, "");  // Diakritikleri temizle
}

aramaKutusu.addEventListener("input", function () {
    const deger = this.value;
    sonucListesi.innerHTML = "";

    if (deger.length < 2) {
        sonucListesi.style.display = "none";
        return;
    }

    const eslesenler = tarifler.filter(t => normalize(t.ad).includes(normalize(deger)));

    if (eslesenler.length > 0) {
        eslesenler.forEach(t => {
            const li = document.createElement("li");
            li.textContent = t.ad;
            li.addEventListener("click", () => {
                window.location.href = t.link;
            });
            sonucListesi.appendChild(li);
        });
        sonucListesi.style.display = "block";
    } else {
        sonucListesi.style.display = "none";
    }
});

