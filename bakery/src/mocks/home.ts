export const heroCrumbSprites = [
  'https://public.readdy.ai/ai/img_res/sandbox/3f1aaab66cd17eb8c8e3638ae7fd21c0/28afdfdf-3e7b-4ede-9fcf-ae42c6f50add_crumb-baked-1.webp',
  'https://public.readdy.ai/ai/img_res/sandbox/3f1aaab66cd17eb8c8e3638ae7fd21c0/28afdfdf-3e7b-4ede-9fcf-ae42c6f50add_crumb-baked-2.webp',
  'https://public.readdy.ai/ai/img_res/sandbox/3f1aaab66cd17eb8c8e3638ae7fd21c0/28afdfdf-3e7b-4ede-9fcf-ae42c6f50add_crumb-baked-3.webp',
  'https://public.readdy.ai/ai/img_res/sandbox/3f1aaab66cd17eb8c8e3638ae7fd21c0/28afdfdf-3e7b-4ede-9fcf-ae42c6f50add_crumb-baked-4.webp',
  'https://public.readdy.ai/ai/img_res/sandbox/3f1aaab66cd17eb8c8e3638ae7fd21c0/28afdfdf-3e7b-4ede-9fcf-ae42c6f50add_crumb-baked-5.webp',
];

// Deterministic crumb flights around the croissant's outline, px at a 1100px-wide product box (scaled at runtime).
// s = sprite, w = width, a = emit angle on the croissant ellipse (0 = right, 90 = bottom, 180 = left, 270 = top),
// dist = outward travel, up = extra rise, fall = drop at end, r = spin, t = lifetime, d = delay, m = keep on mobile
export const heroCrumbFlights = [
  { s: 0, w: 78, a: 182, dist: 300, up: 150, fall: 260, r: -320, t: 1.25, d: 0, m: true },
  { s: 1, w: 64, a: 352, dist: 280, up: 170, fall: 240, r: 360, t: 1.2, d: 0.01, m: true },
  { s: 2, w: 52, a: 215, dist: 240, up: 210, fall: 220, r: -420, t: 1.1, d: 0.02, m: true },
  { s: 3, w: 46, a: 325, dist: 260, up: 220, fall: 230, r: 300, t: 1.15, d: 0.02, m: true },
  { s: 0, w: 58, a: 160, dist: 220, up: 110, fall: 250, r: 260, t: 1.05, d: 0.03, m: true },
  { s: 4, w: 36, a: 20, dist: 230, up: 120, fall: 240, r: -280, t: 1.0, d: 0.01, m: true },
  { s: 1, w: 40, a: 250, dist: 160, up: 260, fall: 200, r: 380, t: 1.15, d: 0.04, m: true },
  { s: 2, w: 34, a: 295, dist: 170, up: 240, fall: 210, r: -340, t: 1.1, d: 0.03, m: true },
  { s: 3, w: 30, a: 140, dist: 180, up: 70, fall: 220, r: 240, t: 0.95, d: 0.05, m: true },
  { s: 4, w: 28, a: 40, dist: 190, up: 80, fall: 230, r: -220, t: 0.95, d: 0.04, m: true },
  { s: 0, w: 44, a: 200, dist: 340, up: 90, fall: 280, r: 420, t: 1.3, d: 0.06, m: false },
  { s: 1, w: 38, a: 340, dist: 330, up: 100, fall: 270, r: -400, t: 1.3, d: 0.05, m: false },
  { s: 2, w: 26, a: 230, dist: 200, up: 180, fall: 200, r: 300, t: 1.0, d: 0.07, m: false },
  { s: 3, w: 24, a: 310, dist: 210, up: 190, fall: 200, r: -260, t: 1.0, d: 0.06, m: false },
  { s: 4, w: 22, a: 115, dist: 140, up: 50, fall: 180, r: 200, t: 0.85, d: 0.08, m: false },
  { s: 4, w: 20, a: 65, dist: 150, up: 60, fall: 190, r: -200, t: 0.85, d: 0.07, m: false },
];

