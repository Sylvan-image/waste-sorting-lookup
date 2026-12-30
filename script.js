'use strict';

/* ==========================================================================
   模拟数据
   ========================================================================== */

const CATEGORY_LIST = [
  {
    name: '可回收物',
    key: 'recyclable',
    className: 'cat-recyclable',
    bin: '蓝色桶',
    image: 'images/cat-recyclable.jpg',
    imageAlt: '成排的透明塑料瓶等待回收',
    description: '纸、塑料、玻璃、金属与织物。',
    rules: [
      '保持清洁、干燥，倒空瓶罐中的液体。',
      '纸箱压平，瓶罐尽量压扁，玻璃单独包裹。',
      '油污严重或多种材质粘连的物品不进入可回收物。'
    ],
    order: [
      '先确认不是有害垃圾。',
      '再看材质是否属于纸、塑料、玻璃、金属或织物。',
      '清洁干燥后投入蓝色可回收物桶。'
    ]
  },
  {
    name: '有害垃圾',
    key: 'hazardous',
    className: 'cat-hazardous',
    bin: '红色桶',
    image: 'images/cat-hazardous.jpg',
    imageAlt: '戴黄色手套的人把废电池放入纸盒',
    description: '药品、灯管、电池、油漆等。',
    rules: [
      '药品、灯管、电池、油漆及含汞物品单独收集。',
      '保持包装完整，灯管和温度计避免破碎。',
      '破损或泄漏时交给社区有害垃圾投放点处理。'
    ],
    order: [
      '先看包装上是否有危害标识。',
      '确认是否需要专门回收，不混入其他三类。',
      '密封后投入红色有害垃圾桶。'
    ]
  },
  {
    name: '厨余垃圾',
    key: 'kitchen',
    className: 'cat-kitchen',
    bin: '绿色桶',
    image: 'images/cat-kitchen.jpg',
    imageAlt: '有人把香蕉皮放入标有 Organic 的厨余桶',
    description: '食材废料、剩菜剩饭、瓜果皮核。',
    rules: [
      '去除塑料袋、餐盒、餐具和捆扎绳。',
      '沥干汤汁和水分，避免污染其他垃圾。',
      '大块骨头、硬壳按当地投放口径处理。'
    ],
    order: [
      '先确认是易腐烂的食物残渣。',
      '去除包装，沥干水分。',
      '投入绿色厨余垃圾桶。'
    ]
  },
  {
    name: '其他垃圾',
    key: 'other',
    className: 'cat-other',
    bin: '灰色桶',
    image: 'images/cat-other.jpg',
    imageAlt: '写有 Restmüll 字样的灰色其他垃圾桶',
    description: '前三类之外的生活废弃物。',
    rules: [
      '用过的纸巾、一次性餐具、尿不湿、猫砂等。',
      '尖锐碎片先用硬纸包裹并标注。',
      '无法判断材质或污染严重时，按其他垃圾投放。'
    ],
    order: [
      '先排除有害垃圾、可回收物和厨余垃圾。',
      '确认无法回收或已被污染。',
      '装袋后投入灰色其他垃圾桶。'
    ]
  }
];

