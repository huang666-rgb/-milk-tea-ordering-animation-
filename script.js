// ============================================================
// 奶茶智能模拟制作系统 - 主脚本
// 技术栈：原生 HTML + CSS + JavaScript（无框架）
// 数据存储：localStorage
// ============================================================

// ======================== 奶茶数据库 ========================
const milkTeaDB = [
  { id: 1, name: "珍珠奶茶", teaBase: "红茶底", milkType: "植脂牛乳", sugar: "全糖", material: "焦糖原液", topping: "黑珍珠" },
  { id: 2, name: "波霸奶茶", teaBase: "红茶底", milkType: "鲜奶", sugar: "七分糖", material: "奶香基底", topping: "大颗波霸" },
  { id: 3, name: "四季春奶绿", teaBase: "四季春茶底", milkType: "轻乳", sugar: "五分糖", material: "清香原液", topping: "椰果" },
  { id: 4, name: "乌龙奶茶", teaBase: "炭焙乌龙底", milkType: "鲜牛乳", sugar: "三分糖", material: "烘焙风味液", topping: "西米" },
  { id: 5, name: "蜜桃乌龙奶", teaBase: "蜜桃乌龙底", milkType: "厚乳", sugar: "五分糖", material: "蜜桃果酱", topping: "冻冻" },
  { id: 6, name: "抹茶奶茶", teaBase: "抹茶茶底", milkType: "鲜奶", sugar: "七分糖", material: "抹茶粉液", topping: "红豆" },
  { id: 7, name: "可可奶茶", teaBase: "红茶底", milkType: "可可牛乳", sugar: "全糖", material: "可可酱", topping: "奥利奥碎" },
  { id: 8, name: "芝士红茶奶", teaBase: "祁门红茶底", milkType: "芝士牛乳", sugar: "五分糖", material: "芝士咸香液", topping: "奶盖碎" },
  { id: 9, name: "桂花奶绿", teaBase: "桂花绿茶底", milkType: "轻乳", sugar: "三分糖", material: "桂花蜜", topping: "桂花冻" },
  { id: 10, name: "焦糖奶茶", teaBase: "红茶底", milkType: "特调牛乳", sugar: "全糖", material: "焦糖糖浆", topping: "布丁" },
  { id: 11, name: "草莓奶茶", teaBase: "绿茶底", milkType: "果味牛乳", sugar: "五分糖", material: "草莓果浆", topping: "草莓啵啵" },
  { id: 12, name: "芒果奶茶", teaBase: "四季春底", milkType: "鲜乳", sugar: "五分糖", material: "芒果原浆", topping: "芒果西米" },
  { id: 13, name: "厚乳拿铁奶茶", teaBase: "深烘茶底", milkType: "厚牛乳", sugar: "三分糖", material: "奶香浓缩液", topping: "脆珠" },
  { id: 14, name: "蜂蜜奶茶", teaBase: "绿茶底", milkType: "鲜奶", sugar: "四分糖", material: "纯蜂蜜", topping: "芦荟果肉" },
  { id: 15, name: "红豆奶茶", teaBase: "红茶底", milkType: "植脂乳", sugar: "七分糖", material: "奶香基底", topping: "熟红豆" },
  { id: 16, name: "芋泥奶茶", teaBase: "红茶底", milkType: "鲜奶", sugar: "七分糖", material: "芋泥酱", topping: "芋圆" },
  { id: 17, name: "青提绿茶奶", teaBase: "茉莉绿茶底", milkType: "轻乳", sugar: "五分糖", material: "青提果泥", topping: "脆波波" },
  { id: 18, name: "海盐芝士奶", teaBase: "乌龙茶底", milkType: "芝士牛乳", sugar: "三分糖", material: "海盐风味液", topping: "咸奶盖" },
  { id: 19, name: "柠檬四季春", teaBase: "四季春茶底", milkType: "无糖植物乳", sugar: "二分糖", material: "香水柠檬片", topping: "寒天晶球" },
  { id: 20, name: "黑糖鲜奶茶", teaBase: "阿萨姆红茶底", milkType: "冷藏鲜奶", sugar: "全糖", material: "黑糖糖浆", topping: "琥珀珍珠" }
];

