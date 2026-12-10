/**
 * Lokální interaktivní engine pro téma 043: Události v JavaScriptu
 * Event Bubbling & Logger Sandbox
 */
(function () {
  const outerEl = document.getElementById('bubbleOuter');
  const middleEl = document.getElementById('bubbleMiddle');
  const btnEl = document.getElementById('bubbleBtn');
  const stopCheck = document.getElementById('stopPropCheck');
  const keyInput = document.getElementById('eventKeyInput');
  const logEl = document.getElementById('eventLogBox');
  const clearBtn = document.getElementById('clearEventLogBtn');

  if (!outerEl || !middleEl || !btnEl || !logEl) return;

  function addLog(msg, color) {
    const line = document.createElement('div');
    line.style.color = color || '#e2e8f0';
    line.textContent = msg;
    logEl.appendChild(line);
    logEl.scrollTop = logEl.scrollHeight;
  }

  btnEl.addEventListener('click', (e) => {
    if (stopCheck && stopCheck.checked) {
      e.stopPropagation();
      addLog('[3] Tlačítko (target: BUTTON) -> stopPropagation() zastavilo bublání!', '#fb923c');
    } else {
      addLog('[1] Tlačítko (target: ' + e.target.tagName + ', currentTarget: BUTTON)', '#fb923c');
    }
  });

  middleEl.addEventListener('click', (e) => {
    addLog('[2] Karta (bublá výš, target: ' + e.target.tagName + ')', '#c084fc');
  });

  outerEl.addEventListener('click', (e) => {
    addLog('[3] Sekce (bublá na vrchol, target: ' + e.target.tagName + ')', '#38bdf8');
  });

  if (keyInput) {
    keyInput.addEventListener('keydown', (e) => {
      addLog('keydown -> e.key: "' + e.key + '" | e.code: "' + e.code + '"', '#34d399');
    });
  }

  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      logEl.innerHTML = '';
      addLog('Log vyčištěn. Klikněte na tlačítko nebo pište do pole.', '#94a3b8');
    });
  }
})();
