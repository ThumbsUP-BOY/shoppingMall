// 1. 데이터베이스 연결 시 교체할 상품 및 회원 등급 데이터
const PRODUCTS = [
  { id: 1, name: '아이스 아메리카노', category: '커피', price: 3500, stock: 30, image: './img/americano.jpg', description: '고소한 에스프레소에 얼음을 더한 깔끔한 커피.' },
  { id: 9, name: '아이스 카페 라떼', category: '커피', price: 4200, stock: 28, image: './img/cafe-latte.jpg', description: '진한 에스프레소와 신선한 우유를 시원하게.' },
  { id: 2, name: '바닐라 라떼', category: '커피', price: 4800, stock: 24, image: './img/vanilla-latte.jpg', description: '향긋한 바닐라와 부드러운 우유가 어우러진 라떼.' },
  { id: 10, name: '카푸치노', category: '커피', price: 4500, stock: 24, image: './img/cappuccino.jpg', description: '에스프레소 위에 도톰하고 부드러운 우유 거품.' },
  { id: 11, name: '카페 모카', category: '커피', price: 5000, stock: 24, image: './img/mocha.jpg', description: '에스프레소에 초콜릿과 달콤한 크림을 더한 커피.' },
  { id: 12, name: '카라멜 마키아또', category: '커피', price: 5200, stock: 24, image: './img/caramel.jpg', description: '우유와 에스프레소 위에 향긋한 카라멜 드리즐.' },
  { id: 13, name: '콜드 브루', category: '커피', price: 4800, stock: 26, image: './img/cold-brew.jpg', description: '찬물로 천천히 추출한 깊고 부드러운 커피.' },
  { id: 14, name: '플랫 화이트', category: '커피', price: 4700, stock: 24, image: './img/flat-white.jpg', description: '진한 커피 풍미와 매끄러운 스팀 밀크의 균형.' },
  { id: 3, name: '딸기 레몬 에이드', category: '음료', price: 5300, stock: 25, image: './img/strawberry.jpg', description: '상큼한 레몬과 달콤한 딸기의 청량한 만남.' },
  { id: 4, name: '라임 민트 에이드', category: '음료', price: 5000, stock: 25, image: './img/lime.jpg', description: '싱그러운 라임과 민트가 어우러진 탄산 음료.' },
  { id: 15, name: '복숭아 아이스티', category: '음료', price: 3900, stock: 30, image: './img/peach-tea.jpg', description: '달달한 복숭아 향이 가득한 시원한 아이스티.' },
  { id: 16, name: '레몬 아이스티', category: '음료', price: 3900, stock: 30, image: './img/lemon-tea.jpg', description: '깔끔한 홍차에 상큼한 레몬을 더했어요.' },
  { id: 17, name: '자몽 에이드', category: '음료', price: 5300, stock: 25, image: './img/grapefruit.jpg', description: '쌉싸름한 자몽과 달콤한 탄산의 조화.' },
  { id: 18, name: '망고 에이드', category: '음료', price: 5400, stock: 25, image: './img/mango-ade.jpg', description: '잘 익은 망고의 달콤함을 탄산과 함께.' },
  { id: 19, name: '블루 레몬 에이드', category: '음료', price: 5200, stock: 25, image: './img/blue-lemon.jpg', description: '바다처럼 맑고 시원한 블루 레몬 탄산 음료.' },
  { id: 20, name: '청포도 에이드', category: '음료', price: 5300, stock: 25, image: './img/grape.jpg', description: '아삭한 청포도의 달콤한 향과 기분 좋은 탄산.' },
  { id: 5, name: '흑당 버블티', category: '버블티', price: 5900, stock: 20, image: './img/brown-sugar.jpg', description: '달콤한 흑당과 쫀득한 타피오카 펄.' },
  { id: 6, name: '말차 버블티', category: '버블티', price: 6200, stock: 20, image: './img/matcha.jpg', description: '진한 말차와 우유, 쫀득한 펄을 함께.' },
  { id: 21, name: '초코 버블티', category: '버블티', price: 5600, stock: 22, image: './img/chocolate-boba.jpg', description: '부드러운 초콜릿 밀크와 검은 타피오카 펄.' },
  { id: 22, name: '망고 버블티', category: '버블티', price: 5900, stock: 22, image: './img/mango-boba.jpg', description: '달콤한 망고 밀크티와 쫀득한 펄의 조합.' },
  { id: 23, name: '블랙 밀크 버블티', category: '버블티', price: 5200, stock: 24, image: './img/black-tea-boba.jpg', description: '홍차 향이 은은하게 퍼지는 클래식 밀크티와 펄.' },
  { id: 24, name: '타로 버블티', category: '버블티', price: 5700, stock: 22, image: './img/taro-boba.jpg', description: '고소하고 달콤한 보랏빛 타로 밀크와 펄.' },
  { id: 25, name: '딸기 버블티', category: '버블티', price: 5900, stock: 22, image: './img/strawberry-boba.jpg', description: '핑크빛 딸기 밀크에 탱글탱글한 펄을 듬뿍.' },
  { id: 26, name: '우롱 버블티', category: '버블티', price: 5400, stock: 22, image: './img/oolong-boba.jpg', description: '구수한 우롱차와 크리미한 우유, 타피오카 펄.' },
  { id: 27, name: '옥수수 치즈 라떼', category: '괴식메뉴', price: 5900, stock: 16, image: './img/corn-cheese.jpg', description: '달콤한 옥수수 우유 위에 크림치즈 폼. 마시는 콘치즈.' },
  { id: 28, name: '간장 캐러멜 라떼', category: '괴식메뉴', price: 5500, stock: 16, image: './img/soy-caramel.jpg', description: '캐러멜 라떼에 간장을 아주 조금 더한 뜻밖의 단짠 조합.' },
  { id: 29, name: '오이 라임 에이드', category: '괴식메뉴', price: 4900, stock: 16, image: './img/cucumber-lime.jpg', description: '오이의 산뜻한 향과 라임 탄산이 만난 의외의 상쾌함.' },
  { id: 30, name: '꿀토마토 에이드', category: '괴식메뉴', price: 5200, stock: 16, image: './img/tomato-honey.jpg', description: '잘 익은 토마토와 달콤한 꿀, 청량한 탄산수의 삼중주.' },
  { id: 31, name: '청양 망고 에이드', category: '괴식메뉴', price: 5700, stock: 16, image: './img/chili-mango.jpg', description: '달콤한 망고 끝에 아주 은은한 매콤함이 찾아와요.' },
  { id: 32, name: '흑임자 블루베리 버블티', category: '괴식메뉴', price: 6500, stock: 16, image: './img/sesame-blueberry.jpg', description: '고소한 흑임자와 새콤한 블루베리, 쫀득한 펄의 만남.' },
  { id: 33, name: '군고구마 아메리카노', category: '괴식메뉴', price: 5800, stock: 16, image: './img/sweet-potato.jpg', description: '달콤한 군고구마 크림과 쌉싸름한 커피의 반전.' },
  { id: 34, name: '딸기 바질 밀크쉐이크', category: '괴식메뉴', price: 6200, stock: 16, image: './img/basil-strawberry.jpg', description: '달콤한 딸기 쉐이크에 바질의 향긋함을 더했어요.' }
];
const GRADES = [
  { id: 1, name: '브론즈', minSpend: 0, rate: 0.01 },
  { id: 2, name: '실버', minSpend: 30000, rate: 0.03 },
  { id: 3, name: '골드', minSpend: 80000, rate: 0.05 },
  { id: 4, name: 'VIP', minSpend: 150000, rate: 0.07 }
];
const SLIDES = [
  { category: '커피', label: 'COFFEE COLLECTION', title: '오늘의 시작,\n기분 좋은 한 잔.', text: '깊은 풍미와 부드러운 여운. 엄지카페의 커피를 만나보세요.', image: './img/hero-coffee.jpg', alt: '시원한 아이스 커피 두 잔' },
  { category: '음료', label: 'FRESH & FIZZY', title: '상큼하게 채우는\n나만의 휴식.', text: '과일의 싱그러움과 탄산의 청량함이 만나는 순간.', image: './img/hero-drinks.jpg', alt: '과일과 함께 놓인 상큼한 에이드' },
  { category: '버블티', label: 'BUBBLE TEA', title: '달콤한 순간,\n톡톡 터지는 행복.', text: '쫀득한 펄과 부드러운 밀크티를 함께 즐겨보세요.', image: './img/hero-bubble.jpg', alt: '타피오카 펄이 들어간 버블티' },
  { category: '괴식메뉴', label: 'THE UMJI LAB', title: '상상 밖의 조합,\n생각보다 맛있다?', text: '옥수수 치즈부터 청양 망고까지. 엄지카페의 과감한 맛 실험실.', image: './img/hero-weird.jpg', alt: '옥수수 라떼와 오이 소다, 보랏빛 버블티' }
];

