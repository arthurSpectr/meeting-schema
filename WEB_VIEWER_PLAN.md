# First Conversation Model Web Viewer Plan

## Goal

Build a simple local web viewer for the first conversation model.

The viewer should make the model easier to review before going out:

- fast enough to refresh in 2-5 minutes
- visual enough to avoid a wall of text
- structured enough to keep examples hidden until needed
- bilingual: Russian and English with an in-app language switch
- static and easy to run locally

The first version should prioritize usefulness over visual complexity.
3D scenes and advanced animations are out of scope for the MVP.

## Product Shape

Create a static site in `site/`:

- `site/index.html`
- `site/styles.css`
- `site/script.js`
- `site/content.js`

No framework for the MVP.
The site should work by opening `site/index.html` directly.
A local server can still be used for testing if needed.

## Language Strategy

The site should support two languages:

- `ru`
- `en`

There should be a visible language switch in the top bar:

- `RU`
- `EN`

Implementation approach:

- Store UI labels and model content in `site/content.js`.
- Use stable content IDs shared by both languages.
- Render the selected language from the same structure.
- Save the selected language in `localStorage`.
- Default to Russian if there is no saved preference.

Example content shape:

```js
const content = {
  ru: {
    ui: {
      tabs: {
        quick: "Быстро",
        flow: "Карта",
        examples: "Примеры",
        recovery: "Recovery"
      }
    },
    quick: [],
    flow: [],
    examples: [],
    recovery: []
  },
  en: {
    ui: {
      tabs: {
        quick: "Quick",
        flow: "Flow",
        examples: "Examples",
        recovery: "Recovery"
      }
    },
    quick: [],
    flow: [],
    examples: [],
    recovery: []
  }
};
```

## Information Architecture

### 1. Quick

Purpose:
the pre-going-out mode.

This screen should be short and dense:

- goal of the model
- main limitation: liveliness over technique
- nonverbal minimum
- follow-up rhythm
- teasing rule
- stop rule
- mechanical-mode check

Target reading time:
1-2 minutes.

### 2. Flow

Purpose:
show the model as a sequence of stages.

Stages:

- Internal Dialogue
- Approach
- Automatic Filter
- Normal-Person Check
- Live Rhythm
- Free Flow
- Mutuality
- Transition
- Recovery

Each stage should be a compact expandable block:

- goal
- do
- avoid
- one short example

Examples should be collapsed by default.

### 3. Examples

Purpose:
store all reusable examples without overwhelming the main flow.

Each example should have:

- category
- risk level: low / medium / high
- when to use
- avoid when
- example line or mini-dialogue
- why it works

Filters:

- opening
- follow-up
- teasing
- transition
- recovery
- nonverbal

### 4. Recovery

Purpose:
fast lookup when something goes wrong.

Format:

- situation
- what to do
- simple line

Cases:

- forgot words
- awkward pause
- joke did not land
- joke bothered her
- dry answer
- started getting nervous
- started trying to impress
- became mechanical
- no interesting reaction comes to mind

## Visual Direction

Design should feel like a practical field guide, not a landing page.

Principles:

- mobile-first
- high contrast
- compact sections
- sticky top bar
- tabs for main views
- accordions for stages and examples
- risk labels with restrained colors
- no hero section
- no decorative gradients or visual clutter

Nonverbal guidance should use simple CSS diagrams in the MVP:

- good distance
- too close
- blocking exit
- step back

Do not build 3D in the first version.
3D can be reconsidered later only if the static viewer proves useful.

## Implementation Steps And Commits

### Step 1: Static Shell

Files:

- `site/index.html`
- `site/styles.css`
- `site/script.js`
- `site/content.js`

Build:

- page shell
- top bar
- language switch
- tab navigation
- empty render containers

Commit:

`Create static bilingual model viewer shell`

### Step 2: Quick And Flow

Build:

- Russian and English Quick content
- Flow stage data
- accordion rendering for stages

Commit:

`Add quick review and flow map content`

### Step 3: Examples

Build:

- examples content in both languages
- category filters
- risk labels
- collapsed example cards

Commit:

`Add collapsible bilingual examples`

### Step 4: Recovery And Nonverbal Layer

Build:

- recovery screen
- nonverbal mini-diagrams
- compact pre-going-out checklist

Commit:

`Add recovery and nonverbal guidance`

### Step 5: Polish And Verify

Build:

- mobile layout polish
- keyboard/accessibility basics
- text overflow check
- browser verification
- short `README.md` usage note if helpful

Commit:

`Polish local model viewer experience`

## Verification Checklist

Before each commit:

- `git status --short`
- open or inspect changed files
- confirm only intended files are staged

Before final delivery:

- language switch works
- selected language persists
- tabs work
- accordions open and close
- examples filter correctly
- mobile width does not overflow
- no AI/generation/localization wording appears in the English user-facing content

