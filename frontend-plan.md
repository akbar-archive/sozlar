# frontend-plan.md — Sozlar Web App

## Vision
A simple, smooth vocabulary learning web app with rounded UI, minimal friction, and fast practice loops. Focus on interaction speed, repetition, and clarity.

---

## Tech Stack
- React + Vite
- TailwindCSS
- supabase-js (direct SQL access)
- JWT (manual session handling, not Supabase Auth)
- React Router

---

## Routes

/
→ auth redirect (checks session)

/signin
→ login page

/signup
→ registration page

/dashboard
→ main panel

/practice
→ learning mode

/me
→ profile page

---

## Auth Flow (JWT-based)

### Flow
- On app load (/):
  - check localStorage token
  - validate token (decode or backend check via Supabase query)
  - if valid → /dashboard
  - else → /signin

### Storage
localStorage:
- token
- user_id

### Notes
- No Supabase Auth
- Manual login/signup via users table
- JWT used only for session tracking

---

## Pages

## 1. Sign In / Sign Up

### UI
- simple centered card
- rounded inputs
- minimal layout

### Fields
- username
- password

### Behavior
- signup inserts into users table
- login returns JWT
- redirect to /dashboard

---

## 2. Dashboard

### Header
- profile button (top right) → /me
- no logout button in header

---

### Stats
Derived from in-memory words state:
- total words
- learning words (new + learning)
- mastered words

---

### Words Table

#### Features
- shows latest words
- no dashboard selection system
- no pagination/load-more row
- compact real table layout (not card rows)
- horizontal scroll only inside table container
- columns: word | translation | lang
- no date column
- language shown as one compact value with flags (e.g. 🇺🇿 uz -> 🇷🇺 ru)

#### UX
- skeleton loaders on initial fetch
- smooth row rendering
- language labels displayed in rows
- word/translation text is larger for quick scanning
- lang column remains compact (less width than word and translation)

---

### Actions
- Start Practice
- Add Word (dialog)

---

### Add Word Dialog

#### Fields
- word
- translation
- source_lang
- target_lang

#### Defaults
- source_lang = uzbek
- target_lang = russian

#### Behavior
- submit inserts word into Supabase
- new item appears instantly at top (in-memory update)
- uses shared dialog component with blurred backdrop (same modal system as logout and confirms)

---

## 3. Practice Page

### Entry
- user clicks Start Practice on dashboard

### Input State
- practice words are passed via in-memory/session payload from dashboard

### Start Step
- show the same compact table used in dashboard
- user selects rows by tapping/clicking full row (touch friendly)
- only selected words are used for test session

### Practice Modes
1. word → translation
2. translation → word
3. random mix

---

### UI Flow
- show prompt (word or translation)
- input answer
- single primary button flow: `Check` then `Next`
- clear direction hint: `Translate {promptLang} -> {answerLang}`
- no `Card x of y` header text

---

### Check Logic
- normalize input (trim, lowercase)
- allow minor typos tolerance

---

### Feedback

- feedback panel stays hidden until answer is checked
- feedback panel animates in/out (no fixed blank space)

#### Correct
- green highlight
- still shows actual expected answer text for clarity

#### Incorrect
- show correct answer
- show button: Mark as correct anyway

---

## Results Screen

### Show
- total correct
- total incorrect

### Mistakes Table
- full compact table (not dialog modal)
- includes all selected words from the test run
- mistakes appear first, then correct words
- language column remains visible

### Actions
- per-row Learned action for correctly answered words sets status = 'mastered'
- top-level result counts are displayed as clear status chips (not plain inline text)

### Back Navigation
- pressing Back on practice asks for confirmation before leaving

---

## 4. Profile Page (/me)

### UI
- name
- username
- logout button

No edit functionality for now

---

## Logout

### Behavior
- logout button is on /me
- opens confirmation dialog first
- on confirm, session is cleared and user is redirected to /signin

---

## UX Rules

- rounded UI everywhere
- smooth transitions
- skeleton loaders on initial data load
- minimal UI noise
- use icons for major actions and navigation
- keep table UI compact (small row height / concise typography)
- keep modal visuals consistent by reusing one dialog component

---

## Performance Rules

- reduce Supabase calls
- single words fetch on dashboard mount
- keep words in memory and derive stats locally
- avoid extra fetch on practice entry
- keep local state primary where possible

---

## SEO / GEO Baseline

### Head Metadata
- meaningful title and description
- robots and keyword metadata
- canonical and hreflang links
- Open Graph and Twitter card metadata
- structured data (`WebApplication` JSON-LD)

### Geographic Signals
- `geo.region`, `geo.placename`, `geo.position`, and `ICBM` tags for regional relevance

### Discovery Files
- `public/robots.txt`
- `public/sitemap.xml`
- `public/site.webmanifest`
- `public/favicon.svg`

### Notes
- Production SEO URLs currently target `https://sozlar.web.app`; update canonical URL, sitemap URLs, and robots sitemap link if domain changes.

---

## Architecture

### Structure

src/
  components/
    ui/
      Button.tsx
      Input.tsx
      Modal.tsx
      Loader.tsx
      Skeleton.tsx
      WordsTable.tsx

    dashboard/
      StatsCards.tsx
      WordsTable.tsx
      WordRow.tsx
      DashboardHeader.tsx
      AddWordModal.tsx

    practice/
      PracticeCard.tsx
      AnswerInput.tsx
      PracticeHeader.tsx

---

  hooks/
    useAuth.ts
    useWords.ts
    usePractice.ts

---

  lib/
    supabaseClient.ts
    auth.ts
    jwt.ts
    utils.ts
      normalizeText.ts
      compareAnswers.ts
      formatDate.ts

---

  pages/
    signin/
      index.tsx

    signup/
      index.tsx

    dashboard/
      index.tsx

    practice/
      index.tsx

    me/
      index.tsx

    index.tsx

---

  types/
    auth.ts
    word.ts
    practice.ts

---

  App.tsx
  main.tsx

---

### Principles
- UI components are dumb
- hooks handle logic
- lib handles data access
- avoid duplication (DRY)
- keep modules independent (SOLID)

---

## Product Philosophy

The app is a learning loop system:
- input → recall → correction → reinforcement

Not a dictionary or note app.
It is designed for repetition and retention, not storage.