// 2. 교육용 데이터 저장 계층 - 실제 서비스에서는 서버 API와 DB로 교체
const STORAGE_KEY = 'umji-cafe-v1';
const freshState = () => ({ members: [], activeMemberId: null, carts: { guest: {} }, orders: [], stock: Object.fromEntries(PRODUCTS.map(p => [p.id, p.stock])) });
function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return freshState();
    const previous = JSON.parse(raw), current = freshState();
    // 기존 가입/주문/포인트 기록 유지, 카탈로그에 존재하지 않는 과거 장바구니 상품 제거
    previous.stock = Object.fromEntries(PRODUCTS.map(p => [p.id, previous.stock?.[p.id] ?? current.stock[p.id]]));
    for (const savedCart of Object.values(previous.carts || {})) {
      for (const id of Object.keys(savedCart)) if (!PRODUCTS.some(p => p.id === Number(id))) delete savedCart[id];
    }
    return previous;
  }
  catch { return freshState(); }
}
let state = loadState();
function saveState() { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
const currentMember = () => state.members.find(m => m.id === state.activeMemberId) || null;
const cartKey = () => currentMember()?.id || 'guest';
function cart() { return state.carts[cartKey()] ||= {}; }
const getProduct = id => PRODUCTS.find(p => p.id === Number(id));
const stock = id => Math.max(0, Number(state.stock[id] ?? getProduct(id)?.stock ?? 0));
const getGrade = member => [...GRADES].reverse().find(g => member.totalSpend >= g.minSpend) || GRADES[0];
const money = n => Number(n).toLocaleString('ko-KR') + '원';
const pointText = n => Number(n).toLocaleString('ko-KR') + 'P';
const dateText = iso => new Date(iso).toLocaleString('ko-KR');
const percent = g => Math.round(g.rate * 100) + '%';
const esc = value => String(value).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const $ = id => document.getElementById(id);
const uid = () => crypto.randomUUID ? crypto.randomUUID() : Array.from(crypto.getRandomValues(new Uint8Array(16)), b => b.toString(16).padStart(2, '0')).join('');
// 체험용 로컬 계정: 원문 비밀번호는 저장하지 않습니다. 실제 서비스 인증용으로는 사용하지 마세요.
async function passwordHash(password, salt) {
  if (!crypto.subtle) throw new Error('보안 연결(HTTPS 또는 localhost)에서 이용해 주세요.');
  const data = new TextEncoder().encode(salt + ':' + password);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(digest), b => b.toString(16).padStart(2, '0')).join('');
}
function cartItems() {
  return Object.entries(cart()).map(([id, qty]) => ({ product: getProduct(id), qty: Number(qty) })).filter(i => i.product && i.qty > 0);
}
function cartTotal() { return cartItems().reduce((sum, i) => sum + i.product.price * i.qty, 0); }
function cartCount() { return cartItems().reduce((sum, i) => sum + i.qty, 0); }
function mergeGuestCart(memberId) {
  const guest = state.carts.guest || {}, own = state.carts[memberId] ||= {};
  for (const [id, qty] of Object.entries(guest)) if (getProduct(id)) own[id] = Math.min(stock(id), (own[id] || 0) + qty);
  state.carts.guest = {};
}
function setQuantity(id, qty) {
  if (!getProduct(id) || !Number.isInteger(qty) || qty < 0) return false;
  if (qty > stock(id)) { toast('남은 재고를 초과할 수 없어요.'); return false; }
  if (qty === 0) delete cart()[id]; else cart()[id] = qty;
  saveState(); renderHeader(); return true;
}
function addCart(id, qty = 1) {
  if (setQuantity(id, (cart()[id] || 0) + qty)) { toast('장바구니에 담았어요.'); return true; }
  return false;
}