const wasteItems = [
  {
    id: 1,
    name: '矿泉水瓶',
    aliases: ['塑料瓶', 'PET瓶'],
    category: '可回收物',
    score: 10,
    recyclable: true,
    common: true,
    tip: '倒空液体，拧下瓶盖，压扁后投入蓝色可回收物桶。'
  },
  {
    id: 2,
    name: '快递纸箱',
    aliases: ['纸箱', '瓦楞纸箱'],
    category: '可回收物',
    score: 10,
    recyclable: true,
    common: false,
    tip: '拆去胶带和面单，压平投放；被油污浸透的纸箱转入其他垃圾。'
  },
  {
    id: 3,
    name: '玻璃啤酒瓶',
    aliases: ['啤酒瓶', '玻璃瓶'],
    category: '可回收物',
    score: 8,
    recyclable: true,
    common: false,
    tip: '倒空并冲洗，保持完整；破碎玻璃需包裹后按当地要求投放。'
  },
  {
    id: 4,
    name: '旧书报',
    aliases: ['报纸', '书本'],
    category: '可回收物',
    score: 6,
    recyclable: true,
    common: false,
    tip: '去除塑料封皮，捆扎后投放；受潮发霉的纸类不再回收。'
  },
  {
    id: 5,
    name: '过期药品',
    aliases: ['药片', '胶囊'],
    category: '有害垃圾',
    score: 10,
    recyclable: false,
    common: true,
    tip: '连同内包装投入红色有害垃圾桶；不要拆散药片或冲入下水道。'
  },
  {
    id: 6,
    name: '废电池',
    aliases: ['纽扣电池', '充电电池'],
    category: '有害垃圾',
    score: 9,
    recyclable: false,
    common: false,
    tip: '充电电池、纽扣电池按有害垃圾投放；一次性干电池的处理口径以当地公告为准。'
  },
  {
    id: 7,
    name: '废灯管',
    aliases: ['荧光灯管', '节能灯'],
    category: '有害垃圾',
    score: 8,
    recyclable: false,
    common: false,
    tip: '轻放，避免破碎；已破碎的灯管用硬纸包裹并标注尖锐物。'
  },
  {
    id: 8,
    name: '废油漆桶',
    aliases: ['油漆罐', '涂料桶'],
    category: '有害垃圾',
    score: 7,
    recyclable: false,
    common: false,
    tip: '残留涂料密封后投入有害垃圾；空桶是否可回收，以当地投放点要求为准。'
  },
  {
    id: 9,
    name: '西瓜皮',
    aliases: ['果皮', '瓜皮'],
    category: '厨余垃圾',
    score: 10,
    recyclable: false,
    common: true,
    tip: '沥干水分，去除塑料袋后投入绿色厨余垃圾桶。'
  },
  {
    id: 10,
    name: '剩米饭',
    aliases: ['剩饭', '米饭'],
    category: '厨余垃圾',
    score: 9,
    recyclable: false,
    common: false,
    tip: '去除餐盒和餐具，沥干汤汁后投放。'
  },
  {
    id: 11,
    name: '菜叶',
    aliases: ['烂菜叶', '蔬菜叶'],
    category: '厨余垃圾',
    score: 8,
    recyclable: false,
    common: false,
    tip: '去除捆扎绳和包装袋，沥干后投入厨余垃圾桶。'
  },
  {
    id: 12,
    name: '鱼骨',
    aliases: ['鱼刺', '鱼骨头'],
    category: '厨余垃圾',
    score: 7,
    recyclable: false,
    common: false,
    tip: '沥干后投放；大块骨头和硬壳在部分地区按其他垃圾处理。'
  },
  {
    id: 13,
    name: '用过的纸巾',
    aliases: ['纸巾', '餐巾纸'],
    category: '其他垃圾',
    score: 10,
    recyclable: false,
    common: true,
    tip: '纸巾遇水即散，不属可回收纸类；投入灰色其他垃圾桶。'
  },
  {
    id: 14,
    name: '一次性餐具',
    aliases: ['塑料勺', '塑料餐盒'],
    category: '其他垃圾',
    score: 9,
    recyclable: false,
    common: false,
    tip: '倒净残渣后投放；污染严重的塑料餐盒不进入可回收物。'
  },
  {
    id: 15,
    name: '陶瓷碎片',
    aliases: ['碎瓷碗', '花盆碎片'],
    category: '其他垃圾',
    score: 8,
    recyclable: false,
    common: false,
    tip: '用硬纸包裹并标注尖锐物，投入其他垃圾桶。'
  },
  {
    id: 16,
    name: '烟头',
    aliases: ['烟蒂'],
    category: '其他垃圾',
    score: 6,
    recyclable: false,
    common: false,
    tip: '确认熄灭后再投放，避免引燃桶内可燃物。'
  },
  {
    id: 17,
    name: '易拉罐',
    aliases: ['铝罐', '饮料罐', '可乐罐'],
    category: '可回收物',
    score: 9,
    recyclable: true,
    common: false,
    tip: '倒空饮料，简单冲洗后压扁投放。罐口锋利的先用硬纸包住。'
  },
  {
    id: 18,
    name: '旧衣物',
    aliases: ['旧衣服', '棉衣', '外套'],
    category: '可回收物',
    score: 8,
    recyclable: true,
    common: false,
    tip: '清洗晾干后装袋投放。破旧到无法再穿时，按当地织物回收要求处理。'
  },
  {
    id: 19,
    name: '塑料玩具',
    aliases: ['玩具', '积木', '塑料模型'],
    category: '可回收物',
    score: 7,
    recyclable: true,
    common: false,
    tip: '取出电池，拆除电子元件后投放。破损尖锐的塑料件先包裹。'
  },
  {
    id: 20,
    name: '不锈钢锅',
    aliases: ['旧锅', '金属锅', '不锈钢盆'],
    category: '可回收物',
    score: 7,
    recyclable: true,
    common: false,
    tip: '清空食物残渣，擦干后投放。体积过大时联系大件回收点。'
  },
  {
    id: 21,
    name: '过期化妆品',
    aliases: ['化妆品', '面霜', '口红'],
    category: '有害垃圾',
    score: 8,
    recyclable: false,
    common: false,
    tip: '连同包装密封后投入红色有害垃圾桶。不要倒入下水道。'
  },
  {
    id: 22,
    name: '杀虫剂罐',
    aliases: ['杀虫喷雾', '农药罐', '驱虫剂'],
    category: '有害垃圾',
    score: 9,
    recyclable: false,
    common: false,
    tip: '确认罐内无残留压力，密封后投入有害垃圾。破损泄漏时交给投放点处理。'
  },
  {
    id: 23,
    name: '水银温度计',
    aliases: ['体温计', '汞温度计'],
    category: '有害垃圾',
    score: 10,
    recyclable: false,
    common: false,
    tip: '轻拿轻放，装入硬盒并标注水银。破碎后不要用手直接接触汞珠。'
  },
  {
    id: 24,
    name: '废胶片',
    aliases: ['胶卷', '底片', 'X 光片'],
    category: '有害垃圾',
    score: 7,
    recyclable: false,
    common: false,
    tip: '装入信封或纸袋，避免划伤，投入有害垃圾。大量胶片交给专门回收点。'
  },
  {
    id: 25,
    name: '香蕉皮',
    aliases: ['果皮', '香蕉壳'],
    category: '厨余垃圾',
    score: 10,
    recyclable: false,
    common: true,
    tip: '去除塑料袋和贴纸，沥干水分后投入绿色厨余垃圾桶。'
  },
  {
    id: 26,
    name: '鸡蛋壳',
    aliases: ['蛋壳', '鸡蛋皮'],
    category: '厨余垃圾',
    score: 8,
    recyclable: false,
    common: false,
    tip: '沥干后投放。带有塑料蛋托时，先把蛋托取出按其他垃圾处理。'
  },
  {
    id: 27,
    name: '茶叶渣',
    aliases: ['茶渣', '茶叶', '茶包'],
    category: '厨余垃圾',
    score: 8,
    recyclable: false,
    common: false,
    tip: '沥干后投放。茶包外袋为塑料材质时，拆开后分别投放。'
  },
  {
    id: 28,
    name: '剩面条',
    aliases: ['面条', '剩面', '汤面'],
    category: '厨余垃圾',
    score: 9,
    recyclable: false,
    common: false,
    tip: '沥干汤汁，去除餐盒和筷子后投入厨余垃圾桶。'
  },
  {
    id: 29,
    name: '尿不湿',
    aliases: ['纸尿裤', '尿片', '拉拉裤'],
    category: '其他垃圾',
    score: 9,
    recyclable: false,
    common: false,
    tip: '卷好并装袋后投放。不要把用过的尿不湿放入可回收物。'
  },
  {
    id: 30,
    name: '猫砂',
    aliases: ['猫砂盆', '膨润土猫砂', '豆腐猫砂'],
    category: '其他垃圾',
    score: 8,
    recyclable: false,
    common: false,
    tip: '装袋密封后投入其他垃圾桶。不要倒入厨余垃圾桶或下水道。'
  },
  {
    id: 31,
    name: '创可贴',
    aliases: ['创口贴', '绷带', '医用胶布'],
    category: '其他垃圾',
    score: 7,
    recyclable: false,
    common: false,
    tip: '用过的创可贴装袋后投入其他垃圾。未污染的外包装按纸类回收。'
  },
  {
    id: 32,
    name: '一次性口罩',
    aliases: ['口罩', '医用口罩', '防护口罩'],
    category: '其他垃圾',
    score: 8,
    recyclable: false,
    common: true,
    tip: '摘下后对折，装袋密封，投入其他垃圾桶。不要重复使用。'
  }
];

