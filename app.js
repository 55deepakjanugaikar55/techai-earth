const articles = [
  {
    "id": "ai-beginners-guide",
    "file": "ai-beginners-guide.html",
    "category": "AI & Machine Learning",
    "date": "December 26, 2026",
    "read": "7 min read",
    "title": "What Is Artificial Intelligence? A Beginner's Guide",
    "excerpt": "Understand what AI is, how it learns patterns, where it is used and why human judgement still matters.",
    "glyph": "AI",
    "art": "linear-gradient(135deg,#174b68,#27215f)"
  },
  {
    "id": "useful-ai-tools",
    "file": "useful-ai-tools.html",
    "category": "AI Tools",
    "date": "December 26, 2026",
    "read": "8 min read",
    "title": "How to Choose Useful AI Tools: A Practical Checklist",
    "excerpt": "A straightforward way to compare AI tools by task, quality, privacy, cost and ease of use.",
    "glyph": "✳",
    "art": "linear-gradient(135deg,#315b55,#1b2857)"
  },
  {
    "id": "ai-business-world",
    "file": "ai-business-world.html",
    "category": "Technology",
    "date": "December 26, 2026",
    "read": "7 min read",
    "title": "How AI Is Changing the Business World",
    "excerpt": "Explore practical business uses of AI, from customer support and reporting to operations and decision-making.",
    "glyph": "⌘",
    "art": "linear-gradient(135deg,#543b83,#172d55)"
  },
  {
    "id": "chatgpt-vs-gemini",
    "file": "chatgpt-vs-gemini.html",
    "category": "AI Tools",
    "date": "December 26, 2026",
    "read": "8 min read",
    "title": "ChatGPT vs Google Gemini: How to Compare AI Assistants",
    "excerpt": "Compare AI assistants by the work you need done, rather than relying on one-size-fits-all rankings.",
    "glyph": "↗",
    "art": "linear-gradient(135deg,#6a456e,#25345e)"
  },
  {
    "id": "better-ai-prompts",
    "file": "better-ai-prompts.html",
    "category": "How-To Guides",
    "date": "December 26, 2026",
    "read": "6 min read",
    "title": "How to Write Better Prompts for AI",
    "excerpt": "Use a repeatable prompt structure to get clearer, more relevant and easier-to-check AI responses.",
    "glyph": "◇",
    "art": "linear-gradient(135deg,#225b78,#25315e)"
  }
];
const grid=document.getElementById("articleGrid");
const search=document.getElementById("articleSearch");
const empty=document.getElementById("emptyState");
let activeFilter="All";
function renderArticles(){
  const term=(search?.value||"").toLowerCase().trim();
  const filtered=articles.filter(a=>(activeFilter==="All"||a.category===activeFilter)&&(`${a.title} ${a.excerpt} ${a.category}`).toLowerCase().includes(term));
  grid.innerHTML=filtered.map(a=>`<article class="article-card">
    <div class="article-art" style="--art:${a.art}"><span class="article-glyph">${a.glyph}</span></div>
    <div class="article-body"><div class="article-meta"><span class="article-category">${a.category}</span><span>${a.read}</span></div>
    <h3>${a.title}</h3><p>${a.excerpt}</p><a class="read-link" href="${a.file}">Read article <span>→</span></a></div></article>`).join("");
  empty.hidden=filtered.length!==0;
  document.querySelectorAll(".filter-pill").forEach(b=>b.classList.toggle("selected",b.dataset.filter===activeFilter));
}
document.querySelectorAll(".filter-pill").forEach(b=>b.addEventListener("click",()=>{activeFilter=b.dataset.filter;renderArticles()}));
document.querySelectorAll(".category-card").forEach(b=>b.addEventListener("click",()=>{activeFilter=b.dataset.filter;renderArticles()}));
document.getElementById("clearFilter")?.addEventListener("click",()=>{activeFilter="All";if(search)search.value="";renderArticles()});
search?.addEventListener("input",renderArticles);
const year=document.getElementById("year"); if(year) year.textContent=new Date().getFullYear();
document.getElementById("menuToggle")?.addEventListener("click",()=>{const nav=document.getElementById("mainNav");const open=nav.classList.toggle("open");document.getElementById("menuToggle").setAttribute("aria-expanded",String(open))});
const newsletterForm=document.getElementById("newsletterForm");
newsletterForm?.addEventListener("submit",e=>{e.preventDefault();const msg=document.getElementById("newsletterMessage");if(msg)msg.textContent="Thanks for your interest. Newsletter subscriptions are not enabled yet; please use the Contact page to get in touch.";});
renderArticles();
