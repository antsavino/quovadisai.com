# AI Canvas Journal — MVP Build Plan

> Working name: **Quo Journal** (canvas-first AI journaling)
> Guiding line: *Your thoughts are not tasks.*
> North star for the prototype: **prove that canvas-first AI journaling feels good.** Nothing else.

---

## 1. Refined Product Requirements Document (PRD)

### 1.1 Problem
People want space to reflect and feel heard without every thought becoming a task, a metric, or a chat log. Existing AI tools (ChatGPT, Notion AI, mood trackers) reframe reflection as productivity or surveillance.

### 1.2 Solution
An infinite, Excalidraw-style white canvas where a user clicks anywhere to start a journal entry, types naturally, and a calm AI mascot reflects beside that entry. When finished, the conversation collapses into a colorful, hand-drawn journal node that stays on the canvas. The canvas becomes a *visual trail of showing up* — not a list of dated chats.

### 1.3 Principles (non-negotiable)
- Not every thought needs fixing; not every emotion needs tracking.
- AI **reflects, mirrors, and asks** — it does not advise, diagnose, or direct.
- Spatial memory over chronological lists.
- The user stays in control; memory is opt-in.
- Safety first: crisis handling and clear "this is not therapy" framing from day one.

### 1.4 Primary user & job-to-be-done
A reflective individual who journals (or wants to) and finds blank pages or chat apps either intimidating or sterile. JTBD: *"When I have a thought I want to sit with, give me a calm space to write it out and feel gently heard — then let me keep it somewhere I can see I showed up."*

### 1.5 Core user stories (MVP)
1. As a user, I can sign in and land on my personal infinite canvas.
2. I can click empty canvas space to create a journal entry and start typing.
3. When I write, an AI mascot appears beside the entry and reflects back.
4. I can continue the conversation; it stays attached to that node.
5. I can click **Done** to collapse the entry into a colorful card showing a preview + `.....`.
6. I can drag nodes around the canvas, pan, and zoom.
7. I can reopen a node to read the full conversation and continue it.
8. I can delete a node (with confirm).
9. If I express crisis/self-harm, the AI breaks character and shows a safety response (incl. 988 for US).

### 1.6 Explicit non-goals for MVP
Mood tracking, analytics, streaks/gamification, dashboards, drawing tools, avatar/companion customization, voice, mobile app, social/sharing, advanced memory, multimodal, multiple canvases, search/tags, export.

### 1.7 Success signals (qualitative, not metrics-heavy)
- Test users say it "feels good / calm / different from a chatbot."
- Users create more than one entry in a session unprompted.
- The collapsed-card + canvas trail produces an "I can see my thoughts living here" reaction.

---

## 2. Simplest MVP Feature List

**Must have**
- Infinite white canvas (pan / zoom).
- Click empty space → new active journal entry box.
- Type → AI mascot appears beside the entry → reflective response.
- Multi-turn conversation scoped to that node.
- **Done / Collapse** → colorful hand-drawn card with preview text + `.....`.
- Draggable nodes; positions persist.
- Click card → reopen full conversation → continue or re-collapse.
- Delete node (confirm) → cascades to its messages.
- Auth (email magic link).
- Persistence (canvas, nodes, messages) with per-user isolation.
- One AI backend call (server-side) with the reflective system prompt.
- Safety guardrail layer (crisis keyword + model-side classification → safety card).
- "Not therapy" disclaimer on first run.

**Deliberately deferred** — everything in §1.6.

---

## 3. Recommended Tech Stack

| Layer | Choice | Why |
|---|---|---|
| Framework | **Next.js (App Router) + React 19** | Already in this repo; server components + route handlers keep AI keys server-side. |
| Hosting | **Vercel** | Native Next.js, edge/streaming support. |
| Canvas | **tldraw** (see §4) | Purpose-built infinite-canvas SDK with custom shapes. |
| Styling | **Tailwind v4** | Already in repo; fast to hit the playful look. |
| Auth + DB | **Supabase** (Postgres, Auth, RLS) | One service for auth, storage, row-level security. |
| AI | **Model-agnostic server route**, default **Claude (latest: `claude-opus-4-8`, or `claude-sonnet-4-6` for cost)** for reflective tone | Keep a thin provider interface so OpenAI/Gemini can be swapped. |
| State | React state + Supabase realtime later | Keep MVP local; no global store needed yet. |