const sortingRules = [
  '先排除有害垃圾：药品、灯管、电池、油漆等，优先单独收集。',
  '再看是否属于厨余垃圾：食物残渣去除包装，沥干水分后投放。',
  '随后判断是否可回收：保持清洁、干燥、无污染，纸、塑料、玻璃、金属和织物按可回收物处理。',
  '不符合以上条件，或由多种材质复合且无法拆分，按其他垃圾投放。'
];

const quickRules = [
  '确认是否属于有害垃圾：药品、灯管、电池、油漆优先单独投放。',
  '确认是否属于厨余垃圾：食物残渣去除包装并沥干水分。',
  '其余物品看材质与污染程度：清洁干燥的可回收物回收，否则按其他垃圾处理。'
];

const QUIZ_POINTS = 10;
const QUIZ_SIZE = CATEGORY_LIST.length * 2;

/* ==========================================================================
   公共工具
   ========================================================================== */

function selectElement(selector, scope = document) {
  // 页面内的查询统一走 document.querySelector，局部查询时保留 scope。
  return scope === document ? document.querySelector(selector) : scope.querySelector(selector);
}

function selectElements(selector, scope = document) {
  return scope === document ? document.querySelectorAll(selector) : scope.querySelectorAll(selector);
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => {
    const entities = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    };
    return entities[character];
  });
}

function categoryMeta(name) {
  return CATEGORY_LIST.find((category) => category.name === name) || CATEGORY_LIST[3];
}

function categoryBadge(name) {
  const meta = categoryMeta(name);
  return `<span class="badge ${meta.className}">${escapeHtml(meta.name)}</span>`;
}

function countByCategory(name) {
  return wasteItems.filter((item) => item.category === name).length;
}

function normalizeQuery(value) {
  return String(value).trim().toLowerCase().replace(/\s+/g, '');
}

function formatTime(date = new Date()) {
  return date.toLocaleTimeString('zh-CN', {
    hour12: false,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  });
}

/* ==========================================================================
   日志列表
   ========================================================================== */

function ensureLogPlaceholder() {
  const list = selectElement('#logList');
  if (!list) {
    return;
  }
  list.innerHTML = '<li class="log-empty">暂无记录</li>';
}

// 追加一条操作日志；新记录插到末尾，超过 12 条时移除最早一条。
function appendLog(kind, message, tone = 'neutral') {
  const list = selectElement('#logList');
  if (!list) {
    return;
  }

  const placeholder = list.querySelector('.log-empty');
  if (placeholder) {
    placeholder.remove();
  }

  const logItem = `
    <li class="log-item log-${tone}">
      <div class="log-head">
        <span class="log-kind">${escapeHtml(kind)}</span>
        <span class="log-time">${formatTime()}</span>
      </div>
      <p class="log-message">${escapeHtml(message)}</p>
    </li>`;

  list.insertAdjacentHTML('beforeend', logItem);

  while (list.children.length > 12) {
    list.firstElementChild.remove();
  }

  list.scrollTop = list.scrollHeight;
}

function setupLogControls() {
  ensureLogPlaceholder();

  const clearButton = selectElement('#clearLog');
  if (!clearButton) {
    return;
  }

  clearButton.addEventListener('click', () => {
    ensureLogPlaceholder();
  });
}

/* ==========================================================================
   查询页
   ========================================================================== */

function renderCategoryShortcuts() {
  const list = selectElement('#categoryShortcuts');
  if (!list) {
    return;
  }

  list.innerHTML = CATEGORY_LIST.map((meta) => {
    const count = countByCategory(meta.name);
    return `
      <li>
        <button type="button" class="category-card ${meta.className}" data-category="${escapeHtml(meta.name)}" aria-label="查看${escapeHtml(meta.name)}分类说明">
          <img class="category-card-image" src="${escapeHtml(meta.image)}" alt="${escapeHtml(meta.imageAlt)}" width="1200" height="800" loading="lazy">
          <span class="category-card-body">
            <span class="category-card-name">${escapeHtml(meta.name)}</span>
            <span class="category-card-meta">${count} 条，${escapeHtml(meta.bin)}</span>
          </span>
        </button>
      </li>`;
  }).join('');
}

function openCategoryDialog(meta) {
  const dialog = selectElement('#categoryDialog');
  const body = selectElement('#categoryDialogBody');
  if (!dialog || !body) {
    return;
  }

  body.innerHTML = `
    <img class="category-dialog-image" src="${escapeHtml(meta.image)}" alt="${escapeHtml(meta.imageAlt)}" width="1200" height="800">
    <div class="category-dialog-copy">
      <p class="category-dialog-kicker">${escapeHtml(meta.bin)}</p>
      <h2 class="category-dialog-title" id="categoryDialogTitle">${escapeHtml(meta.name)}</h2>
      <p class="category-dialog-description">${escapeHtml(meta.description)}</p>
      <div class="category-dialog-columns">
        <section>
          <h3>投放规则</h3>
          <ul>${meta.rules.map((rule) => `<li>${escapeHtml(rule)}</li>`).join('')}</ul>
        </section>
        <section>
          <h3>判断顺序</h3>
          <ol>${meta.order.map((step) => `<li>${escapeHtml(step)}</li>`).join('')}</ol>
        </section>
      </div>
    </div>`;

  if (typeof dialog.showModal === 'function') {
    dialog.showModal();
  } else {
    dialog.setAttribute('open', '');
  }
  document.documentElement.classList.add('modal-open');
  document.body.classList.add('modal-open');
  window.requestAnimationFrame(() => selectElement('#closeCategoryDialog')?.focus());
}

