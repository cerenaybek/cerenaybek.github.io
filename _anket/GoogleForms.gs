/** @OnlyCurrentDoc */
// Yalnızca anketin bağlı Apps Script projesinde çalışır.
// Web istekleri forma erişemez. doGet sadece önceden hesaplanan sayıları döndürür.
const SUMMARY_KEY = 'anket_v1';

function kurulum() {
  guncelle();
  const exists = ScriptApp.getProjectTriggers().some(t => t.getHandlerFunction() === 'guncelle');
  if (!exists) ScriptApp.newTrigger('guncelle').timeBased().everyMinutes(5).create();
}

function normal_(value) {
  return String(value).toLocaleLowerCase('tr-TR').normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '').replace(/ı/g, 'i').replace(/[^a-z0-9]+/g, ' ').trim();
}

function sorular_(form) {
  const frequency = ['her zaman', 'siklikla', 'bazen', 'nadiren', 'hicbir zaman'];
  const definitions = {
    home: [/evde .*ne siklikla .*ayir|evde .*ne siklikla .*ayristir/, frequency],
    campus: [/kampus.*geri donusum kutu.*ne siklikla/, frequency.concat('kampusumde uygun geri donusum kutularinin bulunup bulunmadigini bilmiyorum')],
    local: [/izmir.*ambalaj atik.*bilgi edindiniz/, ['evet', 'hayir', 'emin degilim']],
    project: [/donusume evde basla.*biliyor/, ['evet duydum ve nasil isledigini biliyorum', 'evet duydum ancak nasil isledigini bilmiyorum', 'hayir daha once duymadim']]
  };
  const items = form.getItems(FormApp.ItemType.MULTIPLE_CHOICE).map(item => {
    const q = item.asMultipleChoiceItem();
    return {
      item, title: normal_(q.getTitle()),
      choices: q.getChoices().map(choice => normal_(choice.getValue()))
    };
  });
  const consent = items.filter(q => q.choices.includes('evet onayliyorum') && q.choices.includes('hayir onaylamiyorum'));
  if (consent.length !== 1) throw new Error('Katılım onayı sorusunu kontrol edin.');
  const questions = {};
  for (const [key, [pattern, labels]] of Object.entries(definitions)) {
    const matches = items.filter(q => pattern.test(q.title));
    if (matches.length !== 1 || matches[0].choices.length !== labels.length ||
        !labels.every(label => matches[0].choices.includes(label))) {
      throw new Error('Soru ve seçenek eşlemesini kontrol edin (' + key + ').');
    }
    questions[key] = {item: matches[0].item, labels};
  }
  return {consent: consent[0].item, questions};
}

function ozet_(form) {
  const {consent, questions} = sorular_(form);
  const results = {};
  for (const key in questions) results[key] = questions[key].labels.map(() => 0);
  let participants = 0;
  for (const submission of form.getResponses()) {
    // Açık uçlu sorular, e-posta, zaman damgası ve demografik bilgiler okunmaz.
    const answer = item => {
      const response = submission.getResponseForItem(item);
      return response ? normal_(response.getResponse()) : '';
    };
    if (answer(consent) !== 'evet onayliyorum') continue;
    participants++;
    for (const [key, def] of Object.entries(questions)) {
      const index = def.labels.indexOf(answer(def.item));
      if (index >= 0) results[key][index]++;
    }
  }
  // Tek kişinin yanıtını yayımlama.
  for (const key in results) {
    if (results[key].reduce((a, b) => a + b, 0) < 2) delete results[key];
  }
  return {version: 1, participants, updatedAt: new Date().toISOString(), results};
}

function guncelle() {
  const form = FormApp.getActiveForm();
  if (!form) throw new Error('Bu betiği ankete bağlı projede çalıştırın.');
  const summary = ozet_(form);
  PropertiesService.getScriptProperties().setProperty(SUMMARY_KEY, JSON.stringify(summary));
}

function doGet() {
  const json = PropertiesService.getScriptProperties().getProperty(SUMMARY_KEY) || '{}';
  return ContentService.createTextOutput(json).setMimeType(ContentService.MimeType.JSON);
}