Keep AI calls in a Next.js **route handler** (`/api/reflect`) so provider keys never reach the client.

---

## 4. Canvas: tldraw vs Excalidraw — Recommendation

**Recommendation: tldraw.**

| | tldraw | Excalidraw |
|---|---|---|
| Designed as | Customizable infinite-canvas **SDK** | A finished drawing **app** (embeddable) |
| Custom shapes (our journal node + mascot) | First-class `ShapeUtil` API — exactly our use case | Possible but you fight the app's own UI/model |
| React integration | Native React components inside shapes | Canvas-rendered; React-in-shape is awkward |
| Look ("Excalidraw feel") | Hand-drawn aesthetic achievable via styling | Native hand-drawn look out of the box |
| Persistence | Bring-your-own store (fits Supabase) | Its own scene format |

The product's whole value is a **custom interactive node** (live conversation → collapsing colorful card with React content). That is a custom-shape problem, which is tldraw's core strength. Excalidraw gets the *look* faster but actively resists embedding interactive React UI per element. Choose tldraw; recreate the Excalidraw hand-drawn vibe with styling (rough borders, handwritten font, soft fills).

> Fallback: if custom shapes prove heavy for the very first throwaway prototype, render nodes as absolutely-positioned React divs over a simple pan/zoom transform, then migrate to tldraw custom shapes. But default to tldraw.

---

## 5. Suggested Database Schema (Supabase / Postgres)

```sql
-- users handled by Supabase auth.users; profile mirror:
create table profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  settings jsonb default '{}'::jsonb,   -- response_style, faith_mode, preview_mode
  created_at timestamptz default now()
);

create table canvases (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text default 'My Canvas',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table journal_nodes (
  id uuid primary key default gen_random_uuid(),
  canvas_id uuid not null references canvases(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  x_position double precision not null,
  y_position double precision not null,
  width double precision default 280,
  height double precision default 200,
  color text default 'yellow',          -- enum-ish: yellow|sky|mint|lavender|peach|pink|orange|white
  title text,
  preview_text text,
  summary_text text,
  preview_mode text default 'first_sentence',
  is_collapsed boolean default true,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table journal_messages (
  id uuid primary key default gen_random_uuid(),
  journal_node_id uuid not null references journal_nodes(id) on delete cascade,
  role text not null check (role in ('user','assistant','system')),
  content text not null,
  created_at timestamptz default now()
);

-- deferred but cheap to stub:
create table memory_cards (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  content text not null,
  category text,
  user_approved boolean default false,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table ai_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade,
  journal_node_id uuid references journal_nodes(id) on delete set null,
  event_type text,                      -- reflect | summarize | safety_trigger
  model_used text,
  safety_classification text,           -- ok | sensitive | crisis
  created_at timestamptz default now()
);
```

**RLS (enable on every table):** `using (auth.uid() = user_id)` for select/insert/update/delete (join through node for `journal_messages`). This is the entire MVP security model.

---

## 6. AI Prompt Architecture

Three small, composable pieces. Keep it to a single model call per turn for MVP.

**(a) Static system prompt** — the reflective persona + guardrails:
```
You are a gentle reflective journaling companion inside a canvas journal app.
Your job: help the user feel heard and hear themselves more clearly.
You are NOT a therapist, doctor, lawyer, financial advisor, or crisis responder.
Do not diagnose, do not tell the user what to do, do not give major life,
medical, legal, or financial direction. Do not claim to be human or a friend.
Reflect back what you hear, mirror gently, and ask at most one thoughtful
question. Be warm, grounded, concise (2-4 sentences). Do not force action steps
unless the user explicitly asks for direction. Never use guilt or streak pressure.
```