function closeCategoryDialog() {
  const dialog = selectElement('#categoryDialog');
  if (!dialog) {
    return;
  }
  if (typeof dialog.close === 'function' && dialog.open) {
    dialog.close();
  } else {
    dialog.removeAttribute('open');
  }
  document.documentElement.classList.remove('modal-open');
  document.body.classList.remove('modal-open');
}

function initCategoryDialog() {
  const dialog = selectElement('#categoryDialog');
  if (!dialog) {
    return;
  }

  selectElement('#closeCategoryDialog')?.addEventListener('click', closeCategoryDialog);
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) {
      closeCategoryDialog();
    }
  });
  dialog.addEventListener('close', () => {
    document.documentElement.classList.remove('modal-open');
    document.body.classList.remove('modal-open');
  });
}

function renderSampleQueries() {
  const container = selectElement('#sampleQueries');
  if (!container) {
    return;
  }

  container.innerHTML = wasteItems
    .filter((item) => item.common)
    .map((item) => `<button type="button" class="sample-chip" data-query="${escapeHtml(item.name)}">${escapeHtml(item.name)}</button>`)
    .join('');
}

function renderQuickRules() {
  const list = selectElement('#quickRules');
  const count = selectElement('#quickRuleCount');
  if (!list) {
    return;
  }

  list.innerHTML = quickRules.map((rule) => `<li>${escapeHtml(rule)}</li>`).join('');
  if (count) {
    count.textContent = quickRules.length;
  }
}

function resetSearchResults() {
  const summary = selectElement('#resultSummary');
  const resultCount = selectElement('#resultCount');
  const tbody = selectElement('#resultTableBody');

  if (summary) {
    summary.className = 'result-summary is-initial';
    summary.textContent = '--';
  }

  if (resultCount) {
    resultCount.textContent = '--';
  }

  if (tbody) {
    tbody.innerHTML = '<tr class="empty-row"><td colspan="5">输入名称</td></tr>';
  }
}

function showSearchNotice(title, message) {
  const summary = selectElement('#resultSummary');
  const resultCount = selectElement('#resultCount');
  const tbody = selectElement('#resultTableBody');

  if (summary) {
    summary.className = 'result-summary is-warning';
    summary.innerHTML = `
      <span class="notice-title">${escapeHtml(title)}</span>
      <p class="notice-copy">${escapeHtml(message)}</p>`;
  }

  if (resultCount) {
    resultCount.textContent = '0 条';
  }

  if (tbody) {
    tbody.innerHTML = '<tr class="empty-row"><td colspan="5">换个名称</td></tr>';
  }
}

function renderSearchRows(items) {
  const tbody = selectElement('#resultTableBody');
  if (!tbody) {
    return;
  }

  tbody.innerHTML = items.map((item) => {
    const meta = categoryMeta(item.category);
    return `
      <tr class="row-${meta.key}">
        <td data-label="物品">
          <span class="item-name">${escapeHtml(item.name)}</span>
          <span class="item-alias">${item.aliases.map(escapeHtml).join(' / ')}</span>
        </td>
        <td data-label="分类">${categoryBadge(item.category)}</td>
        <td data-label="可回收"><span class="${item.recyclable ? 'recyclable-yes' : 'recyclable-no'}">${item.recyclable ? '可回收' : '不可回收'}</span></td>
        <td class="num" data-label="参考分">${item.score}</td>
        <td data-label="投放提示"><p class="table-tip">${escapeHtml(item.tip)}</p></td>
      </tr>`;
  }).join('');
}

// 查询完成后把结果区带回视口，避免用户停在首屏看不到反馈。
function scrollToWorkspace() {
  const workspace = selectElement('#workspace');
  if (!workspace) {
    return;
  }
  workspace.scrollIntoView({
    behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    block: 'start'
  });
}

// 按名称或别名匹配；分类快捷入口走 mode="category" 的精确分类分支。
function searchByQuery(rawQuery, mode = 'keyword') {
  const input = selectElement('#searchInput');
  const query = String(rawQuery ?? input?.value ?? '').trim();
  const normalized = normalizeQuery(query);

  if (!normalized) {
    showSearchNotice('输入物品名称', '试试矿泉水瓶或塑料瓶。');
    appendLog('查询', '未输入物品名称', 'warning');
    return;
  }

  const category = CATEGORY_LIST.find((meta) => meta.name === query);
  const isCategorySearch = mode === 'category' && Boolean(category);
  const matches = isCategorySearch
    ? wasteItems.filter((item) => item.category === category.name)
    : wasteItems.filter((item) => {
        const nameMatch = normalizeQuery(item.name).includes(normalized);
        const aliasMatch = item.aliases.some((alias) => normalizeQuery(alias).includes(normalized));
        return nameMatch || aliasMatch;
      });

  if (input) {
    input.value = query;
  }

  const summary = selectElement('#resultSummary');
  const resultCount = selectElement('#resultCount');

  if (matches.length === 0) {
    if (summary) {
      summary.className = 'result-summary is-empty';
      summary.innerHTML = `
        <span class="notice-title">未找到“${escapeHtml(query)}”</span>
        <p class="notice-copy">换个名称，或添加物品。</p>
        <div class="result-add">
          <button type="button" class="btn btn-secondary button-sm" data-open-add-item aria-haspopup="dialog" aria-controls="addItemDialog">添加物品</button>
        </div>`;
    }
    if (resultCount) {
      resultCount.textContent = '0 条';
    }
    renderSearchRows([]);
    selectElement('#resultTableBody').innerHTML = '<tr class="empty-row"><td colspan="5">无匹配记录</td></tr>';
    appendLog('查询', `“${query}”，未匹配到记录`, 'warning');
    scrollToWorkspace();
    return;
  }

  if (isCategorySearch) {
    if (summary) {
      summary.className = 'result-summary';
      summary.innerHTML = `
        <div class="match-lead">
          ${categoryBadge(category.name)}
          <div class="match-copy">
            <span class="match-kicker">分类浏览，${escapeHtml(category.bin)}</span>
            <p class="match-name">${escapeHtml(category.name)}</p>
            <p class="match-note">${escapeHtml(category.description)}</p>
          </div>
          <div class="match-score">收录<strong>${matches.length}</strong></div>
        </div>`;
    }
    appendLog('查询', `按分类查看“${category.name}”，${matches.length} 条记录`);
  } else {
    const top = matches[0];
    const meta = categoryMeta(top.category);
    if (summary) {
      summary.className = 'result-summary';
      summary.innerHTML = `
        <div class="match-lead">
          ${categoryBadge(top.category)}
          <div class="match-copy">
            <span class="match-kicker">${matches.length} 条匹配</span>
            <p class="match-name">${escapeHtml(top.name)}</p>
            <p class="match-note">${escapeHtml(top.tip)}</p>
          </div>
          <div class="match-score">参考分<strong>${top.score}</strong><span>${escapeHtml(meta.bin)}</span></div>
        </div>`;
    }
    appendLog('查询', `“${query}”，${top.category}，匹配 ${matches.length} 条`);
  }

  if (resultCount) {
    resultCount.textContent = `${matches.length} 条`;
  }

  renderSearchRows(matches);
  scrollToWorkspace();
}

