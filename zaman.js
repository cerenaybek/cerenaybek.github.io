const slider = document.querySelector('#time');
const play = document.querySelector('.play');
const caption = document.querySelector('.stage');
const clock = document.querySelector('#elapsed-time');

// İlk iki ayı görünür tutmak için ölçek kademeli olarak hızlanır.
// 20 → 2 ay, 39–49 → 10–20 yıl, 75 → 200 yıl, 100 → 450 yıl.
const scale = [
  { start: 0,  value: 0,   step: 3,  unit: 'gün' },
  { start: 20, value: 2,   step: 1,  unit: 'ay' },
  { start: 30, value: 1,   step: 1,  unit: 'yıl' },
  { start: 49, value: 20,  step: 5,  unit: 'yıl' },
  { start: 65, value: 100, step: 10, unit: 'yıl' }
];
const english = () => document.documentElement.lang === 'en';
function elapsedTime(position) {
  if (position === 0) return english() ? 'Day one' : 'İlk gün';
  const interval = scale.findLast(part => part.start <= position);
  const amount = interval.value + (position - interval.start) * interval.step;
  if (!english()) return amount + ' ' + interval.unit;
  const unit = { gün: 'day', ay: 'month', yıl: 'year' }[interval.unit];
  return amount + ' ' + unit + (amount === 1 ? '' : 's');
}

const stages = [
  [0, 'İlk gün dört ambalaj da biçimini koruyor.', 'On day one, all four items are still intact.'],
  [1, 'Karton suyu emiyor. Liflerine ayrılması yaklaşık 2 ay sürebilir.', 'The cardboard absorbs water. It can take about two months for the fibres to separate.'],
  [20, 'Karton yaklaşık 2 ayda dağıldı. Diğer üç ambalaj hâlâ denizde.', 'After about two months, the cardboard has fallen apart. The other three items are still in the sea.'],
  [27, 'Plastik poşetin mikroplastiklere ayrılması 10–20 yıl sürebilir.', 'A plastic bag can take 10–20 years to break down into microplastics.'],
  [49, 'Poşetten geriye mikroplastikler kaldı. Alüminyum kutunun parçalanması yaklaşık 200 yıl sürebilir.', 'Microplastics remain from the bag. The aluminium can may take about 200 years to break down.'],
  [75, 'Alüminyum kutu yaklaşık 200 yılda dağıldı. Plastik şişe hâlâ parçalanıyor.', 'After about 200 years, the aluminium can has broken down. The plastic bottle is still breaking apart.'],
  [82, 'Plastik şişenin mikroplastiklere ayrılması yaklaşık 450 yıl sürebilir.', 'A plastic bottle can take about 450 years to break down into microplastics.'],
  [100, '450 yıl sonra şişe ve poşet görünmüyor ama mikroplastikler hâlâ denizde.', 'After 450 years, the bottle and bag are out of sight, but microplastics remain in the sea.']
];

function svgElement(tag, attrs = {}) {
  const element = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [key, value] of Object.entries(attrs)) element.setAttribute(key, value);
  return element;
}

const clamp = value => Math.max(0, Math.min(value, 1));

