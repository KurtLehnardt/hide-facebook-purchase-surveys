// content.js
// Hides Facebook's "if you purchased from this business, how would you describe
// your experience?" survey cards (shown after you click an ad).
(function () {
  // Buttons that only appear on these survey cards. Matched by aria-label, not class
  // names, because Facebook's class names are generated and change often.
  // Add translations here if your Facebook isn't in English.
  const ANCHOR_SELECTORS = [
    '[role="button"][aria-label="I didn\'t buy anything"]',
    '[role="button"][aria-label="Close promotion"]',
  ];

  // Fallback: the card's question text (lowercase).
  const QUESTION_PATTERNS = [
    /if you purchased from this business, how would you describe your experience/,
  ];

  // Containers we must never hide: stop climbing when we reach one.
  function isBoundary(node) {
    if (!node || node === document.body || node === document.documentElement) return true;
    const role = node.getAttribute && node.getAttribute('role');
    return role === 'feed' || role === 'main' || role === 'complementary' || role === 'navigation';
  }

  // Does this element look like the survey card itself (both kinds of controls inside)?
  function isSurveyRoot(node) {
    return node.querySelector('[aria-label="Close promotion"]') &&
           (node.querySelector('[aria-label="I didn\'t buy anything"]') ||
            node.querySelector('[aria-label="Satisfied"]'));
  }

  // From an anchor inside the card, find the element to hide.
  function findCard(anchor) {
    // 1. Smallest ancestor that contains the whole survey.
    let root = anchor.parentElement;
    let depth = 0;
    while (root && !isBoundary(root) && depth < 20 && !isSurveyRoot(root)) {
      root = root.parentElement;
      depth++;
    }
    if (!root || isBoundary(root) || !isSurveyRoot(root)) return null;

    // 2. Prefer a nearby ancestor with an inline border-radius (the visible card).
    let node = root;
    for (let i = 0; i < 10 && node && !isBoundary(node); i++) {
      if (/border-radius/i.test(node.getAttribute('style') || '')) {
        root = node;
        break;
      }
      node = node.parentElement;
    }

    // 3. Absorb single-child wrappers so no empty gap is left behind.
    while (root.parentElement && !isBoundary(root.parentElement) &&
           root.parentElement.children.length === 1) {
      root = root.parentElement;
    }
    return root;
  }

  function hide(anchor) {
    if (anchor.dataset.surveyChecked) return;
    anchor.dataset.surveyChecked = '1';
    const card = findCard(anchor);
    if (card) card.style.setProperty('display', 'none', 'important');
  }

  function hideSurveys() {
    document.querySelectorAll(ANCHOR_SELECTORS.join(',')).forEach(hide);

    document.querySelectorAll('h2, h3').forEach(h => {
      if (h.dataset.surveyChecked) return;
      const text = (h.textContent || '').trim().toLowerCase();
      if (QUESTION_PATTERNS.some(re => re.test(text))) hide(h);
    });
  }

  // Debounce: Facebook mutates the DOM constantly
  let timer = null;
  function schedule() {
    clearTimeout(timer);
    timer = setTimeout(hideSurveys, 150);
  }

  hideSurveys();
  new MutationObserver(schedule).observe(document.body, { childList: true, subtree: true });
})();
