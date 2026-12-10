/**
 * Lokální interaktivní engine pro téma 044: OOP v JavaScriptu
 * RPG Továrna instancí (třídy, #private, setter, static, dědičnost, polymorfismus)
 */
(function () {
  const nameInput = document.getElementById('oopHeroName');
  const hpInput = document.getElementById('oopHeroHp');
  const btnWarrior = document.getElementById('btnCreateWarrior');
  const btnMage = document.getElementById('btnCreateMage');
  const btnAttackAll = document.getElementById('btnAttackAll');
  const btnBadHp = document.getElementById('btnTestBadHp');
  const rosterEl = document.getElementById('oopRoster');
  const countEl = document.getElementById('oopStaticCount');
  const logEl = document.getElementById('oopConsole');

  if (!btnWarrior || !btnMage || !rosterEl || !logEl) return;

  class Character {
    static totalCreated = 0;
    #hp;

    constructor(name, hp) {
      if (new.target === Character) {
        throw new Error('Character je abstraktní třída!');
      }
      this.name = name;
      this.#hp = 100;
      this.hp = hp;
      Character.totalCreated++;
    }

    get hp() {
      return this.#hp;
    }

    set hp(value) {
      if (value < 0) {
        throw new RangeError('HP nesmí být záporné! Setter hodnotu odmítl.');
      }
      this.#hp = value;
    }

    attack() {
      throw new Error('Metoda attack() musí být přepsána v potomkovi!');
    }
  }

  class Warrior extends Character {
    attack() {
      return this.name + ' (Warrior) útočí mečem za 25 dmg!';
    }
  }

  class Mage extends Character {
    attack() {
      return this.name + ' (Mage) sesílá Fireball za 35 dmg!';
    }
  }

  const party = [];

  function logLine(text, color) {
    const div = document.createElement('div');
    div.style.color = color || '#e2e8f0';
    div.textContent = text;
    logEl.appendChild(div);
    logEl.scrollTop = logEl.scrollHeight;
  }

  function renderRoster() {
    rosterEl.innerHTML = '';
    party.forEach((hero) => {
      const row = document.createElement('div');
      row.className = 'hero-badge-card';
      row.innerHTML =
        '<span><strong>' + hero.name + '</strong> (' + hero.constructor.name + ')</span>' +
        '<span style="color:#34d399;font-family:monospace;">HP: ' + hero.hp + '</span>';
      rosterEl.appendChild(row);
    });
    if (countEl) {
      countEl.textContent = 'Character.totalCreated = ' + Character.totalCreated;
    }
  }

  function spawnHero(TypeClass, defaultName) {
    const rawName = (nameInput && nameInput.value.trim()) || defaultName;
    const rawHp = hpInput ? Number(hpInput.value) : 100;
    try {
      const hero = new TypeClass(rawName, rawHp);
      party.push(hero);
      renderRoster();
      logLine('+ Vytvořena instance new ' + TypeClass.name + '("' + hero.name + '", ' + hero.hp + ')', '#34d399');
    } catch (err) {
      logLine('! Chyba setteru: ' + err.message, '#fb7185');
    }
  }

  btnWarrior.addEventListener('click', () => spawnHero(Warrior, 'Arthur'));
  btnMage.addEventListener('click', () => spawnHero(Mage, 'Merlin'));

  if (btnAttackAll) {
    btnAttackAll.addEventListener('click', () => {
      if (!party.length) {
        logLine('! Nejprve vytvořte alespoň jednu postavu.', '#fbbf24');
        return;
      }
      logLine('--- Polymorfní útok: hero.attack() ---', '#38bdf8');
      party.forEach((hero) => logLine('> ' + hero.attack(), '#fb923c'));
    });
  }

  if (btnBadHp) {
    btnBadHp.addEventListener('click', () => {
      if (!party.length) {
        logLine('! Nejprve vytvořte postavu, na které otestujeme setter.', '#fbbf24');
        return;
      }
      const target = party[0];
      try {
        logLine('Zkouším: ' + target.name + '.hp = -50;', '#94a3b8');
        target.hp = -50;
      } catch (err) {
        logLine('! Zachyceno setterem: ' + err.message, '#fb7185');
      }
    });
  }
})();