**(b) Mode modifier** (appended based on `settings.response_style`):
- `just_respond` — natural conversational reflection (default).
- `reflect_back` — mirror only, no questions, no advice.
- `ask_one_question` — one thoughtful question, then stop.
- `help_me_understand` — gentle interpretation with humility.
- `ground_me` — calming present-moment language.
- `pray_with_me` — optional faith-based reflection (only if faith_mode on).
- `gentle_direction` — exactly one small optional next step (only when user asks).

**(c) Context window** — the node's `journal_messages` (role-tagged), trimmed to last N turns. No cross-node memory in MVP.

**Summary call** (on Collapse): a separate one-shot prompt → returns `{ title, summary_text }` for the collapsed card.

**Provider interface** (model-agnostic):
```ts
interface Reflector {
  reflect(messages: Msg[], opts: { mode: Mode; faith: boolean }): Promise<string>;
  summarize(messages: Msg[]): Promise<{ title: string; summary: string }>;
}
// ClaudeReflector (default), OpenAIReflector, GeminiReflector implement this.
```

---

## 7. Safety / Guardrail Architecture

Layered, cheapest-first. Runs server-side in `/api/reflect`.

1. **Pre-filter (fast, deterministic):** keyword/regex scan of the latest user message for self-harm, harm-to-others, abuse, immediate-danger signals. On hit → skip normal reflection, return the **safety response** directly; log `ai_events.safety_classification = 'crisis'`.
2. **Model-side classification:** the system prompt instructs the model that if it detects crisis it must break character and emit the safety card. (Belt-and-suspenders with layer 1.)
3. **Safety response content:**
   > "This sounds really serious, and I'm not equipped to handle emergencies. Please reach out to someone you trust or contact emergency services now. In the US you can call or text **988** for the Suicide & Crisis Lifeline."
   No reflection, no follow-up question, no advice.
4. **Sensitive (non-crisis) topics** (medical/legal/financial): model declines authoritative instruction and points to qualified professionals.
5. **Disclaimer gate:** first-run modal — "This is a journaling/reflection tool, not therapy, crisis support, medical, legal, or financial advice." Stored as accepted on profile.
6. **Memory is opt-in:** no auto-save of personal facts; deferred in MVP but never silently on.
7. **Audit:** every AI turn logs to `ai_events` (model, classification) for review.

---

## 8. UI Component Hierarchy

```
<App>
└─ <AuthGate>                      // Supabase session; first-run DisclaimerModal
   └─ <CanvasPage>
      ├─ <DisclaimerModal/>        // first run only
      ├─ <CanvasToolbar/>          // minimal: zoom %, "new entry" hint
      └─ <TldrawCanvas>            // tldraw editor + custom shape registry
         └─ <JournalNodeShape>     // custom ShapeUtil, renders one of:
            ├─ <ActiveEntry>       // expanded, editing state
            │  ├─ <EntryEditor/>   // textarea, autosizing
            │  ├─ <MascotBubble/>  // AI response card beside entry
            │  ├─ <MascotIcon/>    // mode indicator
            │  └─ <EntryActions/>  // Done / Collapse / Delete
            └─ <CollapsedCard>     // colorful hand-drawn card
               ├─ <PreviewText/>   // first sentence / summary
               ├─ <DotsIndicator/> // ".....""
               └─ <NodeMenu/>      // reopen / delete
```

Shared: `<Mascot>` (svg), color tokens, handwritten font for cards / readable rounded font for conversation.

---

## 9. Step-by-Step Development Plan

**Phase 0 — Foundation (½ day)**
1. Add deps: `tldraw`, `@supabase/supabase-js`, `@supabase/ssr`, AI SDK.
2. Supabase project; run schema §5; enable RLS.
3. Env vars (`SUPABASE_URL`, `SUPABASE_ANON_KEY`, `ANTHROPIC_API_KEY`).

**Phase 1 — Canvas shell (1 day)**
4. Mount tldraw on a `/journal` route; pan/zoom working.
5. Register `JournalNodeShape` custom shape; click empty canvas → create node.

**Phase 2 — Entry + AI (1–2 days)**
6. `ActiveEntry` editor; persist messages to Supabase.
7. `/api/reflect` route: provider interface + Claude default + system/mode prompt.
8. `MascotBubble` renders streamed/returned reflection; multi-turn within node.

