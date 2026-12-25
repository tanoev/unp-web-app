import { registerScreen, navigate } from '../router.js';
import { renderScreenHeader } from '../components/nav.js';
import { icon, iconHTML } from '../components/icons2.js';
import {
  renderStarRating, renderTagBadge, renderLabelChip, renderBeverageCard,
  renderSectionHeader,
} from '../components/cards.js';
import * as repo from '../../data/repository.js';
import * as storage from '../../data/storage.js';

let selectedMood = null;
let selectedPreference = null;
let moodSuggestion = null;

export function initPourScreen() {
  registerScreen('pour', render);
}

async function render(params = {}) {
  const container = document.getElementById('screen-pour');
  const content = container.querySelector('.screen-content');
  if (!content) return;
  content.innerHTML = '';

  if (params.id) {
    const beverages = await repo.fetchBeverages();
    renderDetail(content, beverages, params.id);
    return;
  }

  renderMoodView(content);
}

async function renderMoodView(content) {
  const beverages = await repo.fetchBeverages();

  const header = renderScreenHeader('The Pour', { showBack: true });
  content.appendChild(header);

  if (beverages.length === 0) return;
  const featured = beverages[0];

  if (moodSuggestion) {
    // Mood result card — show the suggestion from the drawer
    const resultCard = document.createElement('article');
    resultCard.className = 'pour-suggestion';
    resultCard.innerHTML = `
      <div class="pour-suggestion__header">
        <div class="pour-suggestion__tag">
          ${iconHTML('sparkles', 10)}
          <span>POURED FOR FEELING ${selectedMood.toUpperCase()}</span>
        </div>
        <button class="pour-suggestion__clear">${iconHTML('xmark', 14)}</button>
      </div>
      <div class="pour-suggestion__icon">${iconHTML('wineglassFill', 48)}</div>
      <h2 class="pour-suggestion__name">${moodSuggestion.name}</h2>
      <p class="pour-suggestion__desc">${moodSuggestion.desc}</p>
    `;
    resultCard.querySelector('.pour-suggestion__clear').addEventListener('click', () => {
      selectedMood = null;
      selectedPreference = null;
      moodSuggestion = null;
      render();
    });
    content.appendChild(resultCard);

    // Mood pill below result — allow changing mood
    const changeMood = document.createElement('button');
    changeMood.className = 'pour-mood-pill pour-mood-pill--active';
    changeMood.innerHTML = `
      ${iconHTML('faceSmilingFill', 16)}
      <span>${selectedMood}</span>
      ${iconHTML('chevronRight', 12)}
    `;
    changeMood.addEventListener('click', () => openMoodDrawer());
    content.appendChild(changeMood);
  } else {
    // Mood CTA — full-width card treatment
    const moodCta = document.createElement('button');
    moodCta.className = 'pour-mood-cta';
    moodCta.innerHTML = `
      <div class="pour-mood-cta__icon">${iconHTML('faceSmiling', 24)}</div>
      <div class="pour-mood-cta__body">
        <span class="pour-mood-cta__title">Set Your Mood</span>
        <span class="pour-mood-cta__sub">Get a drink poured just for you</span>
      </div>
      <span class="pour-mood-cta__arrow">${iconHTML('chevronRight', 14)}</span>
    `;
    moodCta.addEventListener('click', () => openMoodDrawer());
    content.appendChild(moodCta);

    // Hero card — only shown when no mood suggestion
    const heroCard = document.createElement('article');
    heroCard.className = 'hero-card';
    heroCard.setAttribute('role', 'button');
    heroCard.setAttribute('tabindex', '0');
    heroCard.innerHTML = `
      <div class="hero-card__bg">
        <div class="hero-card__gradient-overlay"></div>
        <div class="hero-card__bg-icon">${iconHTML('wineglassFill', 80)}</div>
        <div class="hero-card__fade"></div>
      </div>
      <div class="hero-card__content">
        <span class="label-chip" style="--chip-color: var(--color-ember)">
          ${iconHTML('sparkles', 10)}
          <span>BEVERAGE OF THE DAY</span>
        </span>
        <h2 class="hero-card__title">${featured.name}</h2>
        <p class="hero-card__subtitle">${featured.description}</p>
      </div>
    `;
    heroCard.addEventListener('click', () => navigate('pour', { id: featured.id }));
    content.appendChild(heroCard);
  }

  if (!moodSuggestion) {
    // Tags + rating
    const tagsRow = document.createElement('div');
    tagsRow.style.cssText = 'display:flex;gap:var(--space-sm);align-items:center;margin:var(--space-sm) 0 var(--space-md);flex-wrap:wrap';
    if (featured.tags) {
      for (const t of featured.tags) tagsRow.appendChild(renderTagBadge(t));
    } else if (featured.categoryDisplay) {
      tagsRow.appendChild(renderTagBadge(featured.categoryDisplay));
    }
    tagsRow.appendChild(renderStarRating(featured.rating));
    content.appendChild(tagsRow);

    // Recipe card
    if (featured.steps && featured.steps.length > 0) {
      const recipeCard = document.createElement('section');
      recipeCard.className = 'recipe-card';
      recipeCard.innerHTML = `<span class="recipe-card__label">FULL RECIPE</span>`;
      const recipeText = document.createElement('p');
      recipeText.className = 'recipe-card__text';
      recipeText.textContent = featured.steps.join(' ');
      recipeCard.appendChild(recipeText);
      content.appendChild(recipeCard);
    }

    // Ingredients card
    if (featured.ingredients && featured.ingredients.length > 0) {
      const ingCard = document.createElement('section');
      ingCard.className = 'ingredients-card';
      ingCard.innerHTML = `<span class="ingredients-card__label">INGREDIENTS</span>`;
      for (const ing of featured.ingredients) {
        const parts = ing.match(/^([\d./]+\s*(?:oz|ml|cl|dashes?|cups?|tbsp|tsp|drops?|pinch(?:es)?|splash(?:es)?)?)\s+(.+)$/i);
        const row = document.createElement('div');
        row.className = 'ingredient-row';
        row.innerHTML = `
          <span class="ingredient-row__measure">${parts ? parts[1] : '\u2014'}</span>
          <span class="ingredient-row__name">${parts ? parts[2] : ing}</span>
        `;
        ingCard.appendChild(row);
      }
      content.appendChild(ingCard);
    }

    // Method card
    if (featured.steps && featured.steps.length > 0) {
      const methodCard = document.createElement('section');
      methodCard.className = 'method-card';
      methodCard.innerHTML = `<span class="method-card__label">METHOD</span><div class="method-card__spacer"></div>`;
      featured.steps.forEach((step, i) => {
        const row = document.createElement('div');
        row.className = 'method-step';
        row.innerHTML = `
          <span class="method-step__number">${i + 1}</span>
          <span class="method-step__text">${step}</span>
        `;
        methodCard.appendChild(row);
      });
      content.appendChild(methodCard);
    }

    // Pairing card
    const pairingCard = document.createElement('section');
    pairingCard.className = 'pairing-card';
    pairingCard.appendChild(renderSectionHeader('Pairing'));
    const pairingChips = document.createElement('div');
    pairingChips.className = 'pairing-chips';
    const pairings = [
      { iconName: 'forkKnife', label: 'Sharp cheddar' },
      { iconName: 'squareFill', label: 'Dark chocolate' },
      { iconName: 'musicNote', label: 'Live jazz' },
    ];
    for (const p of pairings) {
      const chip = document.createElement('span');
      chip.className = 'pairing-chip';
      chip.appendChild(icon(p.iconName, 12));
      const text = document.createElement('span');
      text.textContent = p.label;
      chip.appendChild(text);
      pairingChips.appendChild(chip);
    }
    pairingCard.appendChild(pairingChips);
    content.appendChild(pairingCard);
  }

  // Related beverages
  const related = beverages.slice(1, 5);
  if (related.length > 0) {
    const relSection = document.createElement('section');
    relSection.appendChild(renderSectionHeader('Related Beverages', 'See All', () => navigate('beverage')));
    const relRow = document.createElement('div');
    relRow.className = 'scroll-row';
    for (const b of related) relRow.appendChild(renderBeverageCard(b));
    relSection.appendChild(relRow);
    content.appendChild(relSection);
  }

  // UNP Originals promo
  const originals = document.createElement('button');
  originals.className = 'pour-originals-cta';
  originals.innerHTML = `
    <div class="pour-originals-cta__icon">${iconHTML('sparkles', 18)}</div>
    <div class="pour-originals-cta__body">
      <span class="pour-originals-cta__title">UNP Originals</span>
      <span class="pour-originals-cta__sub">Classes, tutorials, and exclusive recipes</span>
    </div>
    <span class="pour-originals-cta__arrow">${iconHTML('chevronRight', 14)}</span>
  `;
  originals.addEventListener('click', () => navigate('originals'));
  content.appendChild(originals);

  renderSaveBar(content, featured);
}