// Diffuse heat vapor: two seamless tiling noise fields + one emission mask traced from the croissant's upper rim.
export const heroVapor = {
  noise: [
    'https://public.readdy.ai/ai/img_res/sandbox/3f1aaab66cd17eb8c8e3638ae7fd21c0/ba1bda49-9541-45fe-8ba4-aad59943f290_vapor-noise-3.webp',
    'https://public.readdy.ai/ai/img_res/sandbox/3f1aaab66cd17eb8c8e3638ae7fd21c0/ba1bda49-9541-45fe-8ba4-aad59943f290_vapor-noise-4.webp',
  ],
  // Traced from the hero photo's real upper silhouette (top ≈ 16.7% of box at centre), spans box x 4–96%, y -16–60%.
  mask: 'https://public.readdy.ai/ai/img_res/sandbox/3f1aaab66cd17eb8c8e3638ae7fd21c0/ba1bda49-9541-45fe-8ba4-aad59943f290_vapor-mask-2.png',
};

export const heroImage = {
  src: 'https://public.readdy.ai/ai/img_res/sandbox/3f1aaab66cd17eb8c8e3638ae7fd21c0/dae56e5b-1236-4064-8146-226bddbfd4d4_hero-croissant.webp',
  alt: '暗い背景に横から光を当てて撮った、FOLD. の手折りクロワッサン',
};

export const collection = [
  {
    name: 'クロワッサン',
    note: 'バターを二十七層重ねた、砕けるような皮とはちみつ色の気泡の生地。',
    price: '¥380',
    category: 'クロワッサン',
    src: 'https://public.readdy.ai/ai/img_res/sandbox/3f1aaab66cd17eb8c8e3638ae7fd21c0/dae56e5b-1236-4064-8146-226bddbfd4d4_col-croissant.webp',
  },
  {
    name: 'カンパーニュ',
    note: '天然酵母で二十四時間。焦げた皮と、つややかな中身。',
    price: '¥780',
    category: 'パン',
    src: 'https://public.readdy.ai/ai/img_res/sandbox/3f1aaab66cd17eb8c8e3638ae7fd21c0/dae56e5b-1236-4064-8146-226bddbfd4d4_col-sourdough.webp',
  },
  {
    name: 'クイニーアマン',
    note: '焦がした縁、しっとりとして塩気のある中心。濃いめに焼き上げています。',
    price: '¥460',
    category: '焼き菓子',
    src: 'https://public.readdy.ai/ai/img_res/sandbox/3f1aaab66cd17eb8c8e3638ae7fd21c0/dae56e5b-1236-4064-8146-226bddbfd4d4_col-kouign.webp',
  },
];

export const menuImage = {
  src: 'https://public.readdy.ai/ai/img_res/sandbox/3f1aaab66cd17eb8c8e3638ae7fd21c0/dae56e5b-1236-4064-8146-226bddbfd4d4_menu-rack.webp',
  alt: '焼き上がったばかりのクロワッサンを棚に移すところ',
};

export const signatureMenu = [
  { name: 'クロワッサン', description: '国産の発酵バターで三日間かけて手折り。軽やかに砕けて、口の中でほどける。', price: '¥380', meta: '小麦・乳・卵を使用' },
  { name: 'パン・オ・ショコラ', description: 'ビターチョコレートを二本、二十七層の生地に包んで。', price: '¥420', meta: '小麦・乳・卵・大豆を使用' },
  { name: 'クイニーアマン', description: '砂糖と塩バターを折り込み、縁が琥珀色になるまで焼き上げる。', price: '¥460', meta: '小麦・乳を使用' },
  { name: 'アーモンドクロワッサン', description: '前日のクロワッサンにアーモンドクリームを詰めて、二度焼きにしています。', price: '¥520', meta: '小麦・乳・卵・アーモンドを使用' },
  { name: 'カンパーニュ', description: '天然酵母でゆっくり発酵。石窯で焦げ目をつけて焼き上げる。', price: '¥780', meta: '小麦を使用' },
  { name: 'ライ麦パン セーグル', description: '炒った種と粗挽きライ麦を混ぜ込んで。ぎゅっと詰まった、麦の香りのする中身。', price: '¥880', meta: '小麦・ごまを使用' },
];

export const timelineCroissant = {
  src: 'https://readdy.ai/api/search-image?query=A%20single%20golden%20butter%20croissant%20isolated%20on%20a%20plain%20warm%20ivory%20off-white%20seamless%20background%2C%20side%20profile%20view%2C%20soft%20even%20studio%20light%2C%20crisp%20detailed%20laminated%20layers%2C%20very%20soft%20shadow%20beneath%2C%20clean%20minimal%20product%20photography%2C%20realistic%20natural%20colours&width=800&height=600&seq=fold-timeline-croissant-01&orientation=landscape',
  alt: '朝の時間軸に置かれた、まるごとのクロワッサン',
};