// Komşu parçalar aynı köşeleri kullanır. Sabit desen, geri sararken de korunur.
function makePieces(svg, artwork, plastic) {
  const defs = svgElement('defs');
  const fragments = svgElement('g');
  const pieces = [];
  const columns = 8, rows = 6;
  const {width, height} = svg.viewBox.baseVal;
  const points = Array.from({length: rows + 1}, (_, y) =>
    Array.from({length: columns + 1}, (_, x) => [
      width / columns * (x + .31 * Math.sin(7*x + 13*y)),
      height / rows * (y + .29 * Math.cos(5*x + 11*y))
    ])
  );
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < columns; col++) {
      const index = row * columns + col;
      const id = artwork.id + '-' + index;
      const corners = [points[row][col], points[row][col+1], points[row+1][col+1], points[row+1][col]];
      const clip = svgElement('clipPath', {id});
      clip.append(svgElement('polygon', {points: corners.join(' ')}));
      defs.append(clip);
      const shard = svgElement('g');
      shard.append(svgElement('use', {href: '#' + artwork.id, 'clip-path': 'url(#' + id + ')'}));
      fragments.append(shard);

      const x = (col + .5) * width / columns;
      const y = (row + .5) * height / rows;
      const dx = 29 * Math.sin(23 * index) + (x - width/2) * .3;
      const dy = 20 * Math.cos(31 * index) + 8;
      const spin = 120 * Math.sin(index * 1.4);
      const delay = .2 + .18 * Math.sin(index * 37);
      const residue = plastic ? .14 + .04 * Math.cos(index) : 0;
      pieces.push(progress => {
        const amount = clamp((progress - delay) / (1 - delay));
        const scale = 1 - amount * (1 - residue);
        shard.setAttribute('transform',
          `translate(${x + dx*amount} ${y + dy*amount}) rotate(${spin*amount}) scale(${scale}) translate(${-x} ${-y})`);
      });
    }
  }
  svg.append(defs, fragments);
  return progress => {
    fragments.style.display = progress === 0 || (!plastic && progress === 1) ? 'none' : '';
    if (fragments.style.display !== 'none') pieces.forEach(draw => draw(progress));
  };
}

function prepareMaterial(figure) {
  const {start, end} = figure.dataset;
  const svg = figure.querySelector('svg');
  const artwork = svg.querySelector('g');
  const definitions = svgElement('defs');
  definitions.append(artwork);
  const whole = svgElement('use', {href: '#' + artwork.id});
  svg.append(definitions, whole);
  let drawPieces;
  let lastProgress;
  return position => {
    const progress = clamp((position - start) / (end - start));
    if (progress === lastProgress) return;
    lastProgress = progress;
    if (progress > 0 && !drawPieces) {
      drawPieces = makePieces(svg, artwork, figure.hasAttribute('data-plastic'));
    }
    whole.setAttribute('opacity', clamp(1 - progress * 6));
    drawPieces?.(progress);
  };
}

const materials = Array.from(document.querySelectorAll('.debris'), prepareMaterial);
function render() {
  const position = slider.valueAsNumber;
  const elapsed = elapsedTime(position);
  const stage = stages.findLast(([at]) => at <= position);
  const text = stage[english() ? 2 : 1];
  slider.style.setProperty('--fill', position + '%');
  clock.textContent = elapsed;
  slider.setAttribute('aria-valuetext', elapsed);
  if (caption.textContent !== text) caption.textContent = text;
  materials.forEach(draw => draw(position));
  const controls = english() ? ['Play timeline', 'Pause', 'Replay'] : ['Zamanı ilerlet', 'Durdur', 'Baştan oynat'];
  play.setAttribute('aria-label', controls[playing ? 1 : position === 100 ? 2 : 0]);
}

let playing = false;
let frame;
function stop() {
  cancelAnimationFrame(frame);
  playing = false;
  play.classList.remove('playing');
  render();
}

play.addEventListener('click', () => {
  if (playing) return stop();
  if (slider.valueAsNumber === 100) slider.value = 0;
  const initial = slider.valueAsNumber;
  const began = performance.now();
  playing = true;
  play.classList.add('playing');
  render();
  function tick(now) {
    const position = Math.min(100, initial + Math.floor((now - began) / 150));
    if (slider.valueAsNumber !== position) {
      slider.value = position;
      render();
    }
    if (position === 100) return stop();
    frame = requestAnimationFrame(tick);
  }
  frame = requestAnimationFrame(tick);
});
document.addEventListener('izmir:language', render);
slider.addEventListener('pointerdown', stop);
slider.addEventListener('input', stop);
document.addEventListener('visibilitychange', () => {
  if (document.hidden && playing) stop();
});
render();
document.querySelector('.time-controls').hidden = false;
document.querySelector('#zaman-ipucu').hidden = false;
