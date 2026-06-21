document.addEventListener("DOMContentLoaded", () => {
    const toggleBtn = document.getElementById("chatbot-toggle");
    const chatbotContainer = document.getElementById("chatbot-container");
    const closeBtn = document.getElementById("chatbot-close");
    const sendBtn = document.getElementById("chatbot-send");
    const input = document.getElementById("chatbot-input");
    const messages = document.getElementById("chatbot-messages");
  
    let firstOpen = true;
  
    toggleBtn.addEventListener("click", () => {
      chatbotContainer.classList.toggle("hidden");
  
      if (!chatbotContainer.classList.contains("hidden") && firstOpen) {
        addMessage("Asistan", "👋 Merhaba, hoşgeldiniz! Malzeme yazarak tarif önerisi alabilirsiniz.");
        firstOpen = false;
      }
    });
  
    closeBtn.addEventListener("click", () => {
      chatbotContainer.classList.add("hidden");
    });
  
    sendBtn.addEventListener("click", handleInput);
    input.addEventListener("keypress", (e) => {
      if (e.key === "Enter") handleInput();
    });
  
    function handleInput() {
      const userInput = input.value.trim();
      if (!userInput) return;
  
      addMessage("Siz", userInput);
      input.value = "";
  
      const malzemeler = userInput.toLowerCase().split(/[ ,]+/);
      let tarifler = [];
  

      if (malzemeler.includes("diyet")) {
        tarifler.push({ isim: "Diyet Yemekleri", link: "diyetyemekleri.html", diyet: true });
      }
      if (malzemeler.includes("patates") ) {
        tarifler.push({ isim: "Patates Kızartması", link: "x.patateskizartmasi.html" });
      }
      if (malzemeler.includes("un") || malzemeler.includes("kuru maya") || malzemeler.includes("sucuk") || malzemeler.includes("kaşar peyniri") ) {
        tarifler.push({ isim: "Mini Pizzalar", link: "x.minipizzalar.html" });
      }
      if (malzemeler.includes("soğan") || malzemeler.includes("un") || malzemeler.includes("mısır unu") || malzemeler.includes("galeta unu") ) {
        tarifler.push({ isim: "Soğan Halkası", link: "x.soganhalkasi.html" });
      }
      if (malzemeler.includes("kabak") || malzemeler.includes("yumurta") || malzemeler.includes("dereotu") || malzemeler.includes("taze soğan") ) {
        tarifler.push({ isim: "Kabak Mücver", link: "x.kabakmücver.html" });
      }
      if (malzemeler.includes("havuç") || malzemeler.includes("yoğurt") || malzemeler.includes("sarımsak") ) {
        tarifler.push({ isim: "Havuç Tarator", link: "x.havuctarator.html" });
      }
      if (malzemeler.includes("mercimek") || malzemeler.includes("ince bulgur") || malzemeler.includes("maydanoz") || malzemeler.includes("soğan") ) {
        tarifler.push({ isim: "Mercimek Köftesi", link: "x.mercimekkoftesi.html" });
      }
      if (malzemeler.includes("un") || malzemeler.includes("maya") || malzemeler.includes("yoğurt") || malzemeler.includes("çörek otu") ) {
        tarifler.push({ isim: "Tuzlu Çörek", link: "x.tuzlucorek.html" });
      }
      if (malzemeler.includes("ekmek") || malzemeler.includes("domates") || malzemeler.includes("salatalık") || malzemeler.includes("peynir") ) {
        tarifler.push({ isim: "Akdeniz Tostu", link: "x.akdeniztost.html" });
      }
      if (malzemeler.includes("simit") || malzemeler.includes("domates") || malzemeler.includes("salatalık") || malzemeler.includes("peynir") || malzemeler.includes("sucuk") || malzemeler.includes("marul") ) {
        tarifler.push({ isim: "Simit Sandviç", link: "x.simitsandvic.html" });
      }
      if (malzemeler.includes("yoğurt") || malzemeler.includes("un") || malzemeler.includes("yumurta") ) {
        tarifler.push({ isim: "Pişi", link: "x.pisi.html" });
      }
      if (malzemeler.includes("patates") || malzemeler.includes("galeta unu") || malzemeler.includes("kaşar peyniri") || malzemeler.includes("yumurta") ) {
        tarifler.push({ isim: "Patates Kroket", link: "x.patateskroket.html" });
      }
      if (malzemeler.includes("ince bulgur") || malzemeler.includes("domates salçası") || malzemeler.includes("taze soğan") || malzemeler.includes("maydanoz") ) {
        tarifler.push({ isim: "Etsiz Çiğ Köfte", link: "x.etsizcigkofte.html" });
      }
      if (malzemeler.includes("patates") ) {
        tarifler.push({ isim: "Patates Cipsi", link: "x.patatescips.html" });
      }
      if (malzemeler.includes("kabak") || malzemeler.includes("peynir") || malzemeler.includes("kaşar peyniri") ) {
        tarifler.push({ isim: "Peynirli Kabak Sandal", link: "x.peynirlikabaksandal.html" });
      }
      if (malzemeler.includes("patates") || malzemeler.includes("tereyağı") || malzemeler.includes("muskat") || malzemeler.includes("süt") ) {
        tarifler.push({ isim: "Patates Püresi", link: "x.patatespüresi.html" });
      }
      if (malzemeler.includes("tonbalık") || malzemeler.includes("ton balık") || malzemeler.includes("soğan") || malzemeler.includes("salatalık") || malzemeler.includes("domates") ) {
        tarifler.push({ isim: "Tonbalıklı Salata", link: "x.tonbaliklisalata.html" });
      }
      if (malzemeler.includes("ekmek") || malzemeler.includes("tam buğday ekmek") || malzemeler.includes("avokado") || malzemeler.includes("peynir") ) {
        tarifler.push({ isim: "Avokadolu Tam Buğday Tost", link: "x.avokadolutambugdaytost.html" });
      }
      if (malzemeler.includes("makarna") || malzemeler.includes("kabak") || malzemeler.includes("havuç") || malzemeler.includes("kırmızı biber") || malzemeler.includes("bezelye") ) {
        tarifler.push({ isim: "Tam Buğdaylı Sebzeli Makarna", link: "x.tambugdaylisebzelimakarna.html" });
      }
      if (malzemeler.includes("brokoli") || malzemeler.includes("havuç") || malzemeler.includes("kekik") ) {
        tarifler.push({ isim: "Zeytinyağlı Brokoli Salatası", link: "x.zeytinyaglibrokolisalatasi.html" });
      }
      if (malzemeler.includes("yumurta") || malzemeler.includes("domates") || malzemeler.includes("yeşil biber") || malzemeler.includes("kırmızı biber") || malzemeler.includes("peynir") ) {
        tarifler.push({ isim: "Sebzeli Omlet", link: "x.sebzeliomlet.html" });
      }
      if (malzemeler.includes("yulaf") || malzemeler.includes("süt") || malzemeler.includes("muz")  || malzemeler.includes("yaban mersini ")) {
        tarifler.push({ isim: "Meyveli Yulaf Lapası", link: "x.meyveliyulaflapasi.html" });
      }
      if (malzemeler.includes("yoğurt") || malzemeler.includes("semizotu ") || malzemeler.includes("sarımsak ") ) {
        tarifler.push({ isim: "Yoğurtlu Semizotu Salatası", link: "x.yogurtlusemizotusalatasi.html" });
      }
      if (malzemeler.includes("zerdeçal") || malzemeler.includes("bezelye") || malzemeler.includes("kabak") || malzemeler.includes("patates") || malzemeler.includes("havuç") || malzemeler.includes("soğan")  ) {
        tarifler.push({ isim: "Zerdeçallı Sebze Çorbası", link: "x.zerdecallisebzecorbasi.html" });
      }
      if (malzemeler.includes("enginar") || malzemeler.includes("soğan")) {
        tarifler.push({ isim: "Zeytinyağlı Enginar", link: "x.zeytinyaglienginar.html" });
      }
      if (malzemeler.includes("somon") ) {
        tarifler.push({ isim: "Fırın Buharında Pişmiş Somon", link: "x.somon.html" });
      }
      if (malzemeler.includes("tavuk") || malzemeler.includes("soğan") ) {
        tarifler.push({ isim: "Tavuk Yahnisi", link: "x.tavukyahnisi.html" });
      }
      if (malzemeler.includes("palamut") ) {
        tarifler.push({ isim: "Kağıtta Palamut Kebabı", link: "x.palamut.html" });
      }
      if (malzemeler.includes("toz şeker") || malzemeler.includes("süt") || malzemeler.includes("yumurta") || malzemeler.includes("kakao")) {
        tarifler.push({ isim: "Glutensiz Kakaolu Kek", link: "x.glutensizkek.html" });
      }
      if (malzemeler.includes("yoğurt") || malzemeler.includes("un") || malzemeler.includes("yumurta") ) {
        tarifler.push({ isim: "Fit Poğaça", link: "x.fitpogaca.html" });
      }
      if (malzemeler.includes("domates") || malzemeler.includes("yeşil biber") || malzemeler.includes("yumurta") ) {
        tarifler.push({ isim: "Menemen", link: "x.menemen.html" });
      }
      if (malzemeler.includes("patates") || malzemeler.includes("un")  ) {
        tarifler.push({ isim: "Patatesli Gözleme", link: "x.patatesligozleme.html" });
      }
      if (malzemeler.includes("süt") || malzemeler.includes("un") || malzemeler.includes("yumurta") ) {
        tarifler.push({ isim: "Krep", link: "x.krep.html" });
      }
      if (malzemeler.includes("süt") || malzemeler.includes("yufka") || malzemeler.includes("peynir") ) {
        tarifler.push({ isim: "Serpme Börek", link: "x.serpmeborek.html" });
      }
      if (malzemeler.includes("süt") || malzemeler.includes("toz şeker") || malzemeler.includes("yumurta") || malzemeler.includes("un") ) {
        tarifler.push({ isim: "Pankek", link: "x.pankek.html" });
      }
      if (malzemeler.includes("tereyağı") || malzemeler.includes("mısır unu") || malzemeler.includes("çeçil peyniri") ) {
        tarifler.push({ isim: "Mıhlama", link: "x.mihlama.html" });
      }
      if (malzemeler.includes("yufka") || malzemeler.includes("peynir") || malzemeler.includes("pastırma") ) {
        tarifler.push({ isim: "Paçanga Böreği", link: "x.pacangaboregi.html" });
      }
      if (malzemeler.includes("yumurta") ) {
        tarifler.push({ isim: "Omlet", link: "x.omlet.html" });
      }
      if (malzemeler.includes("milföy hamuru") || malzemeler.includes("peynir") ) {
        tarifler.push({ isim: "Milföy", link: "x.milföy.html" });
      }
      if (malzemeler.includes("süt") || malzemeler.includes("un") || malzemeler.includes("yaş maya") ) {
        tarifler.push({ isim: "Pamuk Poğaça", link: "x.pamukpogaca.html" });
      }
      if (malzemeler.includes("ekmek") || malzemeler.includes("kaşar peyniri")  ) {
        tarifler.push({ isim: "Fırında Ekmek Pizza", link: "x.firindaekmekpizza.html" });
      }
      if (malzemeler.includes("kıyma") || malzemeler.includes("yufka")  ) {
        tarifler.push({ isim: "Kıymalı Börek", link: "x.kiymaliborek.html" });
      }
      if (malzemeler.includes("ince bulgur") || malzemeler.includes("yoğurt")  ) {
        tarifler.push({ isim: "Yoğurtlu Yuvalama Çorbası", link: "x.yogurtluyuvalamacorbasi.html" });
      }
      if (malzemeler.includes("mercimek") || malzemeler.includes("kırmızı mercimek") ) {
        tarifler.push({ isim: "Mercimek Çorbası", link: "x.mercimekcorbasi.html" });
      }
      if (malzemeler.includes("domates") ) {
        tarifler.push({ isim: "Domates Çorbası", link: "x.domatescorbasi.html" });
      }
      if (malzemeler.includes("mercimek") || malzemeler.includes("kırmızı mercimek") || malzemeler.includes("bulgur") ) {
        tarifler.push({ isim: "Ezogelin Çorbası", link: "x.ezogelincorbasi.html" });
      }
      if (malzemeler.includes("yoğurt") || malzemeler.includes("pirinç") || malzemeler.includes("nohut ") ) {
        tarifler.push({ isim: "Yayla Çorbası", link: "x.yaylacorbasi.html" });
      }
      if (malzemeler.includes("yoğurt") || malzemeler.includes("tarhana")  ) {
        tarifler.push({ isim: "Yoğurtlu Tarhana Çorbası", link: "x.yogurtlutarhanacorbasi.html" });
      }
      if (malzemeler.includes("kelle") || malzemeler.includes("paça")  ) {
        tarifler.push({ isim: "Kelle Paça Çorbası", link: "x.kellepacacorbasi.html" });
      }
      if (malzemeler.includes("tavuk") || malzemeler.includes("yoğurt") ) {
        tarifler.push({ isim: "Düğün Çorbası", link: "x.dügüncorbasi.html" });
      }
      if (malzemeler.includes("işkembe") || malzemeler.includes("et suyu") ) {
        tarifler.push({ isim: "İşkembe Çorbası", link: "x.iskembecorbasi.html" });
      }
      if (malzemeler.includes("un") || malzemeler.includes("tavuk suyu")  ) {
        tarifler.push({ isim: "Un Çorbası", link: "x.uncorbasi.html" });
      }
      if (malzemeler.includes("kuzu eti") || malzemeler.includes("pirinç")  ) {
        tarifler.push({ isim: "Beyran Çorbası", link: "x.beyrancorbasi.html" });
      }
      if (malzemeler.includes("havuç") || malzemeler.includes("patates") || malzemeler.includes("kabak") || malzemeler.includes("soğan") || malzemeler.includes("nohut ") ) {
        tarifler.push({ isim: "Sebze Çorbası", link: "x.sebzecorbasi.html" });
      }
      if (malzemeler.includes("tavuk suyu")  ) {
        tarifler.push({ isim: "Mahluta Çorbası", link: "x.mahlutacorbasi.html" });
      }
      if (malzemeler.includes("yoğurt") || malzemeler.includes("aşurelik buğday") ) {
        tarifler.push({ isim: "Ayran Aşı Çorbası", link: "x.ayranasicorbasi.html" });
      }
      if (malzemeler.includes("arpa şehriye") || malzemeler.includes("şehriye")  ) {
        tarifler.push({ isim: "Arpa Şehriye Çorbası", link: "x.arpasehriyecorbasi.html" });
      }
      if (malzemeler.includes("ince bulgur") || malzemeler.includes("kıyma")  ) {
        tarifler.push({ isim: "İçli Köfte", link: "x.iclikofte.html" });
      }
      if (malzemeler.includes("kuzu eti") || malzemeler.includes("patates")  ) {
        tarifler.push({ isim: "Çökertme Kebabı", link: "x.cokertmekebabi.html" });
      }
      if (malzemeler.includes("yoğurt") || malzemeler.includes("kuzu eti") || malzemeler.includes("patlıcan") ) {
        tarifler.push({ isim: "Ali Nazik", link: "x.alinazikkebabi.html" });
      }
      if (malzemeler.includes("yoğurt") || malzemeler.includes("kuzu eti") || malzemeler.includes("tereyağı")  || malzemeler.includes("ekmek") ) {
        tarifler.push({ isim: "İskender", link: "x.iskender.html" });
      }
      if (malzemeler.includes("kuzu eti")  ) {
        tarifler.push({ isim: "Cağ Kebabı", link: "x.cagkebabi.html" });
      }
      if (malzemeler.includes("kıyma")  ) {
        tarifler.push({ isim: "Lahmacun", link: "x.lahmacun.html" });
      }
      if (malzemeler.includes("kuzu eti") ) {
        tarifler.push({ isim: "Yörük Kebabı", link: "x.yorukkebabi.html" });
      }
      if (malzemeler.includes("pirinç") || malzemeler.includes("biber") || malzemeler.includes("kıyma") ) {
        tarifler.push({ isim: "Frigya Biber Dolması", link: "x.frigyabiberdolmasi.html" });
      }
      if (malzemeler.includes("kıyma") ) {
        tarifler.push({ isim: "Simit Kebabı", link: "x.simitkebabi.html" });
      }
      if (malzemeler.includes("yufka") || malzemeler.includes("kıyma")  ) {
        tarifler.push({ isim: "Alanya Bohçası", link: "x.alanyabohcasi.html" });
      }
      if (malzemeler.includes("kaburga ") || malzemeler.includes("kıyma") || malzemeler.includes("pirinç") ) {
        tarifler.push({ isim: "Laba Dolması", link: "x.labadolmasi.html" });
      }
      if (malzemeler.includes("patlıcan") || malzemeler.includes("kıyma")  ) {
        tarifler.push({ isim: "Patlıcan Kebabı", link: "x.patlicankebabi.html" });
      }
      if (malzemeler.includes("enginar") || malzemeler.includes("patates ") ) {
        tarifler.push({ isim: "Enginarlı Girit Kebabı", link: "x.enginarligiritkebabi.html" });
      }
      if (malzemeler.includes("yoğurt") || malzemeler.includes("un") || malzemeler.includes("kıyma") ) {
        tarifler.push({ isim: "Mantı", link: "x.manti.html" });
      }
      if (malzemeler.includes("asma yaprağı") || malzemeler.includes("pirinç") || malzemeler.includes("zeytinyağı") ) {
        tarifler.push({ isim: "Zeytinyağlı Yaprak Sarma", link: "x.zeytinyagliyapraksarma.html" });
      }
      if (malzemeler.includes("kadayıf") || malzemeler.includes("fıstık") || malzemeler.includes("tereyağı") ) {
        tarifler.push({ isim: "Fıstıklı Kadayıf", link: "x.fistiklikadayif.html" });
      }
      if (malzemeler.includes("süt") || malzemeler.includes("un") || malzemeler.includes("nişasta")  || malzemeler.includes("toz şeker") || malzemeler.includes("krema") || malzemeler.includes("bisküvi") || malzemeler.includes("muz") || malzemeler.includes("çilek") ) {
        tarifler.push({ isim: "Magnolia", link: "x.magnolia.html" });
      }
      if (malzemeler.includes("kuru maya") || malzemeler.includes("un") || malzemeler.includes("ceviz") ) {
        tarifler.push({ isim: "Arap Kadayıfı", link: "x.arapkadayifi.html" });
      }
      if (malzemeler.includes("yufka") || malzemeler.includes("fıstık") || malzemeler.includes("irmik") ) {
        tarifler.push({ isim: "Şöbiyet Tatlısı", link: "x.sobiyet.html" });
      }
      if (malzemeler.includes("tahin") || malzemeler.includes("un") || malzemeler.includes("badem") ) {
        tarifler.push({ isim: "Cillincop Tahinli Un Helvası", link: "x.cillincop.html" });
      }
      if (malzemeler.includes("balkabağı") || malzemeler.includes("tahin")) {
        tarifler.push({ isim: "Kabak Tatlısı", link: "x.kabaktatlisi.html" });
      }
      if (malzemeler.includes("toz şeker") || malzemeler.includes("un") || malzemeler.includes("yumurta") || malzemeler.includes("süt") || malzemeler.includes("tahin") ) {
        tarifler.push({ isim: "Babata Keki", link: "x.babatakeki.html" });
      }
      if (malzemeler.includes("yufka") || malzemeler.includes("fıstık")  ) {
        tarifler.push({ isim: "Baklava", link: "x.baklava.html" });
      }
      if (malzemeler.includes("süt") || malzemeler.includes("pirinç") || malzemeler.includes("nişasta") || malzemeler.includes("toz şeker") ) {
        tarifler.push({ isim: "Sütlaç", link: "x.sutlac.html" });
      }
      if (malzemeler.includes("yoğurt") || malzemeler.includes("un") || malzemeler.includes("fıstık") || malzemeler.includes("irmik")  ) {
        tarifler.push({ isim: "Bülbül Yuvası Tatlısı", link: "x.bulbulyuvasitatlisi.html" });
      }
      if (malzemeler.includes("süt") || malzemeler.includes("pirinç unu") || malzemeler.includes("toz şeker") ) {
        tarifler.push({ isim: "Kazandibi", link: "x.kazandibi.html" });
      }
      if (malzemeler.includes("süt") || malzemeler.includes("kakao") || malzemeler.includes("çikolata") ) {
        tarifler.push({ isim: "Ağlayan Pasta", link: "x.aglayanpasta.html" });
      }
      if (malzemeler.includes("çikolata") || malzemeler.includes("toz şeker") || malzemeler.includes("yumurta") ) {
        tarifler.push({ isim: "Sufle", link: "x.sufle.html" });
      }
      if (malzemeler.includes("kadayıf") || malzemeler.includes("ceviz")) {
        tarifler.push({ isim: "Muhallebili Kadayıf", link: "x.muhallebilikadayif.html" });
      }
      if (malzemeler.includes("süt") || malzemeler.includes("un") || malzemeler.includes("yumurta") || malzemeler.includes("çikolata") || malzemeler.includes("çilek") || malzemeler.includes("muz") || malzemeler.includes("dondurma") ) {
        tarifler.push({ isim: "Waffle", link: "x.waffle.html" });
      }
      if (malzemeler.includes("limon") ) {
        tarifler.push({ isim: "Limonata", link: "x.limonata.html" });
      }
      if (malzemeler.includes("kahve") || malzemeler.includes("granül kahve") || malzemeler.includes("süt") ) {
        tarifler.push({ isim: "Soğuk Kahve", link: "x.sogukkahve.html" });
      }
      if (malzemeler.includes("süt") || malzemeler.includes("çilek") || malzemeler.includes("muz") ) {
        tarifler.push({ isim: "Çilekli Smoothie", link: "x.cileklismoothie.html" });
      }
      if (malzemeler.includes("süt") || malzemeler.includes("kakao") || malzemeler.includes("çikolata") ) {
        tarifler.push({ isim: "Sıcak Çikolata", link: "x.sicakcikolata.html" });
      }
      if (malzemeler.includes("karpuz") || malzemeler.includes("nane")  ) {
        tarifler.push({ isim: "Karpuzlu Naneli Soğuk İçecek", link: "x.karpuzlunanelisogukicecek.html" });
      }
      if (malzemeler.includes("vişne") || malzemeler.includes("toz şeker") ) {
        tarifler.push({ isim: "Vişne Kompostosu", link: "x.visnekompostosu.html" });
      }
      if (malzemeler.includes("hibiskus") || malzemeler.includes("çilek") ) {
        tarifler.push({ isim: "Çilekli Hibiskus Soğuk Çay", link: "x.hibiskus.html" });
      }
      if (malzemeler.includes("limon") || malzemeler.includes("lime") || malzemeler.includes("nane") ) {
        tarifler.push({ isim: "Cool Lime", link: "x.coollime.html" });
      }
      if (malzemeler.includes("karpuz")  ) {
        tarifler.push({ isim: "Karpuz Frozen", link: "x.karpuzfrozen.html" });
      }
      if (malzemeler.includes("tapyoka incisi")  ) {
        tarifler.push({ isim: "Bubble Tea", link: "x.bubbletea.html" });
      }
      if (malzemeler.includes("salep tozu") || malzemeler.includes("tarçın") ) {
        tarifler.push({ isim: "Salep", link: "x.salep.html" });
      }
      if (malzemeler.includes("çilek") || malzemeler.includes("süt") || malzemeler.includes("dondurma") ) {
        tarifler.push({ isim: "Çilekli Milkshake", link: "x.cileklimilkshake.html" });
      }
      if (malzemeler.includes("süt") || malzemeler.includes("kakao")  ) {
        tarifler.push({ isim: "Kakaolu Süt", link: "x.kakaolusut.html" });
      }
      if (malzemeler.includes("süt") || malzemeler.includes("kahve")  ) {
        tarifler.push({ isim: "Frappe", link: "x.frappe.html" });
      }
      if (malzemeler.includes("kızılcık") ) {
        tarifler.push({ isim: "Kızılcık Şerbeti", link: "x.kizilcikserbeti.html" });
      }
     



      if (tarifler.length > 0) {
        let yanit = "🧑‍🍳İşte size uygun tarifler:";
        tarifler.forEach(tarif => {
          yanit += `<br>👉 <a href="${tarif.link}" target="_blank">${tarif.isim}</a>${tarif.diyet ? " (Diyet)" : ""}`;
        });
        addMessage("Asistan", yanit);
      } else {
        addMessage("Asistan", "Üzgünüm, bu malzemelerle uygun tarif bulamadım. Lütfen başka malzemeler deneyin.");
      }
    }
  
    function addMessage(gonderen, metin) {
        const div = document.createElement("div");
        div.classList.add("message");
      
        if (gonderen.toLowerCase() === "asistan") {
          div.classList.add("bot");
        } else {
          div.classList.add("user");
        }
      
        div.innerHTML = `<strong>${gonderen}:</strong> ${metin}`;
        messages.appendChild(div);
        messages.scrollTop = messages.scrollHeight;
      }
    })