// ======================== 初始化 localStorage ========================
(function initDB() {
  if (!localStorage.getItem("milkTeaDB")) {
    localStorage.setItem("milkTeaDB", JSON.stringify(milkTeaDB));
  }
})();

// ======================== 渲染首页卡片列表 ========================
function renderCards() {
  const db = JSON.parse(localStorage.getItem("milkTeaDB")) || [];
  const cardList = document.getElementById("card-list");
  cardList.innerHTML = "";
  
  // 图片格式优先级
  const extensions = ['.jpg', '.png', '.svg'];
  
  db.forEach(function (tea) {
    const card = document.createElement("div");
    card.className = "card";
    
    // 尝试不同格式的图片
    let imgSrc = `images/${tea.id}.jpg`;
    
    card.innerHTML = `
      <img src="${imgSrc}" alt="${tea.name}" class="card-image" onerror="this.src='images/${tea.id}.png'; this.onerror=null;">
      <span class="card-name">${tea.name}</span>
    `;
    card.addEventListener("click", function () {
      startMake(tea.id);
    });
    cardList.appendChild(card);
  });
}

/**
 * 根据ID启动制作流程
 * @param {number} id - 奶茶ID
 */
function startMake(id) {
  const db = JSON.parse(localStorage.getItem("milkTeaDB")) || [];
  const tea = db.find(t => t.id === id);
  if (tea) {
    showMakePage(tea);
  }
}
renderCards();

// ======================== 制作页面逻辑 ========================

// 动画定时器数组
var makeTimers = [];

// 播放模式：auto / manual
var playMode = "auto";

// 当前步骤索引和步骤数据
var currentStepIndex = -1;
var currentSteps = [];
var currentTea = null;

// 步骤是否正在播放（防止手动模式重复点击）
var stepPlaying = false;

/**
 * 进入制作页面
 * @param {Object} tea - 选中的奶茶配方对象
 */
function showMakePage(tea) {
  currentTea = tea;
  document.getElementById("home-page").classList.add("hidden");
  document.getElementById("make-page").classList.remove("hidden");

  // ---- 重置杯子和步骤 ----
  var liquid = document.getElementById("cup-liquid");
  var seal = document.getElementById("cup-seal");
  var particles = document.getElementById("cup-particles");
  liquid.className = "cup-liquid";
  seal.classList.remove("show");
  particles.className = "cup-particles";
  particles.innerHTML = "";
  document.getElementById("step-text").textContent = "准备制作：" + tea.name;

  // ---- 更新右侧配方信息 ----
  var recipeInfo = document.getElementById("recipe-info");
  recipeInfo.innerHTML =
    '<div class="recipe-row"><span class="recipe-label">茶底</span><span class="recipe-value">' + tea.teaBase + '</span></div>' +
    '<div class="recipe-row"><span class="recipe-label">乳类型</span><span class="recipe-value">' + tea.milkType + '</span></div>' +
    '<div class="recipe-row"><span class="recipe-label">甜度</span><span class="recipe-value">' + tea.sugar + '</span></div>' +
    '<div class="recipe-row"><span class="recipe-label">基底料</span><span class="recipe-value">' + tea.material + '</span></div>' +
    '<div class="recipe-row"><span class="recipe-label">小料</span><span class="recipe-value">' + tea.topping + '</span></div>';

  // ---- 清除上一次动画定时器 ----
  makeTimers.forEach(function (t) { clearTimeout(t); });
  makeTimers = [];

  // ---- 隐藏所有容器 ----
  hideAllContainers();

  // ---- 重置吉祥物 ----
  document.getElementById("step-mascot").className = "step-mascot";

  // ---- 6 步动画定义 ----
  // container: 对应容器 DOM id
  // anim: 杯子液体 CSS 动画类名
  // mascot: 吉祥物配色类名
  // showBowl: 小料碗模式（珍珠而非液流）
  // showSeal: 显示封口膜
  currentSteps = [
    { text: "🫖 加入茶底：" + tea.teaBase, container: "teapot", anim: "anim-tea", mascot: "mascot-tea" },
    { text: "🥛 加入牛乳：" + tea.milkType, container: "milk-box", anim: "anim-milk", mascot: "mascot-milk" },
    { text: "🍬 调整糖度：" + tea.sugar, container: "sugar-jar", anim: "anim-sugar", mascot: "mascot-sugar" },
    { text: "🍯 加入配料：" + tea.material, container: "jam-bottle", anim: "anim-material", mascot: "mascot-material" },
    { text: "🧋 加入小料：" + tea.topping, container: "topping-bowl", anim: "anim-topping", mascot: "mascot-topping", showBowl: true },
    { text: "✨ 封杯完成！", container: null, anim: null, mascot: "mascot-seal", showSeal: true }
  ];

  // ---- 重置步骤索引 ----
  currentStepIndex = -1;
  stepPlaying = false;

  // ---- 重置为手动模式，让用户选择 ----
  playMode = "manual";
  document.getElementById("btn-auto").classList.remove("active");
  document.getElementById("btn-manual").classList.add("active");

  // ---- 更新按钮状态（必须在模式切换之后调用） ----
  updateNextButton();
}