function updateSearchCounts() {
  const totalCount = selectElement('#totalCount');
  const categoryCountFact = selectElement('#categoryCountFact');
  const categoryCountMeta = selectElement('#categoryCountMeta');

  if (totalCount) {
    totalCount.textContent = wasteItems.length;
  }
  if (categoryCountFact) {
    categoryCountFact.textContent = CATEGORY_LIST.length;
  }
  if (categoryCountMeta) {
    categoryCountMeta.textContent = `${CATEGORY_LIST.length} 类`;
  }
}

function clearFieldError(input, errorElement) {
  if (input) {
    input.removeAttribute('aria-invalid');
  }
  if (errorElement) {
    errorElement.textContent = '';
  }
}

function validateAddItemName() {
  const input = selectElement('#newItemName');
  const error = selectElement('#newItemNameError');
  if (!input) {
    return false;
  }
  if (!input.value.trim()) {
    input.setAttribute('aria-invalid', 'true');
    if (error) {
      error.textContent = '请填写物品名称，便于之后再次查询。';
    }
    return false;
  }
  clearFieldError(input, error);
  return true;
}

function validateAddItemTip() {
  const input = selectElement('#newItemTip');
  const error = selectElement('#newItemTipError');
  if (!input) {
    return false;
  }
  if (!input.value.trim()) {
    input.setAttribute('aria-invalid', 'true');
    if (error) {
      error.textContent = '请填写投放提示，说明这件物品该怎么处理。';
    }
    return false;
  }
  clearFieldError(input, error);
  return true;
}

function openAddItemDialog() {
  const dialog = selectElement('#addItemDialog');
  const form = selectElement('#addItemForm');
  if (!dialog || dialog.open) {
    return;
  }

  form?.reset();
  clearFieldError(selectElement('#newItemName'), selectElement('#newItemNameError'));
  clearFieldError(selectElement('#newItemTip'), selectElement('#newItemTipError'));

  if (typeof dialog.showModal === 'function') {
    dialog.showModal();
  } else {
    dialog.setAttribute('open', '');
  }

  document.documentElement.classList.add('modal-open');
  document.body.classList.add('modal-open');
  const modalBody = selectElement('.modal-body');
  if (modalBody) {
    modalBody.scrollTop = 0;
  }
  window.requestAnimationFrame(() => selectElement('#newItemName')?.focus());
}

function closeAddItemDialog() {
  const dialog = selectElement('#addItemDialog');
  if (!dialog) {
    return;
  }
  if (typeof dialog.close === 'function' && dialog.open) {
    dialog.close();
  } else {
    dialog.removeAttribute('open');
  }
  document.documentElement.classList.remove('modal-open');
  document.body.classList.remove('modal-open');
}

function submitAddItem(event) {
  event.preventDefault();
  const nameInput = selectElement('#newItemName');
  const aliasesInput = selectElement('#newItemAliases');
  const categoryInput = selectElement('#newItemCategory');
  const tipInput = selectElement('#newItemTip');

  const nameValid = validateAddItemName();
  const tipValid = validateAddItemTip();
  if (!nameValid || !tipValid) {
    if (!nameValid) {
      nameInput?.focus();
    } else {
      tipInput?.focus();
    }
    return;
  }

  const name = nameInput.value.trim();
  const aliases = (aliasesInput?.value ?? '')
    .split(/[\/／]/)
    .map((alias) => alias.trim())
    .filter(Boolean);
  const category = categoryInput?.value || '其他垃圾';
  const tip = tipInput.value.trim();

  const newItem = {
    id: Math.max(...wasteItems.map((item) => item.id), 0) + 1,
    name,
    aliases,
    category,
    score: 6,
    recyclable: category === '可回收物',
    common: false,
    tip
  };

  wasteItems.push(newItem);
  updateSearchCounts();
  renderCategoryShortcuts();
  appendLog('添加', `用户添加了新物品 [${name}]`, 'success');
  closeAddItemDialog();

  const searchInput = selectElement('#searchInput');
  if (searchInput) {
    searchInput.value = name;
  }
  searchByQuery(name);
}

function initAddItemFlow() {
  const dialog = selectElement('#addItemDialog');
  const form = selectElement('#addItemForm');
  if (!dialog || !form) {
    return;
  }

  document.addEventListener('click', (event) => {
    if (event.target.closest('[data-open-add-item]')) {
      openAddItemDialog();
    }
  });

  selectElement('#closeAddItem')?.addEventListener('click', closeAddItemDialog);
  selectElement('#cancelAddItem')?.addEventListener('click', closeAddItemDialog);
  form.addEventListener('submit', submitAddItem);

  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) {
      closeAddItemDialog();
    }
  });

  dialog.addEventListener('close', () => {
    document.documentElement.classList.remove('modal-open');
    document.body.classList.remove('modal-open');
  });

  const nameInput = selectElement('#newItemName');
  const tipInput = selectElement('#newItemTip');
  nameInput?.addEventListener('blur', validateAddItemName);
  tipInput?.addEventListener('blur', validateAddItemTip);
  nameInput?.addEventListener('input', () => {
    if (nameInput.getAttribute('aria-invalid') === 'true') {
      validateAddItemName();
    }
  });
  tipInput?.addEventListener('input', () => {
    if (tipInput.getAttribute('aria-invalid') === 'true') {
      validateAddItemTip();
    }
  });
}