// 3. 메인 화면: 슬라이드, 분류, 검색, 상품 카드
let category = '전체', query = '', slideIndex = 0, slideTimer, slidePaused = false;
let toastTimer, dialogView = '', detailQty = 1, detailId = null, authNext = null;
const categories = ['전체', ...new Set(PRODUCTS.map(p => p.category))];
function toast(message) { $('toast').textContent = message; $('toast').hidden = false; clearTimeout(toastTimer); toastTimer = setTimeout(() => { $('toast').hidden = true; }, 3200); }
function renderHeader() {
  const member = currentMember();
  $('headerActions').innerHTML = (member ? '<button class="text-btn" data-action="mypage">마이페이지</button><button class="text-btn" data-action="logout">로그아웃</button>' : '<button class="text-btn" data-action="login">로그인</button><button class="text-btn" data-action="signup">회원가입</button>') + `<button class="cart-btn" data-action="cart">장바구니 <span class="cart-badge">${cartCount()}</span></button>`;
  $('benefitAction').textContent = member ? '나의 포인트 확인' : '회원가입 · 혜택 받기';
}
function showSlide(index) {
  slideIndex = (index + SLIDES.length) % SLIDES.length;
  const slide = SLIDES[slideIndex];
  $('heroLabel').textContent = slide.label; $('heroTitle').textContent = slide.title; $('heroText').textContent = slide.text;
  $('heroImage').style.backgroundImage = `url('${slide.image}')`; $('heroImage').setAttribute('aria-label', slide.alt);
  $('heroLink').innerHTML = `${slide.category} 만나보기 <span aria-hidden="true">↗</span>`;
  $('heroLink').dataset.category = slide.category;
  $('slideDots').innerHTML = SLIDES.map((s, i) => `<button type="button" data-slide="${i}" aria-label="${s.category} 슬라이드" aria-current="${i === slideIndex}"></button>`).join('');
}
function restartSlideTimer() { clearInterval(slideTimer); if (!slidePaused) slideTimer = setInterval(() => showSlide(slideIndex + 1), 6000); }
function renderFilters() { $('filters').innerHTML = categories.map(c => `<button type="button" class="filter" data-filter="${c}" aria-pressed="${c === category}">${c}</button>`).join(''); }
function selectCategory(value, resetSearch = false) {
  category = categories.includes(value) ? value : '전체';
  if (resetSearch) { query = ''; $('searchInput').value = ''; }
  renderFilters(); renderProducts();
}
function renderProducts() {
  const list = PRODUCTS.filter(p => (category === '전체' || p.category === category) && `${p.name} ${p.category} ${p.description}`.toLocaleLowerCase('ko-KR').includes(query));
  $('productCount').textContent = `총 ${list.length}개 상품`;
  $('emptyProducts').hidden = list.length !== 0;
  $('productGrid').innerHTML = list.map(p => `<article class="product"><button type="button" class="product-image-btn" data-action="detail" data-id="${p.id}" aria-label="${p.name} 상세 보기"><img class="product-image" src="${p.image}" alt="${p.name}" loading="lazy" width="400" height="400"></button><div class="product-info"><span class="product-category">${p.category}${stock(p.id) === 0 ? ' · 품절' : ''}</span><button type="button" class="product-name" data-action="detail" data-id="${p.id}">${p.name}</button><p class="product-desc">${p.description}</p><div class="product-bottom"><span class="price">${money(p.price)}</span><button type="button" class="add-btn" data-action="add" data-id="${p.id}" aria-label="${p.name} 장바구니 담기" ${stock(p.id) === 0 ? 'disabled' : ''}>+</button></div></div></article>`).join('');
}

