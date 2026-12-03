# Hide Facebook Purchase Surveys

A Chrome extension that hides the survey cards Facebook shows after you click an ad:

> *"if you purchased from this business, how would you describe your experience?"*
> Dissatisfied · Neutral · Satisfied · I didn't buy anything

## Install

1. Download or clone this repository.
2. Open `chrome://extensions` and turn on **Developer mode**.
3. Click **Load unpacked** and select this folder.

## How it works

The card is found by its button labels (`Close promotion`, the rating buttons, `I didn't buy anything`) and its question text. A card is hidden only when it shows two of these signals, so other promotions with a close button are left alone. It does not depend on Facebook's generated class names or element ids.

Only the one feed item holding the survey is hidden: the script finds the edges of that item from the feed's structure and never hides anything containing more than one post.

## Other languages

Labels are matched in English. To support another language, add the translated button labels to `ANCHOR_SELECTORS` and the question text to `QUESTION_PATTERNS` in `content.js`.
