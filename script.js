// 페이지별로 필요한 기능만 실행하기 위해 data-page 속성 사용
document.addEventListener("DOMContentLoaded", () => {
  const page = document.body.getAttribute("data-page");

  if (page === "issues") {
    initIssueFilter();
  }

  if (page === "resources") {
    initResourceManager();
  }
});

// Issues 페이지: 카테고리 필터 기능
function initIssueFilter() {
  const select = document.getElementById("categoryFilter");
  const cards = document.querySelectorAll(".issue-card");

  if (!select || cards.length === 0) return;

  select.addEventListener("change", () => {
    const value = select.value; // e.g., "policy", "technology", "all"

    cards.forEach((card) => {
      const categories = card.dataset.category || "";
      if (value === "all") {
        card.style.display = "";
      } else {
        // data-category에 value가 포함되어 있으면 표시
        if (categories.includes(value)) {
          card.style.display = "";
        } else {
          card.style.display = "none";
        }
      }
    });
  });
}

// Resources 페이지: 자료 추가/삭제 기능
function initResourceManager() {
  const form = document.getElementById("resourceForm");
  const list = document.getElementById("resourceList");

  if (!form || !list) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const titleInput = document.getElementById("resourceTitle");
    const linkInput = document.getElementById("resourceLink");
    const noteInput = document.getElementById("resourceNote");

    const title = titleInput.value.trim();
    const link = linkInput.value.trim();
    const note = noteInput.value.trim();

    if (!title) {
      alert("제목은 필수 항목입니다.");
      return;
    }

    const li = document.createElement("li");
    li.className = "resource-item";

    const contentDiv = document.createElement("div");
    contentDiv.className = "resource-content";

    const titleElem = document.createElement("div");
    titleElem.className = "resource-title";
    titleElem.textContent = title;

    const metaElem = document.createElement("div");
    metaElem.className = "resource-meta";

    if (link) {
      const linkElem = document.createElement("a");
      linkElem.href = link;
      linkElem.target = "_blank";
      linkElem.rel = "noopener noreferrer";
      linkElem.textContent = "링크 열기";
      metaElem.appendChild(linkElem);
    }

    if (note) {
      const noteElem = document.createElement("div");
      noteElem.textContent = note;
      noteElem.style.marginTop = "2px";
      metaElem.appendChild(noteElem);
    }

    contentDiv.appendChild(titleElem);
    contentDiv.appendChild(metaElem);

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "btn-delete";
    deleteBtn.type = "button";
    deleteBtn.textContent = "삭제";

    deleteBtn.addEventListener("click", () => {
      li.remove();
    });

    li.appendChild(contentDiv);
    li.appendChild(deleteBtn);

    list.appendChild(li);

    // 입력값 초기화
    titleInput.value = "";
    linkInput.value = "";
    noteInput.value = "";
  });
}