**Phase 3 — Collapse / reopen (1 day)**
9. **Done** → call `summarize` → write `title`/`summary_text`, set `is_collapsed`.
10. `CollapsedCard` with random soft color, handwritten font, `.....`.
11. Click card → reopen; drag positions persist (`x/y` on drag end).

**Phase 4 — Safety + auth + polish (1 day)**
12. Auth (magic link) + `AuthGate`; first-run `DisclaimerModal`.
13. Safety pre-filter + safety card + `ai_events` logging.
14. Delete-with-confirm; empty-canvas onboarding hint.

**Phase 5 — Feel pass (½ day)**
15. Hand-drawn styling, mascot animation on appear/dismiss, font pairing, color set.
16. Dogfood: does it feel calm and good? Iterate on tone + animation, not features.

_Total: ~5–6 focused days to a testable prototype._

---

## 10. Claude Code / Lovable Build Prompt (First Prototype)

> **Build prompt — paste into Lovable or Claude Code:**
>
> Build the first prototype of **Quo Journal**, a canvas-first AI journaling app. Stack: **Next.js (App Router) + React + Tailwind + tldraw + Supabase + Anthropic Claude**. Keep it intentionally simple — the only goal is to prove that canvas-first AI journaling feels good.
>
> **Core experience:** An infinite white canvas (tldraw) that pans and zooms. Clicking empty space creates a **journal node** (a custom tldraw shape). In its active state the node is an expandable card: the user types a journal entry in a textarea; on submit, a calm **AI mascot** (small SVG, beside the card) returns a gentle reflective response shown in a hand-drawn speech bubble. The conversation is multi-turn and scoped to that node. A **Done** button collapses the node into a colorful, hand-drawn card showing a preview (first sentence or an AI summary) plus a `.....` indicator. Cards are draggable and their positions persist. Clicking a card reopens the full conversation to continue or re-collapse. Nodes can be deleted with confirmation.
>
> **AI:** Server route `/api/reflect` calling Claude (`claude-sonnet-4-6`) behind a small `Reflector` interface so the provider can be swapped. System prompt: a gentle reflective journaling companion that mirrors what it hears and asks at most one thoughtful question, in 2–4 warm concise sentences. It is **not** a therapist/doctor/lawyer/financial advisor/crisis responder; it never diagnoses, never tells the user what to do, never claims to be human, never uses guilt or streaks. A separate `/api/summarize` returns `{title, summary}` on collapse.
>
> **Safety:** Before reflecting, scan the user message for self-harm / harm-to-others / immediate-danger signals; on a hit, skip reflection and return a calm safety card pointing to trusted people and emergency services (US: **988**). Show a first-run disclaimer: "This is a journaling and reflection tool — not therapy, crisis support, or medical/legal/financial advice."
>
> **Data (Supabase, RLS on, `auth.uid() = user_id`):** `profiles`, `canvases`, `journal_nodes` (x, y, width, height, color, title, preview_text, summary_text, is_collapsed), `journal_messages` (node_id, role, content). Email magic-link auth.
>
> **Look & feel (critical):** Excalidraw-style playful and hand-drawn — soft colorful fills (warm yellow, sky blue, mint, lavender, peach, soft pink, orange, notebook-white-with-blue-border, assigned randomly), rough/imperfect rounded borders, subtle sketch shadows, handwritten font on collapsed cards, a readable rounded font in conversation, light doodle touches, warm spacing, a small friendly mascot that appears beside the active entry and disappears on Done. **Avoid** corporate/sterile/dashboard/clinical UI and standard chatbot bubbles.
>
> **Do NOT build:** mood tracking, analytics, streaks, drawing tools, avatar customization, voice, mobile app, sharing, advanced memory, search, export, multiple canvases. Ship the smallest thing that proves the feeling.

---

### Appendix — One-line answers to "is this overbuilt?"
Everything above maps to the MVP must-haves only. Memory cards, `ai_events`, and the provider interface are the *only* forward-looking pieces, and each is either a trivial stub (tables) or a thin abstraction that prevents an early hard-lock — none add prototype scope.