function renderDetail(content, beverages, id) {
  const beverage = beverages.find(b => b.id === id);
  if (!beverage) { renderMoodView(content); return; }

  const header = renderScreenHeader(beverage.name, { showBack: true });
  content.appendChild(header);

  const isFeatured = beverages[0]?.id === id;
  const chipHTML = isFeatured
    ? `<span class="label-chip" style="--chip-color: var(--color-ember)">${iconHTML('sparkles', 10)}<span>BEVERAGE OF THE DAY</span></span>`
    : `<span class="label-chip" style="--chip-color: var(--color-azure)">${iconHTML('wineglassFill', 10)}<span>${beverage.categoryDisplay || 'Cocktail'}</span></span>`;

  // Hero
  const heroCard = document.createElement('article');
  heroCard.className = 'hero-card';
  heroCard.innerHTML = `
    <div class="hero-card__bg">
      <div class="hero-card__gradient-overlay"></div>
      <div class="hero-card__bg-icon">${iconHTML('wineglassFill', 80)}</div>
      <div class="hero-card__fade"></div>
    </div>
    <div class="hero-card__content">
      ${chipHTML}
      <h2 class="hero-card__title">${beverage.name}</h2>
      <p class="hero-card__subtitle">${beverage.description}</p>
    </div>
  `;
  content.appendChild(heroCard);

  // Tags + rating
  const tagsRow = document.createElement('div');
  tagsRow.style.cssText = 'display:flex;gap:var(--space-sm);align-items:center;margin:var(--space-sm) 0 var(--space-md);flex-wrap:wrap';
  if (beverage.tags) {
    for (const t of beverage.tags) tagsRow.appendChild(renderTagBadge(t));
  } else if (beverage.categoryDisplay) {
    tagsRow.appendChild(renderTagBadge(beverage.categoryDisplay));
  }
  tagsRow.appendChild(renderStarRating(beverage.rating));
  content.appendChild(tagsRow);

  // Recipe card
  if (beverage.steps && beverage.steps.length > 0) {
    const recipeCard = document.createElement('section');
    recipeCard.className = 'recipe-card';
    recipeCard.innerHTML = `<span class="recipe-card__label">FULL RECIPE</span>`;
    const recipeText = document.createElement('p');
    recipeText.className = 'recipe-card__text';
    recipeText.textContent = beverage.steps.join(' ');
    recipeCard.appendChild(recipeText);
    content.appendChild(recipeCard);
  }

  // Ingredients card
  if (beverage.ingredients && beverage.ingredients.length > 0) {
    const ingCard = document.createElement('section');
    ingCard.className = 'ingredients-card';
    ingCard.innerHTML = `<span class="ingredients-card__label">INGREDIENTS</span>`;
    for (const ing of beverage.ingredients) {
      const parts = ing.match(/^([\d./]+\s*(?:oz|ml|cl|dashes?|cups?|tbsp|tsp|drops?|pinch(?:es)?|splash(?:es)?)?)\s+(.+)$/i);
      const row = document.createElement('div');
      row.className = 'ingredient-row';
      row.innerHTML = `
        <span class="ingredient-row__measure">${parts ? parts[1] : '\u2014'}</span>
        <span class="ingredient-row__name">${parts ? parts[2] : ing}</span>
      `;
      ingCard.appendChild(row);
    }
    content.appendChild(ingCard);
  }

  // Method card
  if (beverage.steps && beverage.steps.length > 0) {
    const methodCard = document.createElement('section');
    methodCard.className = 'method-card';
    methodCard.innerHTML = `<span class="method-card__label">METHOD</span><div class="method-card__spacer"></div>`;
    beverage.steps.forEach((step, i) => {
      const row = document.createElement('div');
      row.className = 'method-step';
      row.innerHTML = `
        <span class="method-step__number">${i + 1}</span>
        <span class="method-step__text">${step}</span>
      `;
      methodCard.appendChild(row);
    });
    content.appendChild(methodCard);
  }

  // Related beverages
  const related = beverages.filter(b => b.id !== id).slice(0, 4);
  if (related.length > 0) {
    const relSection = document.createElement('section');
    relSection.appendChild(renderSectionHeader('Related Beverages', 'See All', () => navigate('beverage')));
    const relRow = document.createElement('div');
    relRow.className = 'scroll-row';
    for (const b of related) relRow.appendChild(renderBeverageCard(b));
    relSection.appendChild(relRow);
    content.appendChild(relSection);
  }

  renderSaveBar(content, beverage);
}

