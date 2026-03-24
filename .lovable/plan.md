

## Plan: Add "מצגת העמותה" link on the same row as "עמותה רשומה"

**Current state (line 420):**
A `<p>` tag displays "עמותה רשומה 580767721" centered below the logo.

**Change:**
Replace the `<p>` on line 420 with a flex row that has:
- Right side: "עמותה רשומה 580767721" (existing text)
- Left side: A link "מצגת העמותה" pointing to the Canva URL, with a download/external-link icon, opening in a new tab

The link text will be multilingual (Hebrew: "מצגת העמותה", English: "Foundation Presentation", etc.).

**File:** `src/pages/About.tsx` — line 420 only.

