const PROFILE = "https://www.xiaohongshu.com/user/profile/692b205d00000000370014fe";
// 已发布 16 篇，最新在前。url 为空表示无原文链接，跳账号主页。
const POSTS = [
  {title:"dict-=说一个记五个", date:"2026-12-31", cat:"词根记词", cover:"assets/covers/post16.jpg", url:"https://www.xiaohongshu.com/explore/6b2fe9a4000000000202c81c"},
  {title:"每日高级句⑥倒装句", date:"2026-12-31", cat:"每日高级句", cover:"assets/covers/post15.jpg", url:"https://www.xiaohongshu.com/explore/6b2fe914000000000202c6ef"},
  {title:"had I spot写错了", date:"2026-12-31", cat:"改错复盘", cover:"assets/covers/post14.jpg", url:"https://www.xiaohongshu.com/explore/6b2fe883000000000b005566"},
  {title:"每日高级句⑤天花板句", date:"2026-12-31", cat:"每日高级句", cover:"assets/covers/post13.jpg", url:"https://www.xiaohongshu.com/explore/6b2fc2ca00000000130075c1"},
  {title:"spect-一个词根五个词", date:"2026-12-31", cat:"词根记词", cover:"assets/covers/post12.jpg", url:"https://www.xiaohongshu.com/explore/6b2fc25a000000000a03ffe4"},
  {title:"每日高级句④：比喻句，续写的点睛笔", date:"2026-12-31", cat:"每日高级句", cover:"assets/covers/post11.jpg", url:"https://www.xiaohongshu.com/explore/6b2fc1ce000000001203dbd1"},
  {title:"七选五四钩子法", date:"2026-12-31", cat:"题型方法", cover:"assets/covers/post10.jpg", url:""},
  {title:"每日高级句③动作句", date:"2026-12-30", cat:"每日高级句", cover:"assets/covers/post09.jpg", url:""},
  {title:"应用文开头结尾模板", date:"2026-12-30", cat:"应用文", cover:"assets/covers/post08.jpg", url:""},
  {title:"每日高级句②情感句", date:"2026-12-29", cat:"每日高级句", cover:"assets/covers/post07.jpg", url:""},
  {title:"22处错误里5处是拼写", date:"2026-12-29", cat:"改错复盘", cover:"assets/covers/post06.jpg", url:""},
  {title:"每日高级句①无灵主语", date:"2026-12-28", cat:"每日高级句", cover:"assets/covers/post05.jpg", url:""},
  {title:"一个词根记三个词：sid-=坐", date:"2026-12-28", cat:"词根记词", cover:"assets/covers/post04.jpg", url:""},
  {title:"续写100句免费领", date:"2026-12-27", cat:"资料", cover:"assets/covers/post03.jpg", url:"https://www.xiaohongshu.com/explore/6b2fe7c0000000002a0059ae"},
  {title:"formidable我用错了两次：高级词的词性家族", date:"2026-12-26", cat:"改错复盘", cover:"assets/covers/post02.jpg", url:""},
  {title:"读后续写20分和23分，差的不是高级词", date:"2026-12-26", cat:"题型方法", cover:"assets/covers/post01.jpg", url:"https://www.xiaohongshu.com/explore/6b2fb5670000000004018ec0"}
];
const VIDEOS = [
  {title:"介绍小陈同学", desc:"80 秒竖屏 · 中文旁白 · 四语字幕（中英韩泰）", src:"assets/videos/intro.mp4", poster:"assets/posters/intro.jpg"},
  {title:"Hope is a stubborn flame…", desc:"8 秒句子视频 · 希望是倔强的火焰", src:"assets/videos/hope.mp4", poster:"assets/posters/hope.jpg"},
  {title:"Grief is a tide…", desc:"8 秒句子视频 · 悲伤是潮汐", src:"assets/videos/grief.mp4", poster:"assets/posters/grief.jpg"},
  {title:"Memory is a fading photograph…", desc:"8 秒句子视频 · 记忆是褪色的照片", src:"assets/videos/memory.mp4", poster:"assets/posters/memory.jpg"}
];
const UPCOMING = [
  {when:"2027-01-01 12:30", title:"长难句三刀拆解法", cat:"题型方法"},
  {when:"2027-01-01 19:30", title:"influential词性坑", cat:"改错复盘"},
  {when:"2027-01-02 12:30", title:"每日高级句⑪慢镜头", cat:"每日高级句"},
  {when:"2027-01-02 19:30", title:"每日高级句⑫结尾升华", cat:"每日高级句"},
  {when:"2027-01-03 12:30", title:"介绍小陈同学（视频）", cat:"视频"},
  {when:"2027-01-03 19:30", title:"每日高级句⑦独立主格", cat:"每日高级句"},
  {when:"2027-01-04 12:30", title:"建议信正文三段式", cat:"应用文"},
  {when:"2027-01-04 19:30", title:"每日高级句⑧非谓语", cat:"每日高级句"},
  {when:"2027-01-05 12:30", title:"make sense用反了", cat:"改错复盘"},
  {when:"2027-01-05 19:30", title:"每日高级句⑨身体反应", cat:"每日高级句"},
  {when:"2027-01-06 12:30", title:"rupt-=破一个记四个", cat:"词根记词"},
  {when:"2027-01-06 19:30", title:"每日高级句⑩环境烘托", cat:"每日高级句"}
];

