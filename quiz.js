"use strict";

// Har qatorda so‘zdan keyingi birinchi tarjima to‘g‘ri.
const questions = [
  ["Gained", "Erishdi, orttirdi", "Mukofotlandi, taqdirlandi", "Hisoblab chiqdi, tushundi", "Taklif qildi, taklif etildi"],
  ["Gain", "Erishmoq, orttirmoq", "Tanimoq, tan olmoq", "Taklif qilmoq", "Taassurot qoldirmoq"],
  ["Gaining", "Erishayotgan, orttirayotgan", "Rivojlanayotgan", "Taassurotlangan", "Tahdid ostida qolgan"],
  ["Gain experience", "Tajriba orttirmoq", "Bilim egallamoq", "O‘ziga ishonch hosil qilmoq", "Mashhurlikka erishmoq"],
  ["Gain knowledge", "Bilim egallamoq", "Mashhurlikka erishmoq", "Kirish imkoniyatiga ega bo‘lmoq", "Tajriba orttirmoq"],
  ["Gain confidence", "O‘ziga ishonch hosil qilmoq", "Tajriba orttirmoq", "E’tirofga sazovor bo‘lmoq", "Bilim egallamoq"],
  ["Gain popularity", "Mashhurlikka erishmoq", "Bilim egallamoq", "Kirish imkoniyatiga ega bo‘lmoq", "O‘ziga ishonch hosil qilmoq"],
  ["Gain access", "Kirish imkoniyatiga ega bo‘lmoq", "E’tirofga sazovor bo‘lmoq", "Mashhurlikka erishmoq", "Tajriba orttirmoq"],
  ["Recognition", "E’tirof, tan olinishi", "Taassurot", "Imkoniyat, qulay fursat", "Farq, ajralib turish"],
  ["Recognise", "Tanimoq, tan olmoq", "Erishmoq, orttirmoq", "Tushunib yetmoq", "Taassurot qoldirmoq"],
  ["Recognised", "Tan olingan", "Taassurotlangan", "Tahdid ostida qolgan", "Rivojlanayotgan"],
  ["Recognisable", "Tanib olsa bo‘ladigan", "Ajralib turadigan, o‘ziga xos", "Kichik, ahamiyatsiz", "Tahdidli, qo‘rqinchli"],
  ["Gain recognition", "E’tirofga sazovor bo‘lmoq", "Bilim egallamoq", "Tajriba orttirmoq", "O‘ziga ishonch hosil qilmoq"],
  ["International recognition", "Xalqaro e’tirof", "Jamoatchilik e’tirofi", "Dastlabki taassurot", "Ajoyib imkoniyat"],
  ["Public recognition", "Jamoatchilik e’tirofi", "Xalqaro e’tirof", "Uzoq saqlanadigan taassurot", "Asosiy maqsad"],
  ["In recognition of", "…ni e’tirof etib", "…dan farqli", "Qulay vaqtda", "Yonida, bilan birga"],
  ["Aim", "Maqsad", "E’tirof, tan olinishi", "Taassurot", "Tahdid, xavf"],
  ["Goal", "Maqsad", "Taassurot", "Imkoniyat, qulay fursat", "E’tirof, tan olinishi"],
  ["Main aim", "Asosiy maqsad", "Kuchli taassurot", "Xalqaro e’tirof", "Noyob imkoniyat"],
  ["Aim to do something", "Biror ishni maqsad qilmoq", "Maqsadga erishmoq", "O‘ziga ishonch hosil qilmoq", "Taassurotga ega bo‘lmoq"],
  ["Achieve an aim", "Maqsadga erishmoq", "Muvaffaqiyatga intilmoq", "Biror ishni maqsad qilmoq", "Tajriba orttirmoq"],
  ["Aim for success", "Muvaffaqiyatga intilmoq", "Maqsadga erishmoq", "Kirish imkoniyatiga ega bo‘lmoq", "E’tirofga sazovor bo‘lmoq"],
  ["Awarded", "Mukofotlandi, taqdirlandi", "Erishdi, orttirdi", "Imtihondan o‘tdi", "Taklif qildi, taklif etildi"],
  ["Award", "Mukofot, mukofotlamoq", "Rang, rang bermoq", "Maqsad", "Ish, san’at asari"],
  ["Awarding", "Mukofotlash", "Bo‘yash, rang berish", "Konchilik, qazib olish", "Farq, ajralib turish"],
  ["Awardee", "Mukofot oluvchi", "Taniqli shaxs", "Konchi", "Tarixiy shaxs"],
  ["Award a prize", "Mukofot bermoq", "Ish taklif qilmoq", "Tanimoq, tan olmoq", "Chegirma taklif qilmoq"],
  ["Award a scholarship", "Stipendiya bermoq", "Ilmiy daraja bermoq", "Medal bilan taqdirlamoq", "Yordam taklif qilmoq"],
  ["Award a degree", "Ilmiy daraja bermoq", "Stipendiya bermoq", "Medal bilan taqdirlamoq", "Chegirma taklif qilmoq"],
  ["Award a medal", "Medal bilan taqdirlamoq", "Ilmiy daraja bermoq", "Stipendiya bermoq", "Ish taklif qilmoq"],
  ["Awarded for achievements", "Yutuqlari uchun taqdirlangan", "Tahdid ostida qolgan", "Taassurotlangan", "Tanib olsa bo‘ladigan"],
  ["Passed", "Imtihondan o‘tdi", "Erishdi, orttirdi", "Mukofotlandi, taqdirlandi", "Taklif qildi, taklif etildi"],
  ["Advanced", "Ilg‘or, rivojlangan", "O‘rta darajadagi", "Boshlang‘ich", "Qadimiy"],
  ["Advance", "Oldinga siljimoq, rivojlanmoq", "Tushunib yetmoq", "Tanimoq, tan olmoq", "Taklif qilmoq"],
  ["Advancement", "Rivojlanish, taraqqiyot", "Farq, ajralib turish", "Taassurot", "E’tirof, tan olinishi"],
  ["Advancing", "Rivojlanayotgan", "Erishayotgan, orttirayotgan", "Taassurotlangan", "Tahdid ostida qolgan"],
  ["Advanced technology", "Ilg‘or texnologiya", "Chuqur bilim", "Murakkab kurs", "Yuqori darajadagi ingliz tili"],
  ["Advanced level", "Yuqori daraja", "Chuqur bilim", "Murakkab kurs", "Asosiy maqsad"],
  ["Advanced English", "Yuqori darajadagi ingliz tili", "Ilg‘or texnologiya", "Chuqur bilim", "Yuqori daraja"],
  ["Advanced course", "Murakkab kurs", "Yuqori daraja", "Ilg‘or texnologiya", "Chuqur bilim"],
  ["Advanced knowledge", "Chuqur bilim", "Ilg‘or texnologiya", "Yuqori daraja", "Murakkab kurs"],
  ["Basic", "Boshlang‘ich", "O‘rta darajadagi", "Ilg‘or, rivojlangan", "Ajralib turadigan, o‘ziga xos"],
  ["Intermediate", "O‘rta darajadagi", "Ilg‘or, rivojlangan", "Boshlang‘ich", "O‘ziga xos, farqli"],
  ["Alongside", "Yonida, bilan birga", "…dan farqli", "Qulay vaqtda", "Yaqqol, aniq tarzda"],
  ["Alongside someone", "Kim bilandir birga", "…ni e’tirof etib", "…dan farqli", "Qulay vaqtda"],
  ["Alongside something", "Biror narsaning yonida", "…ni e’tirof etib", "…dan farqli", "Qulay vaqtda"],
  ["Work alongside", "Yonma-yon ishlamoq", "Imkoniyatdan foydalanmoq", "O‘ziga ishonch hosil qilmoq", "Yordam taklif qilmoq"],
  ["Side by side", "Yonma-yon", "Yaqqol, aniq tarzda", "Qulay vaqtda", "…dan farqli"],
  ["Human", "Inson, odam", "Insoniyat, insoniylik", "Insonparvar, rahmdil", "Konchi"],
  ["Humanity", "Insoniyat, insoniylik", "Inson, odam", "Insonparvar, rahmdil", "Inson tabiati"],
  ["Human being", "Inson", "Insoniyat, insoniylik", "Konchi", "Mukofot oluvchi"],
  ["Humane", "Insonparvar, rahmdil", "Tahdidli, qo‘rqinchli", "Ta’sirli, hayratlanarli", "Majoziy"],
  ["Human nature", "Inson tabiati", "Inson huquqlari", "Inson tanasi", "Insoniyat tarixi"],
  ["Human rights", "Inson huquqlari", "Inson tanasi", "Inson xulq-atvori", "Inson tabiati"],
  ["Human behaviour", "Inson xulq-atvori", "Inson huquqlari", "Insoniyat tarixi", "Inson tanasi"],
  ["Human body", "Inson tanasi", "Insoniyat tarixi", "Inson xulq-atvori", "Inson tabiati"],
  ["Human history", "Insoniyat tarixi", "Inson huquqlari", "Inson xulq-atvori", "Inson qomati"],
  ["Figure", "Shakl, qomat, raqam", "Taassurot", "Farq, ajralib turish", "Rang, rang bermoq"],
  ["Figured", "Hisoblab chiqdi, tushundi", "Taklif qildi, taklif etildi", "Erishdi, orttirdi", "Mukofotlandi, taqdirlandi"],
  ["Figurative", "Majoziy", "Rangli, bo‘yalgan", "Qulay, o‘rinli", "Boshlang‘ich"],
  ["Human figure", "Inson qomati", "Tarixiy shaxs", "Taniqli shaxs", "Inson xulq-atvori"],
  ["Historical figure", "Tarixiy shaxs", "Taniqli shaxs", "Inson qomati", "Savdo ko‘rsatkichlari"],
  ["Public figure", "Taniqli shaxs", "Tarixiy shaxs", "Savdo ko‘rsatkichlari", "Inson qomati"],
  ["Sales figures", "Savdo ko‘rsatkichlari", "Katta raqam", "Inson qomati", "Inson huquqlari"],
  ["Figure out", "Tushunib yetmoq", "Yordam taklif qilmoq", "Erishmoq, orttirmoq", "Tanimoq, tan olmoq"],
  ["A large figure", "Katta raqam", "Taniqli shaxs", "Inson qomati", "Alohida xususiyatlar"],
  ["Reclining figure", "Yonboshlab yotgan inson tasviri", "Tarixiy shaxs", "Mavhum rasm", "Mavhum shakl"],
  ["Abstract shapes", "Mavhum shakllar", "Geometrik shakllar", "Noodatiy shakllar", "Oddiy shakllar"],
  ["Abstract", "Mavhum, abstrakt", "Majoziy", "Rang-barang", "Qadimiy"],
  ["Shapes", "Shakllar", "Ishlar, asarlar", "Alohida xususiyatlar", "Imkoniyatlar"],
  ["Abstract art", "Mavhum san’at", "Mavhum rasm", "Mavhum shakl", "Qadimgi madaniyat"],
  ["Abstract painting", "Mavhum rasm", "Mavhum shakl", "Mavhum san’at", "O‘ziga xos uslub"],
  ["Geometric shapes", "Geometrik shakllar", "Mavhum shakllar", "Noodatiy shakllar", "Oddiy shakllar"],
  ["Unusual shapes", "Noodatiy shakllar", "Geometrik shakllar", "Oddiy shakllar", "Mavhum shakllar"],
  ["Simple shapes", "Oddiy shakllar", "Noodatiy shakllar", "Mavhum shakllar", "Geometrik shakllar"],
  ["Shape", "Shakl", "Taassurot", "Maqsad", "Kon"],
  ["Abstract shape", "Mavhum shakl", "Mavhum rasm", "Mavhum san’at", "O‘ziga xos uslub"],
  ["Coloured", "Rangli, bo‘yalgan", "Mavhum, abstrakt", "Qadimiy", "O‘ziga xos, farqli"],
  ["Colour", "Rang, rang bermoq", "Ish, san’at asari", "Mukofot, mukofotlamoq", "Maqsad"],
  ["Colourful", "Rang-barang", "Mavhum, abstrakt", "O‘ziga xos, farqli", "Qadimiy"],
  ["Colouring", "Bo‘yash, rang berish", "Konchilik, qazib olish", "Rivojlanish, taraqqiyot", "Mukofotlash"],
  ["Colored", "Rangli, bo‘yalgan", "Ilg‘or, rivojlangan", "Majoziy", "Boshqacha, farqli"],
  ["Miners", "Konchilar", "Voyaga yetmaganlar", "Konchi", "Konchilik, qazib olish"],
  ["Mine", "Kon", "Konchi", "Foydali qazilma", "Konchilik, qazib olish"],
  ["Miner", "Konchi", "Konchilik, qazib olish", "Foydali qazilma", "Kon"],
  ["Mining", "Konchilik, qazib olish", "Kon", "Konchi", "Foydali qazilma"],
  ["Minor", "Kichik, ahamiyatsiz", "Tahdidli, qo‘rqinchli", "Ilg‘or, rivojlangan", "Ta’sirli, hayratlanarli"],
  ["Mineral", "Foydali qazilma", "Kon", "Konchilik, qazib olish", "Konchi"],
  ["Minors", "Voyaga yetmaganlar", "Konchilar", "Imkoniyatlar", "Ishlar, asarlar"],
  ["Offered", "Taklif qildi, taklif etildi", "Erishdi, orttirdi", "Mukofotlandi, taqdirlandi", "Imtihondan o‘tdi"],
  ["Offer", "Taklif qilmoq", "Tanimoq, tan olmoq", "Oldinga siljimoq, rivojlanmoq", "Erishmoq, orttirmoq"],
  ["Offer a job", "Ish taklif qilmoq", "Yordam taklif qilmoq", "Chegirma taklif qilmoq", "Stipendiya bermoq"],
  ["Offer a discount", "Chegirma taklif qilmoq", "Ish taklif qilmoq", "Yordam taklif qilmoq", "Mukofot bermoq"],
  ["Offer help", "Yordam taklif qilmoq", "Chegirma taklif qilmoq", "Ish taklif qilmoq", "Stipendiya bermoq"],
  ["Be offered", "Taklif qilinmoq", "Taklif qilmoq", "Tanimoq, tan olmoq", "Erishmoq, orttirmoq"],
  ["Commission", "Buyurtma", "Farq, ajralib turish", "Taassurot", "Maqsad"],
  ["Distinct", "O‘ziga xos, farqli", "Qulay, o‘rinli", "Ilg‘or, rivojlangan", "Rangli, bo‘yalgan"],
  ["Distinctly", "Yaqqol, aniq tarzda", "Yonma-yon", "Qulay vaqtda", "…ni e’tirof etib"],
  ["Distinction", "Farq, ajralib turish", "Rivojlanish, taraqqiyot", "Taassurot", "Tahdid, xavf"],
  ["Distinctive", "Ajralib turadigan, o‘ziga xos", "Tahdidli, qo‘rqinchli", "Rangli, bo‘yalgan", "Kichik, ahamiyatsiz"],
  ["Distinct style", "O‘ziga xos uslub", "Alohida xususiyatlar", "Yaqqol farq", "Mavhum san’at"],
  ["Distinct features", "Alohida xususiyatlar", "O‘ziga xos uslub", "Yaqqol farq", "Savdo ko‘rsatkichlari"],
  ["Distinct difference", "Yaqqol farq", "O‘ziga xos uslub", "Alohida xususiyatlar", "Kuchli taassurot"],
  ["Distinct from", "…dan farqli", "Yonida, bilan birga", "…ni e’tirof etib", "Qulay vaqtda"],
  ["Different", "Boshqacha, farqli", "Ta’sirli, hayratlanarli", "Majoziy", "Rangli, bo‘yalgan"],
  ["Impression", "Taassurot", "Farq, ajralib turish", "E’tirof, tan olinishi", "Maqsad"],
  ["Impress", "Taassurot qoldirmoq", "Tahdid solmoq, qo‘rqitmoq", "Tushunib yetmoq", "Tanimoq, tan olmoq"],
  ["Impressive", "Ta’sirli, hayratlanarli", "O‘ziga xos, farqli", "Qulay, o‘rinli", "Taassurotlangan"],
  ["Impressed", "Taassurotlangan", "Tan olingan", "Tahdid ostida qolgan", "Rivojlanayotgan"],
  ["First impression", "Dastlabki taassurot", "Kuchli taassurot", "Uzoq saqlanadigan taassurot", "Jamoatchilik e’tirofi"],
  ["Strong impression", "Kuchli taassurot", "Uzoq saqlanadigan taassurot", "Dastlabki taassurot", "Xalqaro e’tirof"],
  ["Lasting impression", "Uzoq saqlanadigan taassurot", "Dastlabki taassurot", "Kuchli taassurot", "Jamoatchilik e’tirofi"],
  ["Make an impression", "Taassurot qoldirmoq", "Taassurotga ega bo‘lmoq", "O‘ziga ishonch hosil qilmoq", "E’tirofga sazovor bo‘lmoq"],
  ["Get the impression", "Taassurotga ega bo‘lmoq", "Taassurot qoldirmoq", "E’tirofga sazovor bo‘lmoq", "Tajriba orttirmoq"],
  ["Menace", "Tahdid, xavf", "Taassurot", "E’tirof, tan olinishi", "Farq, ajralib turish"],
  ["A threat", "Tahdid, xavf", "Imkoniyat yoki ehtimol", "Maqsad", "E’tirof, tan olinishi"],
  ["A person or thing that causes danger", "Xavf tug‘diruvchi odam yoki narsa", "Mukofot oluvchi", "Yonboshlab yotgan inson tasviri", "Tarixiy shaxs"],
  ["To menace", "Tahdid solmoq, qo‘rqitmoq", "Taassurot qoldirmoq", "Oldinga siljimoq, rivojlanmoq", "Tushunib yetmoq"],
  ["Menacing", "Tahdidli, qo‘rqinchli", "Insonparvar, rahmdil", "Majoziy", "Qulay, o‘rinli"],
  ["Menaced", "Tahdid ostida qolgan", "Tan olingan", "Taassurotlangan", "Yutuqlari uchun taqdirlangan"],
  ["A menace to something", "Biror narsa uchun xavf", "Xavf tug‘diruvchi odam yoki narsa", "Noyob imkoniyat", "Alohida xususiyatlar"],
  ["Opportunity", "Imkoniyat, qulay fursat", "Tahdid, xavf", "E’tirof, tan olinishi", "Taassurot"],
  ["Opportunities", "Imkoniyatlar", "Alohida xususiyatlar", "Ishlar, asarlar", "Savdo ko‘rsatkichlari"],
  ["Great opportunity", "Ajoyib imkoniyat", "Noyob imkoniyat", "Ish imkoniyati", "O‘rganish imkoniyati"],
  ["Rare opportunity", "Noyob imkoniyat", "Ajoyib imkoniyat", "O‘rganish imkoniyati", "Ish imkoniyati"],
  ["Job opportunity", "Ish imkoniyati", "O‘rganish imkoniyati", "Ajoyib imkoniyat", "Noyob imkoniyat"],
  ["Learning opportunity", "O‘rganish imkoniyati", "Ish imkoniyati", "Noyob imkoniyat", "Ajoyib imkoniyat"],
  ["Miss an opportunity", "Imkoniyatni boy bermoq", "Imkoniyatdan foydalanmoq", "Kirish imkoniyatiga ega bo‘lmoq", "Muvaffaqiyatga intilmoq"],
  ["Take an opportunity", "Imkoniyatdan foydalanmoq", "Imkoniyatni boy bermoq", "Maqsadga erishmoq", "Bilim egallamoq"],
  ["Opportune", "Qulay, o‘rinli", "O‘ziga xos, farqli", "Tahdidli, qo‘rqinchli", "Kichik, ahamiyatsiz"],
  ["Opportunely", "Qulay vaqtda", "Yonma-yon", "Yaqqol, aniq tarzda", "…dan farqli"],
  ["Chance", "Imkoniyat yoki ehtimol", "E’tirof, tan olinishi", "Farq, ajralib turish", "Tahdid, xavf"],
  ["Ancient", "Qadimiy", "O‘ziga xos, farqli", "Rangli, bo‘yalgan", "Ilg‘or, rivojlangan"],
  ["Ancient history", "Qadimgi tarix", "Qadimgi madaniyat", "Qadimgi sivilizatsiya", "Qadimiy xarobalar"],
  ["Ancient civilisation", "Qadimgi sivilizatsiya", "Qadimgi tarix", "Qadimiy xarobalar", "Qadimgi davrlar"],
  ["Ancient culture", "Qadimgi madaniyat", "Qadimgi davrlar", "Qadimgi tarix", "Qadimiy haykallar"],
  ["Ancient ruins", "Qadimiy xarobalar", "Qadimiy haykallar", "Qadimgi madaniyat", "Qadimgi sivilizatsiya"],
  ["Ancient sculptures", "Qadimiy haykallar", "Qadimiy xarobalar", "Qadimgi sivilizatsiya", "Qadimgi davrlar"],
  ["Ancient times", "Qadimgi davrlar", "Qadimgi madaniyat", "Qadimiy haykallar", "Qadimiy xarobalar"],
  ["Old", "Eski, yoshi katta", "Kichik, ahamiyatsiz", "Ilg‘or, rivojlangan", "Rangli, bo‘yalgan"],
  ["Works of", "…ning asarlari", "Qadimiy haykallar", "Mavhum shakllar", "Alohida xususiyatlar"],
  ["Work", "Ish, san’at asari", "Rang, rang bermoq", "Mukofot, mukofotlamoq", "Maqsad"],
  ["Works", "Ishlar, asarlar", "Alohida xususiyatlar", "Shakllar", "Savdo ko‘rsatkichlari"],
  ["Works of art", "San’at asarlari", "Adabiy asarlar", "Qadimiy haykallar", "Qadimiy xarobalar"],
  ["Works of literature", "Adabiy asarlar", "San’at asarlari", "Henry Moorening asarlari", "Qadimiy haykallar"],
  ["Works of an artist", "Rassomning asarlari", "Shekspirning asarlari", "Henry Moorening asarlari", "Adabiy asarlar"],
  ["Works of Shakespeare", "Shekspirning asarlari", "Henry Moorening asarlari", "Rassomning asarlari", "Qadimiy haykallar"],
  ["Works of Henry Moore", "Henry Moorening asarlari", "Shekspirning asarlari", "Rassomning asarlari", "Adabiy asarlar"]
];