function initSearchPage() {
  updateSearchCounts();

  renderCategoryShortcuts();
  renderSampleQueries();
  renderQuickRules();
  resetSearchResults();
  initAddItemFlow();
  initCategoryDialog();

  const form = selectElement('#searchForm');
  const input = selectElement('#searchInput');
  const searchButton = selectElement('#searchButton');
  const clearButton = selectElement('#clearButton');
  const categoryList = selectElement('#categoryShortcuts');
  const samples = selectElement('#sampleQueries');

  if (form) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      searchByQuery(input?.value);
    });
  }

  searchButton?.addEventListener('click', () => {
    searchByQuery(input?.value);
  });

  clearButton?.addEventListener('click', () => {
    if (input) {
      input.value = '';
    }
    resetSearchResults();
    appendLog('查询', '已清空查询条件');
    input?.focus();
  });

  categoryList?.addEventListener('click', (event) => {
    const button = event.target.closest('[data-category]');
    if (!button) {
      return;
    }
    const meta = CATEGORY_LIST.find((category) => category.name === button.dataset.category);
    if (meta) {
      openCategoryDialog(meta);
    }
  });

  samples?.addEventListener('click', (event) => {
    const button = event.target.closest('[data-query]');
    if (button) {
      searchByQuery(button.dataset.query);
    }
  });
}

/* ==========================================================================
   知识页
   ========================================================================== */

function renderCategoryFilter() {
  const select = selectElement('#categoryFilter');
  if (!select) {
    return;
  }

  CATEGORY_LIST.forEach((meta) => {
    const option = document.createElement('option');
    option.value = meta.name;
    option.textContent = `${meta.name}（${countByCategory(meta.name)}）`;
    select.appendChild(option);
  });
}

function renderCategoryStats() {
  const container = selectElement('#categoryStats');
  if (!container) {
    return;
  }

  container.innerHTML = CATEGORY_LIST.map((meta) => `
    <div class="stat-item ${meta.className}">
      <span class="stat-name">${escapeHtml(meta.name)}</span>
      <span class="stat-count">${countByCategory(meta.name)}</span>
    </div>`).join('');
}

function renderRuleList() {
  const list = selectElement('#ruleList');
  if (!list) {
    return;
  }

  list.innerHTML = sortingRules.map((rule) => `<li>${escapeHtml(rule)}</li>`).join('');
}

// 先按分类、再按关键词过滤，最后把结果行写入表格主体。
function renderKnowledgeTable() {
  const tbody = selectElement('#itemTableBody');
  const categoryFilter = selectElement('#categoryFilter');
  const searchInput = selectElement('#knowledgeSearch');
  const countLabel = selectElement('#knowledgeCount');
  const visibleCount = selectElement('#visibleCount');

  if (!tbody) {
    return;
  }

  const selectedCategory = categoryFilter?.value ?? '';
  const keyword = normalizeQuery(searchInput?.value ?? '');

  const filteredItems = wasteItems.filter((item) => {
    const categoryMatch = !selectedCategory || item.category === selectedCategory;
    const keywordMatch = !keyword
      || normalizeQuery(item.name).includes(keyword)
      || item.aliases.some((alias) => normalizeQuery(alias).includes(keyword));
    return categoryMatch && keywordMatch;
  });

  if (filteredItems.length === 0) {
    tbody.innerHTML = '<tr class="empty-row"><td colspan="6">无记录</td></tr>';
  } else {
    tbody.innerHTML = filteredItems.map((item) => {
      const meta = categoryMeta(item.category);
      return `
        <tr class="row-${meta.key}">
          <td data-label="物品"><span class="item-name">${escapeHtml(item.name)}</span></td>
          <td data-label="别名"><span class="item-alias">${item.aliases.map(escapeHtml).join(' / ')}</span></td>
          <td data-label="分类">${categoryBadge(item.category)}</td>
          <td data-label="可回收"><span class="${item.recyclable ? 'recyclable-yes' : 'recyclable-no'}">${item.recyclable ? '可回收' : '不可回收'}</span></td>
          <td class="num" data-label="参考分">${item.score}</td>
          <td data-label="投放提示"><p class="table-tip">${escapeHtml(item.tip)}</p></td>
        </tr>`;
    }).join('');
  }

  if (countLabel) {
    countLabel.textContent = `${filteredItems.length} 条`;
  }
  if (visibleCount) {
    visibleCount.textContent = filteredItems.length;
  }

  return filteredItems.length;
}

function applyKnowledgeFilter() {
  const categoryFilter = selectElement('#categoryFilter');
  const searchInput = selectElement('#knowledgeSearch');
  const selectedCategory = categoryFilter?.value || '全部分类';
  const keyword = searchInput?.value.trim() ?? '';
  const resultCount = renderKnowledgeTable();

  if (resultCount === 0) {
    appendLog('筛选', `${selectedCategory}${keyword ? `，“${keyword}”` : ''}，无匹配记录`, 'warning');
  } else {
    appendLog('筛选', `${selectedCategory}${keyword ? `，“${keyword}”` : ''}，${resultCount} 条记录`);
  }
}

