const docs = [
  ["0", "README.md", "专栏首页"],
  ["1", "01-prompt-and-chatbot.md", "Prompt 与 Chatbot"],
  ["2", "02-structured-output.md", "Structured Output"],
  ["3", "03-embedding.md", "Embedding"],
  ["4", "04-vector-database.md", "Vector Database"],
  ["5", "05-rag.md", "RAG"],
  ["6", "06-reranking-and-search-quality.md", "Re-ranking"],
  ["7", "07-tool-calling-and-function-calling.md", "Tool Calling"],
  ["8", "08-code-interpreter-and-sandbox.md", "Code Interpreter"],
  ["9", "09-agent.md", "Agent"],
  ["10", "10-memory.md", "Memory"],
  ["11", "11-workflow.md", "Workflow"],
  ["12", "12-orchestration.md", "Orchestration"],
  ["13", "13-mcp.md", "MCP"],
  ["14", "14-skills.md", "Skills"],
  ["15", "15-computer-use.md", "Computer Use"],
  ["16", "16-multi-agent.md", "Multi-Agent"],
  ["17", "17-evaluation.md", "Evaluation"],
  ["18", "18-observability.md", "Observability"],
  ["19", "19-ai-os.md", "AI OS"],
  ["20", "20-learning-roadmap-and-architecture.md", "闭环地图"]
];

const state = {
  active: location.hash.slice(1) || "0",
  query: ""
};

const docList = document.querySelector("#docList");
const content = document.querySelector("#content");
const searchInput = document.querySelector("#searchInput");
const rawLink = document.querySelector("#rawLink");
const menuButton = document.querySelector("#menuButton");
const sidebarToggle = document.querySelector("#sidebarToggle");

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function slugify(value) {
  return value
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, "-")
    .replace(/^-|-$/g, "");
}

function inlineMarkdown(value) {
  return escapeHtml(value)
    .replace(/!\[([^\]]*)\]\(([^)]+)\)/g, (_match, alt, src) => {
      return `<img src="${src}" alt="${alt}" loading="lazy" />`;
    })
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_match, label, href) => {
      const safeHref = href.replace(/\.md(#.*?)?$/i, (_m, hash = "") => {
        const docKey = href.replace(/^\.\//, "").replace(/\.md.*$/i, "");
        const doc = getDoc(docKey);
        return `#${doc[0]}${hash}`;
      });
      return `<a href="${safeHref}">${label}</a>`;
    });
}

function renderTable(lines) {
  const rows = lines
    .filter((line) => !/^\|\s*-/.test(line))
    .map((line) => line.split("|").slice(1, -1).map((cell) => inlineMarkdown(cell.trim())));

  const [head = [], ...body] = rows;
  return [
    "<table>",
    "<thead><tr>",
    ...head.map((cell) => `<th>${cell}</th>`),
    "</tr></thead>",
    "<tbody>",
    ...body.map((row) => `<tr>${row.map((cell) => `<td>${cell}</td>`).join("")}</tr>`),
    "</tbody></table>"
  ].join("");
}

