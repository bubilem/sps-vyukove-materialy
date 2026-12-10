/**
 * Lokální interaktivní engine pro téma 040: Úvod do JavaScriptu
 * Simulátor prostředí Prohlížeč (Browser) vs. Node.js
 */
(function () {
  const envButtons = document.querySelectorAll('.env-btn');
  const presetButtons = document.querySelectorAll('.preset-cmd-btn');
  const outputEl = document.getElementById('consoleOutput');
  const inputEl = document.getElementById('consoleInput');
  const runBtn = document.getElementById('consoleRunBtn');
  const clearBtn = document.getElementById('consoleClearBtn');
  const envLabelEl = document.getElementById('consoleEnvLabel');

  if (!outputEl || !inputEl || !runBtn) return;

  let currentEnv = 'browser';

  const PRESET_MAP = {
    'console.log("Ahoj světe!")': {
      browser: { ok: true, out: 'Ahoj světe!', note: 'console.log() funguje v obou prostředích – vypíše zprávu do konzole.' },
      node: { ok: true, out: 'Ahoj světe!', note: 'console.log() funguje stejně i v Node.js terminálu.' }
    },
    '15 + 27': {
      browser: { ok: true, out: '42', note: 'Základní výpočty a jazyk JS jsou v obou prostředích stejné.' },
      node: { ok: true, out: '42', note: 'Výsledek výrazu se ihned vypíše do konzole.' }
    },
    'document.title': {
      browser: { ok: true, out: '"Téma 040: Úvod do JavaScriptu | WEB • SPŠ"', note: 'Objekt document existuje jen v prohlížeči – reprezentuje HTML stránku.' },
      node: { ok: false, out: 'ReferenceError: document is not defined', note: 'Node.js nemá žádné okno prohlížeče ani HTML stránku, proto document nezná.' }
    },
    'window.innerWidth': {
      browser: { ok: true, out: String(window.innerWidth), note: 'Objekt window reprezentuje okno prohlížeče (šířka v pixelech).' },
      node: { ok: false, out: 'ReferenceError: window is not defined', note: 'Na serveru není okno prohlížeče, objekt window tam neexistuje.' }
    },
    'process.version': {
      browser: { ok: false, out: 'ReferenceError: process is not defined', note: 'Prohlížeč nezná objekt process – ten patří serverovému Node.js.' },
      node: { ok: true, out: '"v22.11.0"', note: 'Objekt process v Node.js poskytuje informace o běžícím serverovém procesu.' }
    },
    'fs.readFileSync("data.txt")': {
      browser: { ok: false, out: 'ReferenceError: fs is not defined', note: 'Z bezpečnostních důvodů prohlížeč nesmí libovolně číst soubory na disku uživatele.' },
      node: { ok: true, out: '"Obsah souboru data.txt načten ze serveru."', note: 'Node.js má přístup k souborovému systému (modul fs) pro práci na serveru.' }
    }
  };

  function appendLine(text, className) {
    const div = document.createElement('div');
    div.className = className;
    div.textContent = text;
    outputEl.appendChild(div);
    outputEl.scrollTop = outputEl.scrollHeight;
  }

  function evaluateSafeExpression(expr) {
    const trimmed = expr.trim();
    if (!trimmed) return;

    appendLine('> ' + trimmed, 'term-line-cmd');

    if (PRESET_MAP[trimmed]) {
      const result = PRESET_MAP[trimmed][currentEnv];
      appendLine((result.ok ? '< ' : 'x ') + result.out, result.ok ? 'term-line-res' : 'term-line-err');
      appendLine(result.note, 'term-line-note');
      return;
    }

    // Bezpečné vyhodnocení jednoduchých aritmetických výrazů nebo console.log("...")
    const logMatch = trimmed.match(/^console\.log\((["'`])(.*)\1\)$/);
    if (logMatch) {
      appendLine('< ' + logMatch[2], 'term-line-res');
      appendLine('Vypsáno do konzole v prostředí ' + (currentEnv === 'browser' ? 'Prohlížeč' : 'Node.js') + '.', 'term-line-note');
      return;
    }

    if (/^[0-9+\-*/().\s%]+$/.test(trimmed)) {
      try {
        const val = Function('"use strict"; return (' + trimmed + ');')();
        appendLine('< ' + String(val), 'term-line-res');
        appendLine('Matematický výraz vyhodnocen přímo JS enginem.', 'term-line-note');
      } catch (err) {
        appendLine('x SyntaxError: Neplatný matematický výraz', 'term-line-err');
      }
      return;
    }

    appendLine('x Demo konzole podporuje tlačítka vlevo, console.log("text") nebo matematiku (např. 12 * 4).', 'term-line-err');
  }

  envButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      envButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      currentEnv = btn.dataset.env || 'browser';
      if (envLabelEl) {
        envLabelEl.textContent = currentEnv === 'browser' ? 'Prostředí: Prohlížeč (V8 / DevTools)' : 'Prostředí: Node.js (Server / Terminál)';
      }
      appendLine('--- Přepnuto na: ' + (currentEnv === 'browser' ? 'Prohlížeč' : 'Node.js') + ' ---', 'term-line-note');
    });
  });

  presetButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const cmd = btn.dataset.cmd || '';
      inputEl.value = cmd;
      evaluateSafeExpression(cmd);
    });
  });

  runBtn.addEventListener('click', () => {
    evaluateSafeExpression(inputEl.value);
    inputEl.value = '';
  });

  inputEl.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      evaluateSafeExpression(inputEl.value);
      inputEl.value = '';
    }
  });

  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      outputEl.innerHTML = '';
      appendLine('Konzole vyčištěna. Vyberte příkaz vlevo nebo napište výraz.', 'term-line-note');
    });
  }
})();