const byId = id => document.getElementById(id);
const total = questions.length;
const attemptKey = "sozla.quiz.v2";
const entry = byId("entry");
const nameField = byId("name");
const next = byId("next");
const choices = byId("choices");
const feedback = byId("feedback");
const pages = [byId("welcome"), byId("quiz"), byId("result")];

function shuffled(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function save() {
  try {
    if (attempt) sessionStorage.setItem(attemptKey, JSON.stringify(attempt));
    else sessionStorage.removeItem(attemptKey);
  } catch {
    // Brauzer xotirasi o‘chiq bo‘lsa ham test davom etadi.
  }
}

function restore() {
  try {
    const data = JSON.parse(sessionStorage.getItem(attemptKey));
    if (!data || typeof data.name !== "string" || !data.name.trim() ||
        !Number.isInteger(data.index) || data.index < 0 || data.index > total ||
        data.rounds.length !== total || new Set(data.rounds.map(r => r.id)).size !== total ||
        !Array.isArray(data.answers) || data.answers.length < data.index ||
        data.answers.length > Math.min(total, data.index + 1)) return null;
    const valid = data.rounds.every(({id, order}, i) =>
      Number.isInteger(id) && questions[id] && Array.isArray(order) &&
      [...order].sort().join(",") === "1,2,3,4" && order.every(Number.isInteger) &&
      (i >= data.answers.length || order.includes(data.answers[i]))
    );
    return valid ? data : null;
  } catch {
    return null;
  }
}

function show(page) {
  for (const section of pages) section.hidden = section.id !== page;
  window.scrollTo(0, 0);
}

function icon(id) {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("class", "icon");
  svg.setAttribute("aria-hidden", "true");
  const use = document.createElementNS(svg.namespaceURI, "use");
  use.setAttribute("href", "#" + id);
  svg.append(use);
  return svg;
}

function label(tag, text) {
  const element = document.createElement(tag);
  element.textContent = text;
  return element;
}

function renderQuestion() {
  if (attempt.index === total) {
    renderResult();
    return;
  }
  const {index, rounds, answers, name} = attempt;
  const {id, order} = rounds[index];
  const row = questions[id];
  show("quiz");
  byId("player").textContent = name;
  byId("counter").textContent = (index + 1) + " / " + total;
  byId("progress").value = answers.length;
  byId("word").textContent = row[0];
  feedback.replaceChildren();
  feedback.className = "";
  next.disabled = true;
  next.querySelector("span").textContent = index + 1 === total ? "Natijani ko‘rish" : "Keyingisiga o‘tish";
  choices.replaceChildren();
  order.forEach((value, position) => {
    const button = document.createElement("button");
    button.type = "button";
    button.append(label("span", "ABCD"[position]), label("span", row[value]));
    button.addEventListener("click", () => {
      if (attempt.index !== index || answers.length !== index) return;
      answers.push(value);
      save();
      lockAnswer();
      play(value === 1);
      next.focus({preventScroll: true});
    });
    choices.append(button);
  });
  if (answers.length > index) lockAnswer();
  byId("word").focus({preventScroll: true});
}

function lockAnswer() {
  const {index, rounds, answers} = attempt;
  const {id, order} = rounds[index];
  const picked = answers[index];
  order.forEach((value, position) => {
    const button = choices.children[position];
    button.disabled = true;
    button.setAttribute("aria-pressed", String(value === picked));
    if (value === 1 || value === picked) {
      button.className = value === 1 ? "right" : "wrong";
      button.append(icon(value === 1 ? "check" : "cross"));
    }
  });
  feedback.className = picked === 1 ? "right" : "wrong";
  feedback.append(icon(picked === 1 ? "check" : "cross"), picked === 1 ? "To‘g‘ri!" : "Noto‘g‘ri");
  if (picked !== 1) feedback.append(label("span", "To‘g‘ri javob — " + questions[id][1]));
  byId("progress").value = answers.length;
  next.disabled = false;
}

function renderResult() {
  const {name, answers, rounds} = attempt;
  const correct = answers.filter(value => value === 1).length;
  const percent = Math.round(correct * 100 / total);
  byId("summary").textContent = name + ", natijangiz";
  byId("percent").textContent = percent + "%";
  byId("percent").parentElement.style.setProperty("--score", percent + "%");
  byId("score").textContent = total + " ta savoldan " + correct + " ta to‘g‘ri, " + (total - correct) + " ta xato";
  byId("review").open = false;
  const list = byId("answers");
  list.replaceChildren();
  rounds.forEach(({id}, index) => {
    const row = questions[id];
    const value = answers[index];
    const item = document.createElement("li");
    const word = label("strong", row[0]);
    word.lang = "en";
    item.append(word);
    if (value !== 1) {
      const error = label("s", row[value]);
      error.prepend(icon("cross"));
      item.append(error);
    }
    const answer = label("span", row[1]);
    answer.prepend(icon("check"));
    item.append(answer);
    list.append(item);
  });
  show("result");
  byId("summary").focus({preventScroll: true});
}

entry.addEventListener("submit", event => {
  event.preventDefault();
  if (attempt) return;
  const name = nameField.value.trim();
  if (!name) {
    byId("error").textContent = "Please enter your name.";
    nameField.setAttribute("aria-invalid", "true");
    nameField.focus();
    return;
  }
  attempt = {
    name,
    index: 0,
    rounds: shuffled(questions.map((_, id) => ({id, order: shuffled([1, 2, 3, 4])}))),
    answers: []
  };
  save();
  renderQuestion();
});

nameField.addEventListener("input", () => {
  nameField.removeAttribute("aria-invalid");
  byId("error").textContent = "";
});

next.addEventListener("click", () => {
  if (!attempt || attempt.answers.length !== attempt.index + 1) return;
  attempt.index++;
  save();
  renderQuestion();
});

byId("home").addEventListener("click", () => {
  attempt = null;
  save();
  entry.reset();
  show("welcome");
  nameField.focus({preventScroll: true});
});

let audio;
function play(correct) {
  if (!audio || byId("sound").getAttribute("aria-pressed") !== "true") return;
  const start = audio.currentTime;
  (correct ? [523, 784] : [330, 247]).forEach((hz, i) => {
    const tone = audio.createOscillator();
    const gain = audio.createGain();
    const t = start + i * 0.1;
    tone.frequency.value = hz;
    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(0.065, t + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.24);
    tone.connect(gain).connect(audio.destination);
    tone.start(t);
    tone.stop(t + 0.25);
  });
}

function toggle(button, active, symbol, title) {
  button.setAttribute("aria-pressed", String(active));
  button.querySelector("use").setAttribute("href", "#" + symbol);
  button.title = title;
}

byId("sound").hidden = !window.AudioContext;
byId("sound").addEventListener("click", event => {
  const button = event.currentTarget;
  const on = button.getAttribute("aria-pressed") !== "true";
  if (on) {
    audio ??= new AudioContext();
    audio.resume();
  }
  toggle(button, on, on ? "speaker" : "mute", on ? "Turn sound off" : "Turn sound on");
  if (on) play(true);
});

byId("theme").addEventListener("click", event => {
  const dark = document.documentElement.classList.toggle("dark");
  toggle(event.currentTarget, dark, dark ? "sun" : "moon", dark ? "Switch to light mode" : "Switch to dark mode");
  document.querySelector('meta[name="theme-color"]').content = dark ? "#15142a" : "#f6f6ff";
});

byId("total").textContent = total + " questions";
byId("progress").max = total;
let attempt = restore();
if (attempt) renderQuestion();
