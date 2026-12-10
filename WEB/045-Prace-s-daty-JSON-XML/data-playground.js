/**
 * Lokální interaktivní engine pro téma 045: Práce s daty (JSON a XML)
 * Validátor JSON / XML + ukázka localStorage
 */
(function () {
  const editorEl = document.getElementById('dataEditor');
  const statusEl = document.getElementById('dataStatusBox');
  const btnParseJson = document.getElementById('btnParseJson');
  const btnParseXml = document.getElementById('btnParseXml');
  const btnSampleJson = document.getElementById('btnSampleJson');
  const btnSampleXml = document.getElementById('btnSampleXml');
  const btnSaveLocal = document.getElementById('btnSaveLocal');
  const btnLoadLocal = document.getElementById('btnLoadLocal');

  if (!editorEl || !statusEl) return;

  const SAMPLE_JSON = '{\n  "student": "Tereza",\n  "grade": 2,\n  "skills": ["HTML", "CSS", "JS"],\n  "isActive": true\n}';
  const SAMPLE_XML = '<student id="101">\n  <name>Tereza</name>\n  <grade>2</grade>\n  <skills>\n    <skill>HTML</skill>\n    <skill>CSS</skill>\n  </skills>\n</student>';
  const STORAGE_KEY = 'sps_web_045_demo_data';

  editorEl.value = SAMPLE_JSON;

  function setStatus(text, color) {
    statusEl.style.color = color || '#e2e8f0';
    statusEl.textContent = text;
  }

  if (btnSampleJson) {
    btnSampleJson.addEventListener('click', () => {
      editorEl.value = SAMPLE_JSON;
      setStatus('Načten ukázkový JSON. Zkuste kliknout na "Ověřit JSON" nebo smazat uvozovku.', '#94a3b8');
    });
  }

  if (btnSampleXml) {
    btnSampleXml.addEventListener('click', () => {
      editorEl.value = SAMPLE_XML;
      setStatus('Načteno ukázkové XML. Zkuste kliknout na "Ověřit XML" nebo odstranit uzavírací značku.', '#94a3b8');
    });
  }

  if (btnParseJson) {
    btnParseJson.addEventListener('click', () => {
      try {
        const parsed = JSON.parse(editorEl.value);
        const keys = Object.keys(parsed);
        setStatus(
          'VALIDNÍ JSON!\n\nTyp kořene: ' + (Array.isArray(parsed) ? 'Array' : typeof parsed) +
          '\nKlíče: ' + (keys.length ? keys.join(', ') : '(žádné)') +
          '\n\nZformátováno:\n' + JSON.stringify(parsed, null, 2),
          '#34d399'
        );
      } catch (err) {
        setStatus('CHYBA JSON (SyntaxError):\n' + err.message + '\n\nTip: Zkontrolujte dvojité uvozovky a čárky.', '#fb7185');
      }
    });
  }

  if (btnParseXml) {
    btnParseXml.addEventListener('click', () => {
      const parser = new DOMParser();
      const xmlDoc = parser.parseFromString(editorEl.value, 'text/xml');
      const parseError = xmlDoc.querySelector('parsererror');
      if (parseError) {
        setStatus('CHYBA XML (Nevalidní struktura):\n' + parseError.textContent.slice(0, 180), '#fb7185');
      } else {
        const root = xmlDoc.documentElement;
        const nameNode = xmlDoc.querySelector('name');
        setStatus(
          'VALIDNÍ XML!\n\nKořenový element: <' + root.tagName + '>' +
          '\nPočet přímých potomků: ' + root.children.length +
          (nameNode ? '\nHodnota <name>: "' + nameNode.textContent + '"' : ''),
          '#38bdf8'
        );
      }
    });
  }

  if (btnSaveLocal) {
    btnSaveLocal.addEventListener('click', () => {
      try {
        localStorage.setItem(STORAGE_KEY, editorEl.value);
        setStatus('Uloženo do localStorage pod klíčem "' + STORAGE_KEY + '".\nData přežijí i zavření prohlížeče!', '#fbbf24');
      } catch (err) {
        setStatus('Nelze uložit do localStorage: ' + err.message, '#fb7185');
      }
    });
  }

  if (btnLoadLocal) {
    btnLoadLocal.addEventListener('click', () => {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved !== null) {
        editorEl.value = saved;
        setStatus('Načteno z localStorage!', '#34d399');
      } else {
        setStatus('V localStorage zatím nic uloženo není. Nejdřív klikněte na "Uložit do localStorage".', '#94a3b8');
      }
    });
  }
})();