/**
 * 隐藏所有倒入容器
 */
function hideAllContainers() {
  var containers = document.querySelectorAll(".pour-container");
  containers.forEach(function (c) {
    c.classList.add("hidden");
    c.classList.remove("pouring");
  });
  // 重置所有流柱
  document.querySelectorAll(".pour-stream").forEach(function (s) {
    s.style.height = "0";
    s.style.opacity = "0";
  });
  // 隐藏碗内珍珠
  var bowlPearls = document.getElementById("bowl-pearls");
  if (bowlPearls) bowlPearls.innerHTML = "";
  // 移除掉落珍珠和杯底珍珠
  document.querySelectorAll(".falling-pearl").forEach(function (p) { p.remove(); });
  document.querySelectorAll(".cup-pearl").forEach(function (p) { p.remove(); });
}

/**
 * 播放下一步
 * 自动模式和手动模式共用
 */
function playNextStep() {
  if (currentStepIndex >= currentSteps.length - 1) return;
  if (stepPlaying) return;

  currentStepIndex++;
  stepPlaying = true;
  updateNextButton();

  var step = currentSteps[currentStepIndex];
  var liquid = document.getElementById("cup-liquid");
  var seal = document.getElementById("cup-seal");

  // ---- 更新左侧步骤文字和吉祥物 ----
  document.getElementById("step-text").textContent = step.text;
  document.getElementById("step-mascot").className = "step-mascot " + step.mascot;

  // ---- 触发杯子液体 CSS 动画 ----
  if (step.anim) {
    liquid.className = "cup-liquid " + step.anim;
  }

  // ---- 激活对应容器 + 流柱 ----
  if (step.container) {
    var container = document.getElementById(step.container);
    container.classList.remove("hidden");

    // 400ms 后容器开始倾斜倒入
    makeTimers.push(setTimeout(function () {
      container.classList.add("pouring");

      // 小料碗：倾斜后开始掉落珍珠
      if (step.showBowl) {
        makeTimers.push(setTimeout(function () {
          showToppingBowl();
        }, 500));
      }

      // 1.5s 后容器停止倒入
      makeTimers.push(setTimeout(function () {
        container.classList.remove("pouring");
        // 再过 300ms 隐藏容器
        makeTimers.push(setTimeout(function () {
          container.classList.add("hidden");
          
          // 容器完全隐藏后，触发步骤完成处理
          onContainerHidden();
        }, 300));
      }, 1500));
    }, 400));
  } else {
    // 没有容器的步骤（如封杯），直接计时
    makeTimers.push(setTimeout(function () {
      onContainerHidden();
    }, 1500));
  }

  // ---- 显示封口膜 ----
  if (step.showSeal) {
    makeTimers.push(setTimeout(function () {
      seal.classList.add("show");
    }, 500));
  }

  // ---- 容器隐藏后的处理（确保完全消失后才进行下一步）----
  function onContainerHidden() {
    stepPlaying = false;
    updateNextButton();

    // 最后一步完成 → 显示成功
    if (currentStepIndex >= currentSteps.length - 1) {
      setTimeout(function () {
        showSuccess();
      }, 500);
      return;
    }

    // 自动模式：容器消失后立即继续下一步
    if (playMode === "auto") {
      makeTimers.push(setTimeout(function () {
        playNextStep();
      }, 200)); // 200ms 间隔，平滑过渡
    }
  }
}