export const timelineStates = [
  { key: 'whole', src: 'https://public.readdy.ai/ai/img_res/sandbox/3f1aaab66cd17eb8c8e3638ae7fd21c0/dae56e5b-1236-4064-8146-226bddbfd4d4_donut-whole.webp', alt: '焼き上がったばかりの、まるごとのクロワッサン' },
  { key: 'bite', src: 'https://public.readdy.ai/ai/img_res/sandbox/3f1aaab66cd17eb8c8e3638ae7fd21c0/dae56e5b-1236-4064-8146-226bddbfd4d4_donut-bite.webp', alt: 'ひとくち食べたところ' },
  { key: 'half', src: 'https://public.readdy.ai/ai/img_res/sandbox/3f1aaab66cd17eb8c8e3638ae7fd21c0/dae56e5b-1236-4064-8146-226bddbfd4d4_donut-half.webp', alt: '半分まで食べ進んだところ' },
  { key: 'quarter', src: 'https://public.readdy.ai/ai/img_res/sandbox/3f1aaab66cd17eb8c8e3638ae7fd21c0/dae56e5b-1236-4064-8146-226bddbfd4d4_donut-quarter.webp', alt: 'あと四分の一を残したところ' },
  { key: 'crumbs', src: 'https://public.readdy.ai/ai/img_res/sandbox/3f1aaab66cd17eb8c8e3638ae7fd21c0/dae56e5b-1236-4064-8146-226bddbfd4d4_donut-crumbs.webp', alt: '最後に残ったパンくず' },
];

export const timeline = [
  { time: '07:00', label: '窯から出たて、皮がまだ鳴っている', state: '焼きたて', frame: 0 },
  { time: '08:30', label: '最初のひとくち、皮が砕ける', state: 'ひとくち目', frame: 1 },
  { time: '10:00', label: '二杯目のコーヒーと、半分まで', state: '半分', frame: 2 },
  { time: '13:00', label: '最後の一角は、あとで食べるために', state: 'あと少し', frame: 3 },
  { time: '15:00', label: '明日の焼き上がりまで、おやすみ', state: 'パンくず', frame: 4 },
];

export const craftImages = {
  hands: {
    src: 'https://public.readdy.ai/ai/img_res/sandbox/3f1aaab66cd17eb8c8e3638ae7fd21c0/dae56e5b-1236-4064-8146-226bddbfd4d4_craft-hands.webp',
    alt: '小麦粉をふいた作業台で、折り込み生地を手でたたむ職人',
  },
  lamination: {
    src: 'https://public.readdy.ai/ai/img_res/sandbox/3f1aaab66cd17eb8c8e3638ae7fd21c0/dae56e5b-1236-4064-8146-226bddbfd4d4_craft-lamination.webp',
    alt: 'バターの層が見える、折り込み途中の生地の断面',
  },
  finished: {
    src: 'https://public.readdy.ai/ai/img_res/sandbox/3f1aaab66cd17eb8c8e3638ae7fd21c0/dae56e5b-1236-4064-8146-226bddbfd4d4_craft-finished.webp',
    alt: '黒い天板の上で冷ましている、焼きたてのクロワッサン',
  },
};

export const visitImage = {
  src: 'https://public.readdy.ai/ai/img_res/sandbox/3f1aaab66cd17eb8c8e3638ae7fd21c0/dae56e5b-1236-4064-8146-226bddbfd4d4_visit-counter.webp',
  alt: '淡い色の棚にパンが並ぶ、FOLD. のカウンター',
};

export const visitInfo = {
  address: '東京都渋谷区富ヶ谷1-14-6 メゾン代々木公園 1F',
  phone: '03-5738-0142',
  hours: [
    { day: '火〜金', time: '7:00 – 15:00' },
    { day: '土', time: '7:00 – 16:00' },
    { day: '日', time: '8:00 – 13:00' },
    { day: '月', time: '定休日' },
  ],
};

export const navLinks = [
  { href: '/collection', label: 'コレクション' },
  { href: '/story', label: '焼きの流儀' },
  { href: '/visit', label: '店舗・受取' },
];