function renderMarkdown(markdown) {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const html = [];
  let paragraph = [];
  let list = [];
  let orderedList = [];
  let table = [];
  let code = [];
  let inCode = false;

  const flushParagraph = () => {
    if (!paragraph.length) return;
    html.push(`<p>${inlineMarkdown(paragraph.join(" "))}</p>`);
    paragraph = [];
  };

  const flushList = () => {
    if (!list.length) return;
    html.push(`<ul>${list.map((item) => `<li>${inlineMarkdown(item)}</li>`).join("")}</ul>`);
    list = [];
  };

  const flushOrderedList = () => {
    if (!orderedList.length) return;
    html.push(`<ol>${orderedList.map((item) => `<li>${inlineMarkdown(item)}</li>`).join("")}</ol>`);
    orderedList = [];
  };

  const flushTable = () => {
    if (!table.length) return;
    html.push(renderTable(table));
    table = [];
  };

  for (const line of lines) {
    if (line.startsWith("```")) {
      if (inCode) {
        html.push(`<pre><code>${escapeHtml(code.join("\n"))}</code></pre>`);
        code = [];
        inCode = false;
      } else {
        flushParagraph();
        flushList();
        flushOrderedList();
        flushTable();
        inCode = true;
      }
      continue;
    }

    if (inCode) {
      code.push(line);
      continue;
    }

    if (!line.trim()) {
      flushParagraph();
      flushList();
      flushOrderedList();
      flushTable();
      continue;
    }

    if (/^\|.+\|$/.test(line)) {
      flushParagraph();
      flushList();
      flushOrderedList();
      table.push(line);
      continue;
    }

    flushTable();

    const heading = line.match(/^(#{1,3})\s+(.+)$/);
    if (heading) {
      flushParagraph();
      flushList();
      flushOrderedList();
      const level = heading[1].length;
      const text = heading[2].trim();
      const id = slugify(text);
      html.push(`<h${level} id="${id}">${inlineMarkdown(text)}</h${level}>`);
      continue;
    }

    if (line.startsWith("> ")) {
      flushParagraph();
      flushList();
      flushOrderedList();
      html.push(`<blockquote>${inlineMarkdown(line.slice(2).trim())}</blockquote>`);
      continue;
    }

    const listItem = line.match(/^[-*]\s+(.+)$/);
    if (listItem) {
      flushParagraph();
      flushOrderedList();
      list.push(listItem[1].trim());
      continue;
    }

    const orderedItem = line.match(/^\d+\.\s+(.+)$/);
    if (orderedItem) {
      flushParagraph();
      flushList();
      orderedList.push(orderedItem[1].trim());
      continue;
    }

    paragraph.push(line.trim());
  }

  flushParagraph();
  flushList();
  flushOrderedList();
  flushTable();
  return html.join("\n");
}

function getDoc(key) {
  return docs.find(([id, file]) => {
    const stem = file.replace(/\.md$/, "");
    return key === id || key === stem || key === file || (key === "README" && file === "README.md");
  }) || docs[0];
}

function renderNav() {
  const query = state.query.trim().toLowerCase();
  docList.innerHTML = docs
    .filter(([id, _file, title]) => `${id} ${title}`.toLowerCase().includes(query))
    .map(([id, _file, title]) => {
      const activeClass = id === state.active ? " active" : "";
      return `<a class="doc-link${activeClass}" href="#${id}">
        <span class="doc-number">${id}</span>
        <span>${title}</span>
      </a>`;
    })
    .join("");
}

async function loadDoc(key) {
  const [id, file] = getDoc(key);
  state.active = id;
  location.hash = id;
  renderNav();
  rawLink.href = `./${file}`;
  content.innerHTML = '<p class="loading">正在载入文档...</p>';

  try {
    const response = await fetch(`./${file}`);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const markdown = await response.text();
    content.innerHTML = renderMarkdown(markdown);
    content.scrollIntoView({ block: "start" });
    document.body.classList.remove("menu-open");
    menuButton.setAttribute("aria-expanded", "false");
  } catch (error) {
    content.innerHTML = `<p class="loading">无法载入 ${file}。请通过本地服务器打开此页面。</p>`;
  }
}

function setSidebarCollapsed(collapsed) {
  document.body.classList.toggle("sidebar-collapsed", collapsed);
  sidebarToggle.setAttribute("aria-pressed", String(collapsed));
  sidebarToggle.setAttribute("aria-label", collapsed ? "展开边栏" : "收起边栏");
  sidebarToggle.querySelector("span").textContent = collapsed ? "›" : "‹";
  localStorage.setItem("notes-sidebar-collapsed", collapsed ? "1" : "0");
}

window.addEventListener("hashchange", () => loadDoc(location.hash.slice(1) || "0"));

searchInput.addEventListener("input", (event) => {
  state.query = event.target.value;
  renderNav();
});

menuButton.addEventListener("click", () => {
  const open = document.body.classList.toggle("menu-open");
  menuButton.setAttribute("aria-expanded", String(open));
});

sidebarToggle.addEventListener("click", () => {
  setSidebarCollapsed(!document.body.classList.contains("sidebar-collapsed"));
});

setSidebarCollapsed(localStorage.getItem("notes-sidebar-collapsed") === "1");
renderNav();
loadDoc(state.active);
