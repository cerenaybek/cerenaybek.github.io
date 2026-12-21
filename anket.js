// Formun içeriğine erişmeden, yalnızca yayımlanmış toplamları oku.
(() => {
  const endpoint = 'https://script.google.com/macros/s/AKfycbzm2vkIQNCKipfeUGTzrKU29WqwNT1lhgoNFusUBC4bwXWHrs6PmKiHODv5-O-fQehx/exec'; // _anket/GoogleForms.gs dağıtımının /exec adresi
  if (!endpoint) return;

  const byId = id => document.getElementById('survey-' + id);
  const panel = byId('data');
  const status = byId('status');
  const topic = byId('topic');
  const chart = byId('chart');
  const frequency = [
    ['Her zaman', 'Always'], ['Sıklıkla', 'Often'], ['Bazen', 'Sometimes'],
    ['Nadiren', 'Rarely'], ['Hiçbir zaman', 'Never']
  ];
  const topics = {
    home: {
      title: ['Evde atık ayrıştırma', 'Sorting waste at home'],
      question: ['Evde geri dönüştürülebilir atıkları ne sıklıkla ayırıyorsunuz?', 'How often do you sort recyclables at home?'],
      options: frequency
    },
    campus: {
      title: ['Kampüste geri dönüşüm', 'Recycling on campus'],
      question: ['Kampüsteki geri dönüşüm kutularını ne sıklıkla kullanıyorsunuz?', 'How often do you use recycling bins on campus?'],
      options: [...frequency, ['Kampüsümde uygun kutu olup olmadığını bilmiyorum', 'I don’t know if my campus has suitable bins']]
    },
    local: {
      title: ['İzmir’de ambalaj atıkları', 'Packaging waste in İzmir'],
      question: ['İzmir’de ambalaj atıklarını nasıl ayıracağınız veya nereye teslim edeceğiniz hakkında bilgi edindiniz mi?', 'Have you learned how to sort packaging waste or where to drop it off in İzmir?'],
      options: [['Evet', 'Yes'], ['Hayır', 'No'], ['Emin değilim', 'Not sure']]
    },
    project: {
      title: ['Dönüşüme Evde Başla', 'Start Recycling at Home'],
      question: ['İzmir Büyükşehir Belediyesinin “Dönüşüme Evde Başla” uygulamasını biliyor musunuz?', 'Have you heard of the İzmir Metropolitan Municipality’s “Dönüşüme Evde Başla” programme?'],
      options: [
        ['Duydum ve nasıl işlediğini biliyorum', 'Yes, and I know how it works'],
        ['Duydum ama nasıl işlediğini bilmiyorum', 'Yes, but I don’t know how it works'],
        ['Daha önce duymadım', 'No, I haven’t heard of it']
      ]
    }
  };
  let summary;
  let state = 'loading';
  const tr = () => document.documentElement.lang === 'tr';
  const translate = pair => pair[tr() ? 0 : 1];
  const total = counts => counts.reduce((a, b) => a + b, 0);
  function parseSummary(raw) {
    if (raw?.version !== 1 || !Number.isSafeInteger(raw.participants) || raw.participants < 0 ||
        typeof raw.updatedAt !== 'string' || !Number.isFinite(Date.parse(raw.updatedAt)) || !raw.results) {
      throw new Error('Invalid survey summary');
    }
    const results = {};
    for (const [key, def] of Object.entries(topics)) {
      const counts = raw.results[key];
      if (counts === undefined) continue;
      if (!Array.isArray(counts) || counts.length !== def.options.length ||
          !counts.every(n => Number.isSafeInteger(n) && n >= 0) || total(counts) > raw.participants) {
        throw new Error('Invalid survey counts');
      }
      if (total(counts) >= 2) results[key] = counts;
    }
    return { results, participants: raw.participants, updatedAt: new Date(raw.updatedAt) };
  }

  function element(tag, value, className) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (value) node.textContent = value;
    return node;
  }
  function drawChart() {
    const def = topics[topic.value];
    const counts = summary.results[topic.value];
    const n = total(counts);
    const percent = new Intl.NumberFormat(tr() ? 'tr-TR' : 'en-GB', {style:'percent', maximumFractionDigits:1});
    const list = element('ul', '', 'survey-breakdown');
    counts.forEach((count, index) => {
      const item = element('li');
      const line = element('span', '', 'survey-line');
      const fill = element('span');
      fill.style.width = (count / n * 100) + '%';
      line.setAttribute('aria-hidden', 'true');
      line.append(fill);
      item.append(element('span', translate(def.options[index])), element('strong', percent.format(count / n)), line);
      list.append(item);
    });
    chart.replaceChildren(element('p', translate(def.question), 'survey-question'),
      element('p', tr() ? 'Bu soruyu ' + n + ' kişi yanıtladı.' : n + ' people answered this question.', 'survey-count'), list);
    const roundedTotal = counts.reduce((sum, count) => sum + Math.round(count * 1000 / n), 0);
    if (roundedTotal !== 1000) {
      chart.append(element('p', translate([
        'Yuvarlama nedeniyle yüzdelerin toplamı %100’den biraz farklı olabilir.',
        'Percentages may not add up to 100% due to rounding.'
      ]), 'survey-count'));
    }
  }
  function render() {
    panel.hidden = !summary || !Object.keys(summary.results).length;
    status.hidden = !panel.hidden && state !== 'error';
    if (!status.hidden) {
      const message = {
        loading: ['Sonuçlar yükleniyor…', 'Loading results…'],
        ready: ['Yeterli yanıt toplandığında sonuçlar burada görünecek.', 'Results will appear once enough responses come in.'],
        error: panel.hidden
          ? ['Sonuçlar şu anda yüklenemiyor. Biraz sonra tekrar deneyeceğiz.', 'The results are unavailable. We’ll try again shortly.']
          : ['Son güncelleme alınamadı. En son alınan sonuçları görüyorsun.', 'The latest update failed. These are the last available results.']
      };
      status.textContent = translate(message[state]);
    }
    if (panel.hidden) return;
    const last = topic.value;
    const date = summary.updatedAt.toLocaleString(tr() ? 'tr-TR' : 'en-GB', {
      day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Istanbul'
    });
    byId('meta').textContent = summary.participants + translate([' kişi katılımı onayladı.', ' people consented to take part.']);
    const updated = element('time', translate(['Son güncelleme ', 'Updated ']) + date + translate([' (TSİ)', ' (İzmir time)']));
    updated.dateTime = summary.updatedAt.toISOString();
    byId('meta').append(document.createElement('br'), updated);
    topic.replaceChildren(...Object.keys(summary.results).map(key => new Option(translate(topics[key].title), key)));
    if (Object.hasOwn(summary.results, last)) topic.value = last;
    drawChart();
  }

  let fetching = false;
  let checked = 0;
  const interval = 5 * 60 * 1000;
  async function refresh() {
    if (document.hidden || fetching) return;
    fetching = true;
    checked = Date.now();
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);
    try {
      const response = await fetch(endpoint, {
        credentials: 'omit', referrerPolicy: 'no-referrer', cache: 'no-store', signal: controller.signal
      });
      if (!response.ok) throw new Error('Survey unavailable');
      summary = parseSummary(await response.json());
      state = 'ready';
    } catch {
      state = 'error';
    } finally {
      clearTimeout(timeout);
      fetching = false;
      render();
    }
  }
  topic.addEventListener('change', drawChart);
  document.addEventListener('izmir:language', render);
  document.addEventListener('visibilitychange', () => {
    if (Date.now() - checked >= interval) refresh();
  });
  window.addEventListener('online', refresh);
  window.addEventListener('pageshow', event => {
    if (event.persisted && Date.now() - checked >= interval) refresh();
  });
  setInterval(refresh, interval);
  render();
  refresh();
})();
