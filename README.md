# Hide Facebook Purchase Surveys

A Chrome extension that hides the survey cards Facebook shows after you click an ad:

> *"if you purchased from this business, how would you describe your experience?"*
> Dissatisfied · Neutral · Satisfied · I didn't buy anything

## Install

1. Download or clone this repository.
2. Open `chrome://extensions` and turn on **Developer mode**.
3. Click **Load unpacked** and select this folder.

## How it works

The card is found by its button labels (`Close promotion`, `I didn't buy anything`), with the question text as a fallback. It does not depend on Facebook's generated class names. The script stops at the feed boundary, so it never hides the feed itself.

## Other languages

Labels are matched in English. To support another language, add the translated button labels to `ANCHOR_SELECTORS` and the question text to `QUESTION_PATTERNS` in `content.js`.
