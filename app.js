const articles = [
  {id:"ai-basics",category:"AI & Machine Learning",date:"Coming soon",read:"6 min read",title:"Artificial Intelligence, Explained in Simple Words",excerpt:"A beginner-friendly introduction to what AI is, how it works and where you may already be using it.",glyph:"AI",art:"linear-gradient(135deg,#174b68,#27215f)"},
  {id:"free-ai-tools",category:"AI Tools",date:"Coming soon",read:"8 min read",title:"How to Choose Useful Free AI Tools",excerpt:"A practical checklist for comparing AI tools, checking limitations and choosing the right tool for a task.",glyph:"✳",art:"linear-gradient(135deg,#315b55,#1b2857)"},
  {id:"tech-trends",category:"Technology",date:"Coming soon",read:"5 min read",title:"Technology Trends Worth Understanding",excerpt:"A clear look at emerging technology themes and the questions curious readers should ask.",glyph:"⌘",art:"linear-gradient(135deg,#543b83,#172d55)"},
  {id:"prompting",category:"How-To Guides",date:"Coming soon",read:"7 min read",title:"How to Write Better Prompts for AI",excerpt:"Learn a simple structure for giving AI tools context, a clear task and useful output instructions.",glyph:"↗",art:"linear-gradient(135deg,#6a456e,#25345e)"},
  {id:"ai-safety",category:"AI & Machine Learning",date:"Coming soon",read:"6 min read",title:"Using AI Responsibly: A Beginner's Checklist",excerpt:"Understand privacy, accuracy, bias and why important information should always be checked.",glyph:"◇",art:"linear-gradient(135deg,#225b78,#25315e)"},
  {id:"digital-workflow",category:"Technology",date:"Coming soon",read:"5 min read",title:"Build a Simpler Digital Workflow",excerpt:"Small ways to organise your digital work, reduce repetitive tasks and stay focused.",glyph:"◎",art:"linear-gradient(135deg,#455c85,#29204e)"}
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
    <h3>${a.title}</h3><p>${a.excerpt}</p><a class="read-link" href="article.html?id=${encodeURIComponent(a.id)}">Explore topic <span>→</span></a></div></article>`).join("");
  empty.hidden=filtered.length!==0;
  document.querySelectorAll(".filter-pill").forEach(b=>b.classList.toggle("selected",b.dataset.filter===activeFilter));
}
document.querySelectorAll(".filter-pill").forEach(b=>b.addEventListener("click",()=>{activeFilter=b.dataset.filter;renderArticles()}));
document.querySelectorAll(".category-card").forEach(b=>b.addEventListener("click",()=>{activeFilter=b.dataset.filter;renderArticles()}));
document.getElementById("clearFilter")?.addEventListener("click",()=>{activeFilter="All";if(search)search.value="";renderArticles()});
search?.addEventListener("input",renderArticles);
document.getElementById("year").textContent=new Date().getFullYear();
document.getElementById("menuToggle")?.addEventListener("click",()=>{const nav=document.getElementById("mainNav");const open=nav.classList.toggle("open");document.getElementById("menuToggle").setAttribute("aria-expanded",String(open))});
document.getElementById("newsletterForm")?.addEventListener("submit",e=>{e.preventDefault();document.getElementById("newsletterMessage").textContent="Thanks! This demo form is not connected to an email list yet.";});
renderArticles();