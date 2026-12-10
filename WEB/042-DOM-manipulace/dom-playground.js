/**
 * Lokální interaktivní engine pro téma 042: Práce s DOMem
 * Live DOM Builder & Inspector
 */
(function () {
  const card = document.getElementById('domPreviewCard');
  const titleEl = document.getElementById('domPreviewTitle');
  const listEl = document.getElementById('domTaskList');
  const codeLogEl = document.getElementById('domCodeLog');
  const titleInput = document.getElementById('domTitleInput');

  const btnSetTitle = document.getElementById('btnDomSetTitle');
  const btnToggleHighlight = document.getElementById('btnDomHighlight');
  const btnToggleCompact = document.getElementById('btnDomCompact');
  const btnAddItem = document.getElementById('btnDomAddItem');
  const btnRemoveLast = document.getElementById('btnDomRemoveLast');
  const btnReset = document.getElementById('btnDomReset');

  if (!card || !titleEl || !listEl || !codeLogEl) return;

  let itemCounter = 3;

  function logAction(codeText) {
    codeLogEl.textContent = codeText;
  }

  if (btnSetTitle && titleInput) {
    btnSetTitle.addEventListener('click', () => {
      const val = titleInput.value.trim() || 'Můj seznam úkolů';
      titleEl.textContent = val;
      logAction('const title = document.querySelector("#cardTitle");\ntitle.textContent = "' + val + '";');
    });
  }

  if (btnToggleHighlight) {
    btnToggleHighlight.addEventListener('click', () => {
      card.classList.toggle('is-highlighted');
      logAction('const card = document.querySelector("#card");\ncard.classList.toggle("is-highlighted"); // aktivní: ' + card.classList.contains('is-highlighted'));
    });
  }

  if (btnToggleCompact) {
    btnToggleCompact.addEventListener('click', () => {
      card.classList.toggle('is-compact');
      logAction('card.classList.toggle("is-compact"); // zaoblení a čárkovaný okraj');
    });
  }

  if (btnAddItem) {
    btnAddItem.addEventListener('click', () => {
      const li = document.createElement('li');
      li.className = 'dom-task-item';
      li.textContent = 'Nový úkol #' + itemCounter;
      listEl.append(li);
      logAction('const li = document.createElement("li");\nli.textContent = "Nový úkol #' + itemCounter + '";\nlist.append(li);');
      itemCounter++;
    });
  }

  if (btnRemoveLast) {
    btnRemoveLast.addEventListener('click', () => {
      const last = listEl.lastElementChild;
      if (last) {
        last.remove();
        logAction('const last = list.lastElementChild;\nlast.remove(); // prvek odstraněn z DOM');
      } else {
        logAction('// Seznam už je prázdný – není co smazat.');
      }
    });
  }

  if (btnReset) {
    btnReset.addEventListener('click', () => {
      titleEl.textContent = 'Můj seznam úkolů';
      if (titleInput) titleInput.value = 'Nákup na víkend';
      card.classList.remove('is-highlighted', 'is-compact');
      listEl.innerHTML = '<li class="dom-task-item">Koupit klávesnici</li><li class="dom-task-item">Dodělat web do školy</li>';
      itemCounter = 3;
      logAction('// DOM vrácen do výchozího stavu.');
    });
  }
})();
