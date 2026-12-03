// content.js
// Hides Facebook's "<Name>, if you purchased from this business, how would you describe
// your experience?" survey cards (shown after you click an ad).
// Uses FBCore from core.js (loaded first, see manifest.json).
(function () {
  // Labels are matched exactly (aria-label), never class names. Add translations if needed.
  // Facebook may use a straight (') or curly (’) apostrophe, so both are listed.
  const RATING_LABELS = ["I didn't buy anything", 'I didn’t buy anything',
                         'Dissatisfied', 'Neutral', 'Satisfied'];
  const CLOSE_LABEL = 'Close promotion';
  const byLabel = l => `[aria-label="${l.replace(/"/g, '\\"')}"]`;
  const RATING_SELECTOR = RATING_LABELS.map(byLabel).join(',');
  const CLOSE_SELECTOR = byLabel(CLOSE_LABEL);

  // Question text, optionally preceded by "<FirstName>, ".
  const QUESTION_RE = /(^|,\s*)if you purchased from this business,?\s+how would you describe your experience/;

  function hasQuestion(node) {
    return [...node.querySelectorAll('h2, h3, h4, [role="heading"]')]
      .some(h => QUESTION_RE.test(FBCore.normText(h)));
  }

  // The unit really is the survey only if it shows two independent survey signals.
  // ("Close promotion" alone is not enough: other promos have it too.)
  function isSurvey(unit) {
    const rating = !!unit.querySelector(RATING_SELECTOR);
    const close = !!unit.querySelector(CLOSE_SELECTOR);
    const question = hasQuestion(unit);
    return (rating && (close || question)) || (close && question);
  }

  const seen = FBCore.tracker(20);

  FBCore.watch(() => {
    // findFeedUnit ignores anything outside the main feed, so no need to filter here.
    for (const el of document.querySelectorAll(CLOSE_SELECTOR + ',' + RATING_SELECTOR)) {
      if (seen.isDone(el)) continue;
      const r = FBCore.findFeedUnit(el);
      if (!r.done) { seen.fail(el); continue; }
      if (r.node && isSurvey(r.node)) FBCore.hide(r.node);
      seen.markDone(el);
    }
  });
})();