/**
 * 更新"下一步"按钮状态
 */
function updateNextButton() {
  var btnNext = document.getElementById("btn-next");
  if (playMode === "manual") {
    btnNext.classList.remove("hidden");
    btnNext.disabled = stepPlaying || currentStepIndex >= currentSteps.length - 1;
  } else {
    btnNext.classList.add("hidden");
    btnNext.disabled = false;
  }
}

// ======================== 事件绑定 ========================
document.getElementById("btn-back").addEventListener("click", resetAndGoHome);
document.getElementById("btn-remake").addEventListener("click", resetAndGoHome);
document.getElementById("btn-next").addEventListener("click", function () {
  playNextStep();
});

// ---- 模式切换 ----
document.getElementById("btn-auto").addEventListener("click", function () {
  if (playMode === "auto") return;
  playMode = "auto";
  document.getElementById("btn-auto").classList.add("active");
  document.getElementById("btn-manual").classList.remove("active");
  // 切换到自动模式：如果还没开始或正在等待下一步，立即继续
  if (currentStepIndex < currentSteps.length - 1 && !stepPlaying) {
    playNextStep();
  }
  updateNextButton();
});

document.getElementById("btn-manual").addEventListener("click", function () {
  if (playMode === "manual") return;
  playMode = "manual";
  document.getElementById("btn-manual").classList.add("active");
  document.getElementById("btn-auto").classList.remove("active");
  updateNextButton();
});

/**
 * 显示制作成功遮罩层
 */
function showSuccess() {
  const successOverlay = document.getElementById("success-overlay");
  const successImage = document.getElementById("success-image");
  const successTeaName = document.getElementById("success-tea-name");
  
  // 设置奶茶图片
  if (currentTea) {
    successImage.src = `images/${currentTea.id}.jpg`;
    successImage.onerror = function() {
      successImage.src = `images/${currentTea.id}.png`;
    };
    successImage.alt = currentTea.name;
    successTeaName.textContent = currentTea.name;
  }
  
  successOverlay.classList.remove("hidden");
}

/**
 * 显示小料碗并执行珍珠滚入杯中的动画
 * 流程：生成珍珠 → 倾斜 → 珍珠逐颗滚入杯底堆积
 */
function showToppingBowl() {
  var bowl = document.getElementById("topping-bowl");
  var bowlPearls = document.getElementById("bowl-pearls");
  var cup = document.getElementById("cup");

  bowlPearls.innerHTML = "";

  // 在碗内生成 12 颗珍珠
  for (var i = 0; i < 12; i++) {
    var pearl = document.createElement("div");
    pearl.className = "bowl-pearl";
    pearl.setAttribute("data-idx", i);
    bowlPearls.appendChild(pearl);
  }

  // 300ms 后开始逐颗掉落珍珠
  makeTimers.push(setTimeout(function () {
    dropPearlsOneByOne(bowl, bowlPearls, cup);
  }, 300));
}

/**
 * 珍珠逐颗从碗滚入杯底并堆积
 */