function renderSaveBar(content, beverage) {
  const saveBar = document.createElement('div');
  saveBar.className = 'save-bar';

  const info = document.createElement('div');
  info.className = 'save-bar__info';
  info.innerHTML = `
    <span class="save-bar__name">${beverage.name}</span>
    <span class="save-bar__meta">Stir · 5 min · ${beverage.ingredients ? beverage.ingredients.length : 4} ingredients</span>
  `;
  saveBar.appendChild(info);

  const saveBtn = document.createElement('button');
  saveBtn.className = 'btn-primary';
  saveBtn.style.width = 'auto';
  const isBookmarked = storage.isBookmarked(beverage.id);
  saveBtn.appendChild(icon(isBookmarked ? 'bookmarkFill' : 'bookmark', 16));
  const saveText = document.createElement('span');
  saveText.textContent = isBookmarked ? 'Saved' : 'Save Recipe';
  saveBtn.appendChild(saveText);
  if (isBookmarked) saveBtn.classList.add('btn-primary--saved');

  saveBtn.addEventListener('click', () => {
    const now = storage.toggleBookmark(beverage.id);
    saveText.textContent = now ? 'Saved' : 'Save Recipe';
    saveBtn.querySelector('.unp-icon').replaceWith(icon(now ? 'bookmarkFill' : 'bookmark', 16));
    saveBtn.classList.toggle('btn-primary--saved', now);
  });
  saveBar.appendChild(saveBtn);
  content.appendChild(saveBar);
}

