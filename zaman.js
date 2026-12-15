// 1973'te denize düşen PET şişe örneği, kaydırıcıdan bağımsızdır.
const year = new Date().getFullYear();
document.querySelector('#as-of').textContent = year;
document.querySelector('#years-left').textContent = 450 - (year - 1973);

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
function elapsedTime(position) {
  if (position === 0) return 'İlk gün';
  const interval = scale.findLast(part => part.start <= position);
  const amount = interval.value + (position - interval.start) * interval.step;
  return amount + ' ' + interval.unit;
}

const stages = [
  [0, 'İlk gün dört ambalaj da biçimini koruyor.'],
  [1, 'Karton suyu emiyor. Liflerine ayrılması yaklaşık 2 ay sürebilir.'],
  [20, 'Karton yaklaşık 2 ayda dağıldı. Diğer üç ambalaj hâlâ denizde.'],
  [27, 'Plastik poşetin mikroplastiklere ayrılması 10–20 yıl sürebilir.'],
  [49, 'Poşetten geriye mikroplastikler kaldı. Alüminyum kutunun parçalanması yaklaşık 200 yıl sürebilir.'],
  [75, 'Alüminyum kutu yaklaşık 200 yılda dağıldı. Plastik şişe hâlâ parçalanıyor.'],
  [82, 'Plastik şişenin mikroplastiklere ayrılması yaklaşık 450 yıl sürebilir.'],
  [100, '450 yıl sonra şişe ve poşet görünmüyor ama mikroplastikler hâlâ denizde.']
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
  const [, text] = stages.findLast(([at]) => at <= position);
  slider.style.setProperty('--fill', position + '%');
  clock.textContent = elapsed;
  slider.setAttribute('aria-valuetext', elapsed);
  if (caption.textContent !== text) caption.textContent = text;
  materials.forEach(draw => draw(position));
  if (!playing) play.setAttribute('aria-label', position === 100 ? 'Baştan oynat' : 'Zamanı ilerlet');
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
  play.setAttribute('aria-label', 'Durdur');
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
slider.addEventListener('pointerdown', stop);
slider.addEventListener('input', stop);
document.addEventListener('visibilitychange', () => {
  if (document.hidden && playing) stop();
});
render();
document.querySelector('.time-controls').hidden = false;
document.querySelector('#zaman-ipucu').hidden = false;
