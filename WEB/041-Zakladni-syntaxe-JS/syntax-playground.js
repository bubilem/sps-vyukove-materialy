/**
 * Lokální interaktivní engine pro téma 041: Základní syntaxe JavaScriptu
 * 1) Porovnávač == vs ===
 * 2) Simulátor podmínky a cyklu
 */
(function () {
  const pairButtons = document.querySelectorAll('.pair-btn');
  const looseEl = document.getElementById('looseResult');
  const strictEl = document.getElementById('strictResult');
  const explainEl = document.getElementById('compareExplain');

  const PAIRS = {
    '5_str5': {
      loose: true,
      strict: false,
      explain: 'Operátor == převede text "5" na číslo 5, takže vrátí true. Operátor === kontroluje i datový typ (number !== string), proto vrátí false.'
    },
    '0_false': {
      loose: true,
      strict: false,
      explain: 'Při == se false převede na číslo 0 (0 == 0). Při === je 0 číslo a false je boolean – typy nesouhlasí.'
    },
    'null_undef': {
      loose: true,
      strict: false,
      explain: 'Speciální pravidlo v JS: null == undefined je true, ale null === undefined je false.'
    },
    'empty_0': {
      loose: true,
      strict: false,
      explain: 'Prázdný řetězec "" se při == převede na číslo 0. S === bezpečně zůstane false.'
    },
    '5_5': {
      loose: true,
      strict: true,
      explain: 'Obě hodnoty jsou stejné číslo 5, takže oba operátory vrátí true.'
    },
    '1_true': {
      loose: true,
      strict: false,
      explain: 'Logická hodnota true se při == převede na 1. S === je 1 (number) !== true (boolean).'
    }
  };

  if (pairButtons.length && looseEl && strictEl && explainEl) {
    pairButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        pairButtons.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        const data = PAIRS[btn.dataset.pair];
        if (!data) return;

        looseEl.textContent = String(data.loose);
        looseEl.className = 'compare-val ' + (data.loose ? 'val-true' : 'val-false');

        strictEl.textContent = String(data.strict);
        strictEl.className = 'compare-val ' + (data.strict ? 'val-true' : 'val-false');

        explainEl.textContent = data.explain;
      });
    });
  }

  // Simulátor podmínky a cyklu
  const ageInput = document.getElementById('simAge');
  const vipCheck = document.getElementById('simVip');
  const countInput = document.getElementById('simLoopCount');
  const simOut = document.getElementById('simSyntaxOutput');

  function updateSimulator() {
    if (!ageInput || !vipCheck || !countInput || !simOut) return;
    const age = Number(ageInput.value) || 0;
    const isVip = vipCheck.checked;
    const count = Math.max(1, Math.min(6, Number(countInput.value) || 1));

    const canEnter = age >= 18 || isVip;
    const branch = age >= 18 ? 'age >= 18 (dospělý)' : isVip ? 'isVip === true (výjimka)' : 'nesplněno';

    const items = [];
    for (let i = 1; i <= count; i++) {
      items.push('Krok ' + i);
    }

    simOut.innerHTML =
      '<div><strong>Podmínka (age >= 18 || isVip):</strong> ' +
      (canEnter ? '<span style="color:#34d399;">VSTUP POVOLEN</span>' : '<span style="color:#fb7185;">VSTUP ZAMÍTNUT</span>') +
      ' <span style="color:#94a3b8;">(' + branch + ')</span></div>' +
      '<div style="margin-top:0.4rem;"><strong>Cyklus for (1 až ' + count + '):</strong> [' + items.join(', ') + ']</div>';
  }

  if (ageInput && vipCheck && countInput) {
    ageInput.addEventListener('input', updateSimulator);
    vipCheck.addEventListener('change', updateSimulator);
    countInput.addEventListener('input', updateSimulator);
    updateSimulator();
  }
})();