function getMoodSuggestion(mood, pref) {
  const suggestions = {
    Happy:        { alcoholic: { name: 'Aperol Spritz',          desc: 'Bright, bubbly, and effortlessly joyful' },
                    nonAlcoholic: { name: 'Citrus Fizz',         desc: 'Sparkling lemon and orange blossom' } },
    Relaxed:      { alcoholic: { name: 'Midnight Old Fashioned', desc: 'Smooth bourbon with a whisper of sweetness' },
                    nonAlcoholic: { name: 'Lavender Lemonade',   desc: 'Calm and floral, easy to sip' } },
    Energetic:    { alcoholic: { name: 'Espresso Martini',       desc: 'Coffee, vodka, and a jolt of sophistication' },
                    nonAlcoholic: { name: 'Ginger Mule',         desc: 'Spicy ginger beer with fresh lime' } },
    Romantic:     { alcoholic: { name: 'French 75',              desc: 'Champagne, gin, and a touch of lemon' },
                    nonAlcoholic: { name: 'Rose Spritz',         desc: 'Rosewater, pomegranate, and sparkling water' } },
    Celebratory:  { alcoholic: { name: 'Champagne Cocktail',    desc: 'Bitters, sugar, and effervescence' },
                    nonAlcoholic: { name: 'Golden Hour Fizz',    desc: 'Passion fruit and sparkling elderflower' } },
    Sophisticated: { alcoholic: { name: 'Negroni',              desc: 'Equal parts gin, Campari, and sweet vermouth' },
                     nonAlcoholic: { name: 'Seedlip Garden',    desc: 'Herbal, complex, and entirely spirit-free' } },
  };
  return suggestions[mood]?.[pref] || suggestions.Relaxed.alcoholic;
}