function dropPearlsOneByOne(bowl, bowlPearls, cup) {
  var pearls = bowlPearls.querySelectorAll(".bowl-pearl");
  var cupRect = cup.getBoundingClientRect();
  var scene = document.getElementById("scene");
  var sceneRect = scene.getBoundingClientRect();

  var cupLeft = cupRect.left - sceneRect.left;
  var cupTop = cupRect.top - sceneRect.top;
  var cupWidth = cupRect.width;
  var cupHeight = cupRect.height;

  // 杯子口的范围（确保珍珠从杯口落入）
  var cupMouthLeft = cupLeft + cupWidth * 0.2;
  var cupMouthRight = cupLeft + cupWidth * 0.8;
  var cupMouthTop = cupTop + cupHeight * 0.1;

  pearls.forEach(function (pearl, i) {
    makeTimers.push(setTimeout(function () {
      pearl.classList.add("gone");

      var falling = document.createElement("div");
      falling.className = "falling-pearl";

      // 起点在杯子口范围内，稍微偏右（小料碗在右上角）
      var startX = cupMouthRight - 10 - Math.random() * 20;
      var startY = cupMouthTop;
      falling.style.left = startX + "px";
      falling.style.top = startY + "px";
      scene.appendChild(falling);

      // 目标位置在杯子内部底部，确保不会超出边界
      var targetLocalX = 12 + Math.random() * (cupWidth - 34);
      var targetY = cupHeight - 18 - (i % 3) * 10;

      animateFallingPearl(falling, startX, startY, targetLocalX, targetY, cup, scene, i);
    }, i * 80));
  });
}

/**
 * 珍珠掉落动画：弧线落入杯底
 */
function animateFallingPearl(el, startX, startY, targetLocalX, targetLocalY, cup, scene, index) {
  var duration = 300;
  var startTime = null;

  // 获取杯子的全局位置，用于计算目标全局坐标
  var cupRect = cup.getBoundingClientRect();
  var sceneRect = scene.getBoundingClientRect();
  var cupLeft = cupRect.left - sceneRect.left;
  var cupTop = cupRect.top - sceneRect.top;

  // 将目标本地坐标转换为全局坐标
  var targetX = cupLeft + targetLocalX;
  var targetY = cupTop + targetLocalY;

  function step(timestamp) {
    if (!startTime) startTime = timestamp;
    var progress = Math.min((timestamp - startTime) / duration, 1);
    var ease = 1 - Math.pow(1 - progress, 3);

    // 使用全局坐标进行动画
    var currentX = startX + (targetX - startX) * ease;
    var midY = Math.min(startY, targetY) - 30;
    var currentY;
    if (progress < 0.5) {
      currentY = startY + (midY - startY) * (progress * 2);
    } else {
      currentY = midY + (targetY - midY) * ((progress - 0.5) * 2);
    }

    el.style.left = currentX + "px";
    el.style.top = currentY + "px";

    if (progress < 1) {
      requestAnimationFrame(step);
    } else {
      el.remove();
      var settled = document.createElement("div");
      settled.className = "cup-pearl";
      settled.style.width = "10px";
      settled.style.height = "10px";
      settled.style.left = targetLocalX + "px";
      settled.style.bottom = (8 + (index % 3) * 9) + "px";
      cup.appendChild(settled);
    }
  }

  requestAnimationFrame(step);
}

/**
 * 重置所有状态并返回首页
 */
function resetAndGoHome() {
  // 清除动画定时器
  makeTimers.forEach(function (t) { clearTimeout(t); });
  makeTimers = [];

  // 重置步骤状态
  currentStepIndex = -1;
  currentSteps = [];
  currentTea = null;
  stepPlaying = false;

  // 隐藏成功遮罩
  document.getElementById("success-overlay").classList.add("hidden");

  // 重置杯子状态
  var liquid = document.getElementById("cup-liquid");
  var seal = document.getElementById("cup-seal");
  var particles = document.getElementById("cup-particles");
  liquid.className = "cup-liquid";
  seal.classList.remove("show");
  particles.className = "cup-particles";
  particles.innerHTML = "";

  // 隐藏所有容器
  hideAllContainers();

  // 重置吉祥物和文字
  document.getElementById("step-mascot").className = "step-mascot";
  document.getElementById("step-text").textContent = "请选择一个奶茶开始制作";
  document.getElementById("recipe-info").innerHTML = '<p class="recipe-placeholder">请选择一个奶茶开始制作</p>';

  // 切换页面
  document.getElementById("make-page").classList.add("hidden");
  document.getElementById("home-page").classList.remove("hidden");
}