// 4. 상세, 장바구니, 인증, 마이페이지, 체험 주문
function openDialog(title, markup, view) {
  dialogView = view; $('dialogTitle').textContent = title; $('dialogContent').innerHTML = markup;
  if (!$('dialog').open) $('dialog').showModal();
  $('dialog').scrollTop = 0;
}
function closeDialog() { $('dialog').close(); dialogView = ''; authNext = null; }
function quantityControls(quantity, minus, plus, id, max) {
  return `<div class="quantity"><button type="button" data-action="${minus}" data-id="${id}" aria-label="수량 줄이기" ${quantity <= 1 && minus === 'detail-minus' ? 'disabled' : ''}>−</button><span aria-label="수량 ${quantity}">${quantity}</span><button type="button" data-action="${plus}" data-id="${id}" aria-label="수량 늘리기" ${quantity >= max ? 'disabled' : ''}>+</button></div>`;
}
function showDetail(id, reset = true) {
  const p = getProduct(id); if (!p) return;
  if (reset) detailQty = 1; detailId = p.id;
  const available = Math.max(0, stock(p.id) - (cart()[p.id] || 0));
  openDialog('상품 상세', `<img class="detail-picture" src="${p.image}" alt="${p.name}"><p class="product-category space-top">${p.category}</p><h3 class="detail-name">${p.name}</h3><p class="detail-description">${p.description}</p><div class="detail-meta"><div><span class="price">${money(p.price)}</span><p class="stock-text">재고 ${stock(p.id)}개 · 추가 가능 ${available}개</p></div>${quantityControls(detailQty, 'detail-minus', 'detail-plus', p.id, available)}</div><button class="btn-primary full" data-action="detail-add" ${available < detailQty ? 'disabled' : ''}>${available === 0 ? '추가 가능한 재고 없음' : `${money(p.price * detailQty)} · 장바구니 담기`}</button>`, 'detail');
}
function showCart() {
  const items = cartItems();
  if (!items.length) { openDialog('장바구니', '<p class="empty">장바구니가 비어 있어요.</p><button class="btn-primary full space-top" data-action="close">쇼핑 계속하기</button>', 'cart'); return; }
  openDialog('장바구니', `<div class="cart-list">${items.map(({product:p, qty}) => `<div class="cart-row"><img src="${p.image}" alt="${p.name}"><div><h3>${p.name}</h3><p>개당 ${money(p.price)}</p>${quantityControls(qty, 'cart-minus', 'cart-plus', p.id, stock(p.id))}</div><div class="cart-item-price">${money(qty * p.price)}<button type="button" class="remove" data-action="remove" data-id="${p.id}">삭제</button></div></div>`).join('')}</div><div class="summary"><div><span>총 상품 수량</span><span>${cartCount()}개</span></div><div><span>합계</span><strong>${money(cartTotal())}</strong></div></div><div class="dialog-actions"><button class="btn-secondary" data-action="close">쇼핑 계속</button><button class="btn-primary" data-action="checkout">체험 주문하기</button></div>`, 'cart');
}
function showAuth(mode, next = null) {
  authNext = next; const signup = mode === 'signup';
  openDialog(signup ? '회원가입' : '로그인', `<form class="form" id="authForm" data-mode="${mode}">${signup ? '<label>이름 또는 닉네임<input name="name" required maxlength="24" autocomplete="nickname" placeholder="엄지카페"></label>' : ''}<label>이메일<input name="email" type="email" required maxlength="100" autocomplete="email" placeholder="demo@example.com"></label><label>비밀번호<input name="password" type="password" required ${signup ? 'minlength="6"' : ''} maxlength="128" autocomplete="${signup ? 'new-password' : 'current-password'}" placeholder="${signup ? '6자 이상' : '비밀번호'}"></label>${signup ? '<p class="notice">가입하면 3,000P가 적립됩니다.</p>' : ''}<p class="notice">교육용으로 이 브라우저에만 회원 정보가 저장됩니다. 실제 이메일이나 실제 비밀번호 대신 체험용 정보를 사용하세요.</p><div class="error" id="authError" role="alert"></div><button class="btn-primary" type="submit">${signup ? '회원가입' : '로그인'}</button><button class="btn-secondary" type="button" data-action="${signup ? 'login' : 'signup'}">${signup ? '이미 회원이에요 · 로그인' : '처음이에요 · 회원가입'}</button></form>`, mode);
}
async function handleAuth(form) {
  const mode = form.dataset.mode, data = new FormData(form), email = String(data.get('email')).trim().toLowerCase(), password = String(data.get('password'));
  const error = $('authError'); const submit = form.querySelector('[type="submit"]'); submit.disabled = true; error.textContent = '';
  try {
    let member = state.members.find(m => m.email === email);
    if (mode === 'signup') {
      const name = String(data.get('name')).trim();
      if (!name || password.length < 6) throw new Error('이름과 6자 이상의 비밀번호를 입력해 주세요.');
      if (member) throw new Error('이미 가입된 이메일이에요.');
      const salt = uid(); const hash = await passwordHash(password, salt);
      member = { id: uid(), name, email, salt, passwordHash: hash, points: 3000, totalSpend: 0, createdAt: new Date().toISOString() };
      state.members.push(member);
    } else {
      if (!member || await passwordHash(password, member.salt) !== member.passwordHash) throw new Error('이메일 또는 비밀번호를 확인해 주세요.');
    }
    state.activeMemberId = member.id; mergeGuestCart(member.id); saveState(); renderHeader();
    const next = authNext; authNext = null;
    if (next === 'checkout') showCheckout(); else showMyPage();
    toast(mode === 'signup' ? '가입 완료! 3,000P를 적립했어요.' : '로그인했어요.');
  } catch (e) { if (error.isConnected) error.textContent = e.message; }
  finally { submit.disabled = false; }
}
function showMyPage() {
  const member = currentMember(); if (!member) { showAuth('login'); return; }
  const grade = getGrade(member), next = GRADES.find(g => g.minSpend > member.totalSpend);
  const orders = state.orders.filter(o => o.memberId === member.id).slice().reverse();
  openDialog('마이페이지', `<div class="account-card"><h3>${esc(member.name)}님 · ${grade.name} 회원</h3><div class="points">${pointText(member.points)}</div><p>${esc(member.email)} · 현재 적립률 ${percent(grade)}</p><p>누적 주문액 ${money(member.totalSpend)}${next ? ` · ${next.name}까지 ${money(next.minSpend - member.totalSpend)}` : ' · 최고 등급'}</p></div><h3>회원 등급 혜택</h3><table class="tier-table"><thead><tr><th scope="col">등급</th><th scope="col">누적 주문액</th><th scope="col">적립률</th></tr></thead><tbody>${GRADES.map(g => `<tr class="${grade.id === g.id ? 'current' : ''}"><td>${g.name}</td><td>${money(g.minSpend)} 이상</td><td>${percent(g)}</td></tr>`).join('')}</tbody></table><p class="notice">결제 직전 등급의 적립률로 포인트를 지급하고, 주문 완료 후 누적 주문액 기준으로 등급이 올라갑니다.</p><h3 class="space-top">주문 내역 (${orders.length})</h3>${orders.length ? orders.map(o => `<article class="order-card"><h3>주문 ${esc(o.id)}</h3><p>${dateText(o.createdAt)} · 체험 주문 완료</p><ul>${o.items.map(i => `<li>${esc(i.name)} × ${i.qty}개 · ${money(i.price * i.qty)}</li>`).join('')}</ul><strong>${money(o.total)} · +${pointText(o.earned)}</strong></article>`).join('') : '<p class="notice space-top">아직 주문 내역이 없어요.</p>'}<button class="btn-secondary full space-top" data-action="logout">로그아웃</button>`, 'mypage');
}
function showCheckout() {
  if (!cartItems().length) { showCart(); return; }
  const member = currentMember(); if (!member) { showAuth('login', 'checkout'); return; }
  const grade = getGrade(member), total = cartTotal(), earned = Math.floor(total * grade.rate);
  openDialog('체험 결제', `<p class="notice">실제로 돈이 빠져나가지 않으며 결제정보를 수집하지 않습니다. 주문 내역만 저장됩니다.</p><div class="summary"><div><span>주문자</span><span>${esc(member.name)}</span></div>${cartItems().map(({product:p,qty}) => `<div><span>${p.name} × ${qty}</span><span>${money(p.price * qty)}</span></div>`).join('')}<div><span>적립 예정 (${grade.name} ${percent(grade)})</span><span>+${pointText(earned)}</span></div><div><span>체험 주문 금액</span><strong>${money(total)}</strong></div></div><div class="dialog-actions"><button class="btn-secondary" data-action="cart">장바구니</button><button class="btn-primary" data-action="confirm-order">체험 결제 완료</button></div>`, 'checkout');
}
function completeOrder() {
  if (dialogView !== 'checkout') return;
  const member = currentMember(), items = cartItems();
  if (!member || !items.length) { showCart(); return; }
  if (items.some(({product,qty}) => qty > stock(product.id))) { toast('재고가 부족한 상품이 있어요. 수량을 확인해 주세요.'); showCart(); return; }
  const total = cartTotal(), grade = getGrade(member), earned = Math.floor(total * grade.rate);
  const order = { id: new Date().toISOString().slice(0,10).replaceAll('-','') + '-' + uid().slice(0,8).toUpperCase(), memberId: member.id, createdAt: new Date().toISOString(), items: items.map(({product:p,qty}) => ({ productId: p.id, name: p.name, price: p.price, qty })), total, earned, gradeId: grade.id, status: 'demo-complete' };
  state.orders.push(order); member.points += earned; member.totalSpend += total;
  items.forEach(({product,qty}) => { state.stock[product.id] = stock(product.id) - qty; });
  state.carts[member.id] = {}; saveState(); renderHeader(); renderProducts();
  openDialog('주문 완료', `<div class="success-mark" aria-hidden="true">✓</div><h3 class="center">체험 주문이 완료되었어요!</h3><p class="notice center space-top">주문번호 ${esc(order.id)} · 실제 결제 없음</p><div class="summary"><div><span>주문 금액</span><span>${money(total)}</span></div><div><span>이번 적립</span><span>+${pointText(earned)}</span></div><div><span>보유 포인트</span><strong>${pointText(member.points)}</strong></div></div><div class="dialog-actions"><button class="btn-secondary" data-action="close">쇼핑 계속</button><button class="btn-primary" data-action="mypage">주문 내역 보기</button></div>`, 'success');
}

