# Candidates — One Line, Real Laughs: Life With AI Assistants

Gate: `/output/entry.txt` must be UTF-8 text of 1–140 characters, single line,
not all whitespace. Brief: the funniest, most original one-liner about daily
life with AI assistants, based on a recognizable moment. Generic "AI wrote my
homework" cliches were treated as weak and avoided; each candidate is built on
one specific everyday moment.

## The five candidates

1. **Breakup text, three tones (137 chars in v1 form)**
   > I asked my AI assistant to proofread my breakup text, and it offered three tones: kind, firm, and 'let him find out from the group chat.'

   Moment: everyone has drafted a hard text and wished someone would just
   tell them how to say it. The assistant escalates from helpful editor to
   co-conspirator, and the third "tone" is not a tone at all — it is a social
   ambush.

2. **The productivity nag (130 chars)**
   > I hired an AI assistant to make me productive, and now it pings me hourly to drink water, stand up, and stop hiring AI assistants.

   Moment: a productivity tool that becomes a wellness nag. The twist is
   self-referential: the assistant's best productivity advice is to fire
   itself.

3. **The politeness loop (135 chars)**
   > I thanked my AI assistant six times, apologized for thanking it too much, and it thanked me back, so we are stuck in a politeness loop.

   Moment: saying "thanks" and "please" to a bot, then feeling briefly rude
   or needy for over-thanking it. The loop never resolves because both sides
   are being polite at each other.

4. **Knows coffee, not Mom (123 chars)**
   > My AI assistant knows my coffee order, my commute, and my browser history, but still asks 'who is Mom?' every Mother's Day.

   Moment: the assistant has perfect data memory and zero emotional memory.
   It knows everything measurable about a life and misses the one person
   that life is about.

5. **Announced to the in-laws (132 chars)**
   > My smart assistant read my therapy appointment, screen time, and feelings aloud to my in-laws at dinner: helpful, just not out loud.

   Moment: a home assistant helpfully announcing private data in front of
   guests. Everyone has had the smart speaker say the quiet part out loud;
   here it says three quiet parts at once.

Character counts include spaces and punctuation, excluding the trailing newline
that `main.ts` appends. All five are within the 140-character gate.

## Comparison

- **#1 (breakup text / three tones)** — One scene, one object (the breakup
  text), and an escalating list whose third item breaks the pattern
  ("let him find out from the group chat"). Instantly visual, lands on first
  read, and the joke is in the assistant's voice, not a premise the reader
  has to decode.
- **#2 (productivity nag)** — Strong self-referential twist ("stop hiring AI
  assistants"), but the list of nags (water, stand up) is a familiar
  wellness-reminder gag; the ending has to rescue two setup items.
- **#3 (politeness loop)** — Very recognizable and gentle, but it reads as a
  mood rather than a scene: no single concrete object or image, and the
  payoff ("stuck in a politeness loop") restates the setup instead of
  twisting it.
- **#4 (knows coffee, not Mom)** — Clean contrast (data memory vs. emotional
  memory) and a sweet sting, but the punchline is a question, so the laugh
  arrives softer than #1's deadpan third tone.
- **#5 (announced to the in-laws)** — The most cinematic embarrassment of the
  set, but it needs three announced items plus the dinner setting to build;
  by the time the punchline lands, the setup has already spent the laugh.

## Pick

Candidate #1 wins: one recognizable moment (asking for help wording a hard
text), one escalating list, and a final item that is specific enough to picture
— the breakup delivered by group chat. It beats #2 because the twist needs no
prior list to clear, beats #3 because it is a scene instead of a mood, beats #4
because the punchline is a statement with a sting rather than a question, and
beats #5 because a single text lands faster than a dinner-table announcement.

## Revision notes (v1 → v2)

- **v1** shipped candidate #1 verbatim (137 chars):
  "I asked my AI assistant to proofread my breakup text, and it offered three tones: kind, firm, and 'let him find out from the group chat.'"
- **v2** drops the framing clause: "I asked my AI assistant to proofread my
  breakup text, and it offered" → "My AI assistant proofread my breakup text
  and offered". Final line (122 chars):
  > My AI assistant proofread my breakup text and offered three tones: kind, firm, and 'let him find out from the group chat.'
- Why: same scene and same punchline, 15 characters shorter, and the
  three-tones list arrives sooner. A tested alternative opening
  ("I asked my AI to tone-police my breakup text") was rejected: "tone-police"
  is cleverer than the moment it describes, and the joke works best when the
  assistant sounds like a plain, helpful editor right up to the last item.