function initKnowledgePage() {
  const total = selectElement('#knowledgeTotal');
  if (total) {
    total.textContent = wasteItems.length;
  }

  renderCategoryFilter();
  renderCategoryStats();
  renderRuleList();
  renderKnowledgeTable();

  const form = selectElement('#knowledgeFilterForm');
  const applyButton = selectElement('#applyFilter');
  const resetButton = selectElement('#resetFilter');
  const categoryFilter = selectElement('#categoryFilter');
  const searchInput = selectElement('#knowledgeSearch');

  form?.addEventListener('submit', (event) => {
    event.preventDefault();
    applyKnowledgeFilter();
  });

  applyButton?.addEventListener('click', applyKnowledgeFilter);

  resetButton?.addEventListener('click', () => {
    if (categoryFilter) {
      categoryFilter.value = '';
    }
    if (searchInput) {
      searchInput.value = '';
    }
    renderKnowledgeTable();
    appendLog('筛选', '已重置分类与关键词');
  });

  appendLog('载入', `分类知识，${wasteItems.length} 条记录`);
}

/* ==========================================================================
   答题页
   ========================================================================== */

let quizState = null;

function buildQuizQuestions() {
  return CATEGORY_LIST.flatMap((meta) => {
    const pool = wasteItems.filter((item) => item.category === meta.name);
    return [...pool]
      .sort(() => Math.random() - 0.5)
      .slice(0, 2);
  });
}

function updateQuizScore() {
  const scoreValue = selectElement('#scoreValue');
  const answeredCount = selectElement('#answeredCount');
  const correctCount = selectElement('#correctCount');
  const accuracyValue = selectElement('#accuracyValue');
  const progress = selectElement('#quizProgress');

  if (!quizState) {
    return;
  }

  if (scoreValue) {
    scoreValue.textContent = quizState.score;
  }
  if (answeredCount) {
    answeredCount.textContent = quizState.answered;
  }
  if (correctCount) {
    correctCount.textContent = quizState.correct;
  }
  if (accuracyValue) {
    accuracyValue.textContent = quizState.answered
      ? `${Math.round((quizState.correct / quizState.answered) * 100)}%`
      : '--';
  }
  if (progress) {
    progress.style.transform = `scaleX(${quizState.answered / quizState.questions.length})`;
  }
}

function renderQuizQuestion() {
  if (!quizState) {
    return;
  }

  const question = quizState.questions[quizState.index];
  const status = selectElement('#quizStatus');
  const itemName = selectElement('#quizItemName');
  const itemAlias = selectElement('#quizItemAlias');
  const options = selectElement('#quizOptions');
  const feedback = selectElement('#answerFeedback');
  const submitButton = selectElement('#submitAnswer');
  const nextButton = selectElement('#nextQuestion');

  if (status) {
    status.textContent = `第 ${quizState.index + 1} / ${quizState.questions.length} 题`;
  }
  if (itemName) {
    itemName.textContent = question.name;
  }
  if (itemAlias) {
    itemAlias.textContent = question.aliases.length ? `别名：${question.aliases.join(' / ')}` : '暂无别名';
  }
  if (options) {
    options.innerHTML = CATEGORY_LIST.map((meta) => `
      <label class="option ${meta.className}">
        <input type="radio" name="quizCategory" value="${escapeHtml(meta.name)}">
        <span class="option-swatch" aria-hidden="true"></span>
        <span class="option-name">${escapeHtml(meta.name)}</span>
      </label>`).join('');
  }
  if (feedback) {
    feedback.className = 'feedback is-initial';
    feedback.textContent = '--';
  }
  if (submitButton) {
    submitButton.disabled = false;
  }
  if (nextButton) {
    nextButton.disabled = true;
    nextButton.textContent = quizState.index === quizState.questions.length - 1 ? '查看结果' : '下一题';
  }

  updateQuizScore();
}

// 判断单选结果并更新得分、状态色和日志；未选择时只提示，不计入已答。
function submitQuizAnswer() {
  if (!quizState || quizState.finished) {
    return;
  }

  const question = quizState.questions[quizState.index];
  const selected = selectElement('input[name="quizCategory"]:checked');
  const feedback = selectElement('#answerFeedback');
  const options = selectElement('#quizOptions');
  const submitButton = selectElement('#submitAnswer');
  const nextButton = selectElement('#nextQuestion');

  if (!selected) {
    if (feedback) {
      feedback.className = 'feedback is-warning';
      feedback.innerHTML = '<div class="feedback-title">请选择分类</div>';
    }
    appendLog('答题', `第 ${quizState.index + 1} 题，未选择分类`, 'warning');
    return;
  }

  const selectedCategory = selected.value;
  const isCorrect = selectedCategory === question.category;
  const correctMeta = categoryMeta(question.category);

  quizState.answered += 1;
  quizState.selectedAnswer = selectedCategory;

  if (isCorrect) {
    quizState.score += QUIZ_POINTS;
    quizState.correct += 1;
    if (feedback) {
      feedback.className = 'feedback is-success';
      feedback.innerHTML = `
        <div class="feedback-title">判断正确 ${categoryBadge(question.category)}</div>
        <p>应投入${escapeHtml(correctMeta.bin)}。</p>
        <p class="answer-note">${escapeHtml(question.tip)}</p>`;
    }
    appendLog('答题', `第 ${quizState.index + 1} 题，${question.name}，判断正确，+${QUIZ_POINTS} 分`, 'success');
  } else {
    if (feedback) {
      feedback.className = 'feedback is-warning';
      feedback.innerHTML = `
        <div class="feedback-title">判断错误 ${categoryBadge(question.category)}</div>
        <p>应归入“${escapeHtml(question.category)}”。</p>
        <p class="answer-note">${escapeHtml(question.tip)}</p>`;
    }
    appendLog('答题', `第 ${quizState.index + 1} 题，${question.name}，判断错误，正确类别 ${question.category}`, 'warning');
  }

  options?.querySelectorAll('input').forEach((input) => {
    input.disabled = true;
  });

  if (submitButton) {
    submitButton.disabled = true;
  }
  if (nextButton) {
    nextButton.disabled = false;
  }

  updateQuizScore();
}