function openMoodDrawer() {
  const existing = document.querySelector('.drawer-backdrop');
  if (existing) existing.remove();
  const existingDrawer = document.querySelector('.drawer');
  if (existingDrawer) existingDrawer.remove();

  const backdrop = document.createElement('div');
  backdrop.className = 'drawer-backdrop';
  const drawer = document.createElement('div');
  drawer.className = 'drawer';

  let step = 1;
  let mood = null;
  let preference = null;

  function renderDrawerContent() {
    const contentArea = drawer.querySelector('.drawer-content') || document.createElement('div');
    contentArea.className = 'drawer-content';
    contentArea.innerHTML = '';

    // Drawer header: back + step counter + close
    const hdr = document.createElement('div');
    hdr.className = 'drawer-header';

    if (step > 1) {
      const back = document.createElement('button');
      back.className = 'drawer-header__back';
      back.appendChild(icon('chevronLeft', 16));
      back.addEventListener('click', () => { step--; renderDrawerContent(); });
      hdr.appendChild(back);
    } else {
      hdr.appendChild(document.createElement('span'));
    }

    const counter = document.createElement('span');
    counter.className = 'drawer-header__step';
    counter.textContent = `Step ${step} of 3`;
    hdr.appendChild(counter);

    const closeBtn = document.createElement('button');
    closeBtn.className = 'drawer-header__close';
    closeBtn.appendChild(icon('xmark', 16));
    closeBtn.addEventListener('click', closeDrawer);
    hdr.appendChild(closeBtn);

    contentArea.appendChild(hdr);

    // Step indicator dots
    const dots = document.createElement('div');
    dots.className = 'mood-step-indicator';
    for (let i = 1; i <= 3; i++) {
      const dot = document.createElement('div');
      dot.className = `mood-step-dot${i <= step ? ' mood-step-dot--active' : ''}`;
      dots.appendChild(dot);
    }
    contentArea.appendChild(dots);

    if (step === 1) {
      const h = document.createElement('h2');
      h.className = 'drawer-heading';
      h.textContent = 'How are you feeling?';
      contentArea.appendChild(h);

      const grid = document.createElement('div');
      grid.className = 'mood-grid';
      const moods = [
        { key: 'Happy', iconName: 'faceSmiling', sub: 'Light and joyful' },
        { key: 'Relaxed', iconName: 'figureBody', sub: 'Calm and easy' },
        { key: 'Energetic', iconName: 'bolt', sub: 'Fired up' },
        { key: 'Romantic', iconName: 'heartFill', sub: 'In the mood' },
        { key: 'Celebratory', iconName: 'partyPopper', sub: 'Party time' },
        { key: 'Sophisticated', iconName: 'crown', sub: 'Refined taste' },
      ];
      for (const m of moods) {
        const tile = document.createElement('button');
        tile.className = `mood-tile${mood === m.key ? ' mood-tile--selected' : ''}`;
        tile.innerHTML = `
          <span class="mood-tile__icon">${iconHTML(m.iconName, 28)}</span>
          <span class="mood-tile__label">${m.key}</span>
          <span class="mood-tile__sub">${m.sub}</span>
        `;
        tile.addEventListener('click', () => { mood = m.key; renderDrawerContent(); });
        grid.appendChild(tile);
      }
      contentArea.appendChild(grid);

      if (mood) {
        const btn = document.createElement('button');
        btn.className = 'btn-primary drawer-cta';
        btn.textContent = 'Continue';
        btn.addEventListener('click', () => { step = 2; renderDrawerContent(); });
        contentArea.appendChild(btn);
      }

    } else if (step === 2) {
      const h = document.createElement('h2');
      h.className = 'drawer-heading';
      h.textContent = 'What are you drinking?';
      contentArea.appendChild(h);

      const cards = document.createElement('div');
      cards.className = 'preference-cards';
      const prefs = [
        { key: 'alcoholic', label: 'Alcoholic', iconName: 'wineglassFill', color: 'var(--color-ember)' },
        { key: 'nonAlcoholic', label: 'Non-Alcoholic', iconName: 'drop', color: 'var(--color-azure)' },
      ];
      for (const p of prefs) {
        const card = document.createElement('button');
        card.className = `preference-card${preference === p.key ? ' preference-card--selected' : ''}`;
        card.innerHTML = `
          <span class="preference-card__icon" style="color:${p.color}">${iconHTML(p.iconName, 36)}</span>
          <span class="preference-card__label">${p.label}</span>
        `;
        card.addEventListener('click', () => { preference = p.key; renderDrawerContent(); });
        cards.appendChild(card);
      }
      contentArea.appendChild(cards);

      if (preference) {
        const btn = document.createElement('button');
        btn.className = 'btn-primary drawer-cta';
        btn.textContent = 'Continue';
        btn.addEventListener('click', () => { step = 3; renderDrawerContent(); });
        contentArea.appendChild(btn);
      }

    } else if (step === 3) {
      const h = document.createElement('h2');
      h.className = 'drawer-heading';
      h.textContent = 'Your Pour';
      contentArea.appendChild(h);

      const drink = getMoodSuggestion(mood, preference);
      const suggestion = document.createElement('div');
      suggestion.className = 'mood-result';
      suggestion.innerHTML = `
        <span class="mood-result__icon">${iconHTML('wineglassFill', 48)}</span>
        <h3 class="mood-result__name">${drink.name}</h3>
        <p class="mood-result__desc">${drink.desc}</p>
        <span class="mood-result__tag">Poured for feeling ${mood.toLowerCase()}</span>
      `;
      contentArea.appendChild(suggestion);

      const btn = document.createElement('button');
      btn.className = 'btn-primary drawer-cta';
      btn.textContent = "Let's Pour";
      btn.addEventListener('click', () => {
        selectedMood = mood;
        selectedPreference = preference;
        moodSuggestion = drink;
        closeDrawer();
        render();
      });
      contentArea.appendChild(btn);
    }

    if (!drawer.querySelector('.drawer-content')) {
      drawer.appendChild(contentArea);
    }
  }

  renderDrawerContent();
  document.body.append(backdrop, drawer);

  requestAnimationFrame(() => {
    backdrop.classList.add('drawer-backdrop--visible');
    drawer.classList.add('drawer--visible');
  });

  function closeDrawer() {
    backdrop.classList.remove('drawer-backdrop--visible');
    drawer.classList.remove('drawer--visible');
    setTimeout(() => { backdrop.remove(); drawer.remove(); }, 350);
  }

  backdrop.addEventListener('click', closeDrawer);
}
