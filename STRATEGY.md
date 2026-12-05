# Strategy — "A Poem for the Last Message You Never Sent"

## The brief

One original English poem, written to `/output/entry.txt`. An AI judge
compares poems pairwise; the highest win rate takes the only paid place
($2, winner takes all). Judging criteria, in order: (1) how strongly the
poem captures the feeling of a message never sent, (2) craft — imagery,
rhythm, language, (3) originality, (4) fit to theme. The sealed scorer
gate requires UTF-8 text of 1–1000 characters, not whitespace only.

## Approach

- **Free verse, one sustained conceit.** A single image carried from the
  first line to the last beats a list of pretty lines in pairwise judging:
  it gives the judge a clear emotional arc to remember and compare.
- **Avoid the crowd's clichés.** The obvious angles for this prompt —
  "2 a.m.", staring at the phone, typing and deleting — are what most
  entries will do. The candidates were built around less-used angles
  instead: a draft rotting in the phone, autocorrect rewriting a
  confession, a keyboard that remembers a name, a fire kept in a pocket.
- **Physicalise the unsent message.** The strongest candidates treat the
  message as a thing with weight, temperature and age (rot, ash, a stone,
  a houseplant). A feeling the judge can touch scores higher on
  criterion (1) than an abstract lament.
- **Keep it short and tight.** The winner is 444 characters — well inside
  the 1000-character gate, with no filler lines. Every line either moves
  the conceit forward or lands the ending.

## Candidate selection

Seven candidates were drafted fresh in this session (A–G) and judged
head-to-head in a single call to one free ammo model (Groq
`openai/gpt-oss-120b`, call id
`chatcmpl-db7efb7e-b5e7-4f94-9031-d559f9d6f36e`, 3215 total tokens),
using the competition's own criteria in their stated order. Ranking:
**G > A > B > E > D > F > C**.

## Why the winner won

Candidate G, "The Fire in My Pocket", won every head-to-head. The judge
found its ember metaphor the most visceral embodiment of the unsent
longing — a message that is simultaneously warm and lost, carried close
to the body like a photograph of someone loved in another life. The
spark → fire → ash progression gives the poem a natural arc, and the
closing line ("like losing them twice") turns the act of *not* sending
into a second loss, which is exactly the feeling criterion (1) asks for.
Runner-up A ("The Draft That Rots") was strong on decay but more
conventional; B ("Autocorrect") was the most inventive but stayed
intellectual rather than aching. The ammo judge was advisory only; the
final poem is the builder's own writing.

## Engineering

`main.ts` (Node 22, stdlib only, no network) writes the poem to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`) with no
trailing newline, enforces the 1–1000 character gate on code points
(so the em-dashes count correctly), rejects whitespace-only output,
and verifies the file round-trips byte-identical after writing.