const CATS = ["全部","每日高级句","词根记词","改错复盘","应用文","题型方法","资料"];
let activeCat = "全部";
const filtersEl = document.getElementById("filters");
const gridEl = document.getElementById("postGrid");
const countEl = document.getElementById("count");
const emptyEl = document.getElementById("empty");
const searchEl = document.getElementById("search");

CATS.forEach(cat => {
  const b = document.createElement("button");
  b.textContent = cat;
  if (cat === activeCat) b.classList.add("active");
  b.addEventListener("click", () => {
    activeCat = cat;
    filtersEl.querySelectorAll("button").forEach(x => x.classList.toggle("active", x.textContent === cat));
    render();
  });
  filtersEl.appendChild(b);
});
searchEl.addEventListener("input", render);

function render() {
  const q = searchEl.value.trim().toLowerCase();
  const list = POSTS.filter(p =>
    (activeCat === "全部" || p.cat === activeCat) &&
    (!q || p.title.toLowerCase().includes(q) || p.cat.includes(q)));
  gridEl.innerHTML = list.map((p, i) => `
    <a class="card" style="--i:${i}" href="${p.url || PROFILE}" target="_blank" rel="noopener">
      <img src="${p.cover}" alt="${p.title}封面" loading="lazy">
      <span class="card-body">
        <span class="tag">${p.cat}</span>
        <h3>${p.title}</h3>
        <span class="meta">${p.date} · ${p.url ? "看原文" : "在主页查看"}</span>
      </span>
    </a>`).join("");
  countEl.textContent = `共 ${list.length} 篇`;
  countEl.classList.remove("pop"); void countEl.offsetWidth; countEl.classList.add("pop");
  emptyEl.hidden = list.length > 0;
}
render();

document.getElementById("videoGrid").innerHTML = VIDEOS.map(v => `
  <div class="video-card">
    <video src="${v.src}" poster="${v.poster}" controls preload="none" playsinline></video>
    <div class="card-body"><h3>${v.title}</h3><p>${v.desc}</p></div>
  </div>`).join("");

document.getElementById("upcomingList").innerHTML = UPCOMING.map(u => `
  <li><time>${u.when}</time><span>${u.title}</span><span class="cat">${u.cat}</span></li>`).join("");

/* ===== 动效层：标题逐字浮现 / 数字滚动 / 区块进入浮现 ===== */
(function () {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // 标题逐字拆分（React Bits 式浮现），减动效时保持原样
  const h1 = document.querySelector("h1");
  if (h1 && !reduced) {
    const text = h1.textContent;
    h1.setAttribute("aria-label", text);
    h1.innerHTML = [...text].map((c, i) =>
      `<span class="ch" style="--i:${i}" aria-hidden="true">${c}</span>`).join("");
  }

  // 统计数字滚动（NumberFlow 式），进入视口触发一次
  const counters = document.querySelectorAll("[data-count]");
  const runCount = el => {
    const target = +el.dataset.count;
    if (reduced) { el.textContent = target; return; }
    const dur = 900, t0 = performance.now();
    const tick = now => {
      const p = Math.min((now - t0) / dur, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 4)));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  // 区块浮现：JS 才加 .reveal，无 JS 时内容照常可见
  const revealEls = document.querySelectorAll(".section h2, .section-note, .toolbar, .video-card, .resource-card, .upcoming-list li");
  if (!reduced && "IntersectionObserver" in window) {
    revealEls.forEach((el, i) => {
      el.classList.add("reveal");
      el.style.setProperty("--d", (i % 4) * 70 + "ms");
    });
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    revealEls.forEach(el => io.observe(el));

    const cio = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) { runCount(e.target); cio.unobserve(e.target); }
      });
    }, { threshold: 0.6 });
    counters.forEach(el => cio.observe(el));
  } else {
    counters.forEach(runCount);
  }
})();