function showQuizSummary() {
  if (!quizState) {
    return;
  }

  quizState.finished = true;

  const body = selectElement('#quizBody');
  const summary = selectElement('#quizSummary');
  const status = selectElement('#quizStatus');
  const nextButton = selectElement('#nextQuestion');
  const accuracy = quizState.answered
    ? Math.round((quizState.correct / quizState.answered) * 100)
    : 0;

  if (body) {
    body.hidden = true;
  }
  if (nextButton) {
    nextButton.disabled = true;
  }
  if (status) {
    status.textContent = '已完成';
  }

  if (summary) {
    summary.hidden = false;
    summary.innerHTML = `
      <h2 class="summary-title">本轮完成</h2>
      <p class="summary-copy">共 ${quizState.answered} 题，得分 ${quizState.score} 分。</p>
      <div class="summary-figures">
        <div class="summary-figure"><span>得分</span><strong>${quizState.score}</strong></div>
        <div class="summary-figure"><span>答对</span><strong>${quizState.correct} / ${quizState.answered}</strong></div>
        <div class="summary-figure"><span>正确率</span><strong>${accuracy}%</strong></div>
      </div>
      <div class="summary-actions">
        <button type="button" class="btn btn-primary button-md" id="restartQuiz">再测一轮</button>
        <a class="btn btn-secondary button-md" href="knowledge.html">查看分类知识</a>
      </div>`;

    selectElement('#restartQuiz')?.addEventListener('click', () => {
      startQuiz();
    });
  }

  appendLog('答题', `本轮结束，${quizState.score} 分，答对 ${quizState.correct}/${quizState.answered} 题`, 'success');
}

function goToNextQuestion() {
  if (!quizState) {
    return;
  }

  if (quizState.index < quizState.questions.length - 1) {
    quizState.index += 1;
    quizState.selectedAnswer = null;
    renderQuizQuestion();
  } else {
    showQuizSummary();
  }
}

function startQuiz() {
  quizState = {
    questions: buildQuizQuestions(),
    index: 0,
    score: 0,
    answered: 0,
    correct: 0,
    selectedAnswer: null,
    finished: false
  };

  const body = selectElement('#quizBody');
  const summary = selectElement('#quizSummary');

  if (body) {
    body.hidden = false;
  }
  if (summary) {
    summary.hidden = true;
    summary.innerHTML = '';
  }

  syncQuizConfig(quizState.questions.length);
  renderQuizQuestion();
  appendLog('答题', `新一轮自测，${quizState.questions.length} 题`);
}

function syncQuizConfig(questionCount) {
  const questionTotalFact = selectElement('#quizQuestionTotalFact');
  const pointsFact = selectElement('#quizPointsFact');
  const maxScore = selectElement('#quizMaxScore');
  const answeredTotal = selectElement('#answeredTotal');
  const pointNote = selectElement('#quizPointNote');
  const sizeCopy = selectElement('#quizSizeCopy');

  if (questionTotalFact) {
    questionTotalFact.textContent = questionCount;
  }
  if (sizeCopy) {
    sizeCopy.textContent = questionCount;
  }
  if (pointsFact) {
    pointsFact.textContent = QUIZ_POINTS;
  }
  if (maxScore) {
    maxScore.textContent = questionCount * QUIZ_POINTS;
  }
  if (answeredTotal) {
    answeredTotal.textContent = questionCount;
  }
  if (pointNote) {
    pointNote.textContent = QUIZ_POINTS;
  }
}

function initQuizPage() {
  const submitButton = selectElement('#submitAnswer');
  const nextButton = selectElement('#nextQuestion');
  const form = selectElement('#quizForm');
  const finalStart = selectElement('#finalQuizStart');

  syncQuizConfig(QUIZ_SIZE);

  form?.addEventListener('submit', (event) => {
    event.preventDefault();
    submitQuizAnswer();
  });

  submitButton?.addEventListener('click', submitQuizAnswer);
  nextButton?.addEventListener('click', goToNextQuestion);

  finalStart?.addEventListener('click', () => {
    startQuiz();
    selectElement('#quiz-panel')?.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
    });
  });

  startQuiz();
}

/* ==========================================================================
   导航、滚动出现与标签揭幕
   ========================================================================== */

// 窄屏导航：整屏面板、逐项入场，关闭后焦点回到触发按钮。
function initNavMenu() {
  const toggle = selectElement('.nav-toggle');
  const menu = selectElement('#mobile-menu');
  if (!toggle || !menu) {
    return;
  }

  const links = Array.from(selectElements('.mobile-menu-link', menu));
  let lastFocused = null;

  const closeMenu = () => {
    toggle.setAttribute('aria-expanded', 'false');
    toggle.classList.remove('is-open');
    document.body.classList.remove('menu-open');
    links.forEach((link) => {
      link.classList.remove('is-visible');
      link.style.transitionDelay = '';
    });
    window.setTimeout(() => {
      if (toggle.getAttribute('aria-expanded') === 'false') {
        menu.hidden = true;
      }
    }, 500);
    lastFocused?.focus({ preventScroll: true });
  };

  const openMenu = () => {
    lastFocused = document.activeElement;
    menu.hidden = false;
    document.body.classList.add('menu-open');
    toggle.setAttribute('aria-expanded', 'true');
    toggle.classList.add('is-open');
    window.requestAnimationFrame(() => {
      links.forEach((link, index) => {
        link.style.transitionDelay = `${index * 60}ms`;
        link.classList.add('is-visible');
      });
      links[0]?.focus({ preventScroll: true });
    });
  };

  toggle.addEventListener('click', () => {
    if (toggle.getAttribute('aria-expanded') === 'true') {
      closeMenu();
    } else {
      openMenu();
    }
  });

  links.forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      closeMenu();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 900 && toggle.getAttribute('aria-expanded') === 'true') {
      closeMenu();
    }
  });
}

/* ==========================================================================
   页面入口
   ========================================================================== */

// 三个页面共用的初始化：导航与日志容器。
function initCommon() {
  setupLogControls();
  initNavMenu();

  selectElements('#navItemCount').forEach((element) => {
    element.textContent = wasteItems.length;
  });
}

document.addEventListener('DOMContentLoaded', () => {
  const page = document.body.dataset.page;

  initCommon();

  if (page === 'search') {
    initSearchPage();
  }

  if (page === 'knowledge') {
    initKnowledgePage();
  }

  if (page === 'quiz') {
    initQuizPage();
  }
});