// 5. 이벤트 연결 및 초기화
document.addEventListener('click', e => {
  const slide = e.target.closest('[data-slide]'); if (slide) { showSlide(Number(slide.dataset.slide)); restartSlideTimer(); return; }
  const nav = e.target.closest('[data-category]'); if (nav) { selectCategory(nav.dataset.category, true); return; }
  const filter = e.target.closest('[data-filter]'); if (filter) { selectCategory(filter.dataset.filter); return; }
  const button = e.target.closest('[data-action]'); if (!button || button.disabled) return;
  const id = Number(button.dataset.id), action = button.dataset.action;
  switch (action) {
    case 'login': case 'signup': showAuth(action, authNext); break;
    case 'mypage': showMyPage(); break;
    case 'logout': state.activeMemberId = null; saveState(); closeDialog(); renderHeader(); toast('로그아웃했어요.'); break;
    case 'detail': showDetail(id); break;
    case 'add': addCart(id); break;
    case 'detail-minus': detailQty = Math.max(1, detailQty - 1); showDetail(detailId, false); break;
    case 'detail-plus': detailQty = Math.min(stock(detailId) - (cart()[detailId] || 0), detailQty + 1); showDetail(detailId, false); break;
    case 'detail-add': if (addCart(detailId, detailQty)) showCart(); break;
    case 'cart': showCart(); break;
    case 'cart-minus': if (setQuantity(id, Math.max(0, (cart()[id] || 0) - 1))) showCart(); break;
    case 'cart-plus': if (setQuantity(id, (cart()[id] || 0) + 1)) showCart(); break;
    case 'remove': if (setQuantity(id, 0)) showCart(); break;
    case 'checkout': showCheckout(); break;
    case 'confirm-order': completeOrder(); break;
    case 'close': closeDialog(); break;
  }
});
document.addEventListener('submit', e => { if (e.target.id === 'authForm') { e.preventDefault(); handleAuth(e.target); } });
$('closeDialog').addEventListener('click', closeDialog);
$('dialog').addEventListener('close', () => { dialogView = ''; authNext = null; });
$('dialog').addEventListener('click', e => { if (e.target === $('dialog')) closeDialog(); });
$('prevSlide').addEventListener('click', () => { showSlide(slideIndex - 1); restartSlideTimer(); });
$('nextSlide').addEventListener('click', () => { showSlide(slideIndex + 1); restartSlideTimer(); });
$('pauseSlide').addEventListener('click', () => { slidePaused = !slidePaused; $('pauseSlide').textContent = slidePaused ? '▶' : 'Ⅱ'; $('pauseSlide').setAttribute('aria-label', slidePaused ? '슬라이드 재생' : '슬라이드 일시 정지'); restartSlideTimer(); });
$('searchInput').addEventListener('input', e => { query = e.target.value.trim().toLocaleLowerCase('ko-KR'); renderProducts(); });
$('benefitAction').addEventListener('click', () => currentMember() ? showMyPage() : showAuth('signup'));
$('benefitLevels').innerHTML = GRADES.map(g => `<div class="level"><span>${g.name}</span><strong>${percent(g)}</strong></div>`).join('');
renderHeader(); renderFilters(); renderProducts(); showSlide(0); restartSlideTimer();
