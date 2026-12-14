---
name: stitching-voices
description: Work with the Stitching Voices MCP, an archive of what people said on camera in YouTube talks, interviews, podcasts and news, cut into shareable video stories. Use whenever the user wants a video story, supercut, explainer, documentary research or rough cut, a cut list for an editor or video pipeline, the moment someone said something, or subtitles, made from real people speaking; or names Stitching Voices. Covers choosing the right path for the request, using each tool well, and what makes any cut good.
---

# Stitching Voices

Stitching Voices searches what people said on camera and cuts the moments you choose into a story: a link that
plays the clips back to back from the original YouTube videos, plus a cut list (video, start, end, exact words). Every
word in a story was said by the person you hear; you choose spans of real speech, you never write a quote.

The tools are simple. What goes wrong is judgment: searching before knowing what the user wants, taking the first hit,
cutting a clip that only makes sense with what came before it, following a speaker off topic. This skill is about
that judgment.

## 1. Decide what the user wants out

Pick the path before the first search. If the request is ambiguous, ask one short question; if the user gave a plan,
an outline or a list of people, follow it rather than yours.

| The user wants | Deliver | Path |
|---|---|---|
| A video or story about a subject, person or event | a story link | pick a shape ([SHAPES.md](SHAPES.md)), plan it, gather, cut, read back |
| A supercut: many people, or one person many times, saying a thing | a story of short clips | exact phrase and variants in `search`, `timeline` for the dates, short clips |
| To know where or what someone said about something | moments with links and exact words | `search` with their name as `title`, read around with `get_transcript`, give `https://youtu.be/<id>?t=<s>` links; no story needed |
| Research for a documentary or a piece | a map: threads, sources, voices, lines said years before | `discover`, then read the sources; report what exists and what is missing; offer a rough cut |
| A rough cut or cut list for their editor or video pipeline | a story plus its cut list | as for a story; then `/stories/<id>/cutlist.csv` or the cut list in `create_story`'s result |
| Subtitles or a transcript | an SRT, VTT or text file | `get_transcript` with `format` srt or vtt |

## 2. Use the tools well

- **search** finds ~30-second passages by meaning and by exact words. Write the query the way a person would say it
  out loud, and try several phrasings: plain words, the field's words, a concrete example, the exact phrase. The
  first hit is rarely the best: look at several before you choose.
- **A person's own voice:** put their name in `title` (it matches the video's title or channel). Without it you mostly
  get other people talking about them. Use `channel` for one show, `after` / `before` for a period: what
  people said before an event happened (`before` its date) is often the most valuable and the hardest to find, because
  the archive is full of hindsight.
- **discover** maps a subject before you search: threads in time order, first-hand sources (the long interviews and
  talks), lines said years before the peak. Use it for anything with a plot or a subject you do not know well. Put
  the subject first in `names`, then the people at its centre. ~30 s. Its early lines can be a different thing with
  the same name (an acronym, a namesake): check they are about your subject.
- **timeline** gives a word or phrase's life: first said on camera, by whom, videos per month, the peak. It counts
  that exact wording only, so it dates a phrase; it does not find its variants (search does).
- **get_transcript** around every clip you consider, a minute or two either side. The transcript is machine captions:
  no speaker names, little punctuation, unusual names misspelled (search the spelling captions would use, e.g.
  "Alexander Wang" for Alexandr Wang). On a talk show, panel or news piece, check who is speaking at the start of the
  clip: the host, narrator or interviewer often speaks first. Results do not name the speaker: work it out from the
  transcript, the video title and the minute before. If you cannot tell who is speaking, do not use the clip.
- **index_videos** adds a YouTube video, channel or playlist the archive lacks; poll **get_video** until `searchable`.
- **create_story** cuts the clips in order. Per clip, either `start` / `end` with `widen` on (the default: it moves
  each edge to where the speaker's thought begins and ends), or `quote` as "first words ... last words" copied
  exactly from the transcript with `widen: false` when you have read the edges yourself. A quote that was not said is
  refused. Each call makes a new story, so cutting again is cheap. Widening can move an edge the wrong way (end a
  clip before the point you wanted): compare each clip's returned start and end with what you asked for, and use
  `quote` where it moved. Start and end seconds snap to caption lines; to begin or end inside a line, `quote` is the
  only way.
- **read_story** with `context` (e.g. 15) shows the story as text with what was said just before and after each clip.
  This is how you check the cut.
- Dates: a video's date is its upload date. Archive and compilation channels re-upload old segments; date those
  from what is said and from the web, not from the upload.

## 3. What makes any cut good

Whatever the shape, check every clip against these:

- **On the request.** It serves what the user asked for. Speakers drift to their favourite neighbouring subject; keep
  the part that serves the request, even when the drift is the most impressive part of the talk.
- **Stands on its own.** A viewer who has heard only the clips before it understands it. No "this", "these", "he",
  "as I said", demo or slide that points to something you cut. If it leans, start earlier or choose another.
- **A whole thought.** The speaker gets to finish. In a story with talk, most clips run 20-90 s; in a supercut or a
  run of promises, 3-20 s is right, but each one still completes its line.
- **Clean edges.** Starts on the sentence that opens the thought, or on the interviewer's question when the answer
  needs it. Ends where the point lands: not on "okay, so now...", a laugh, or the start of the next point.
- **The moment itself, not a mention of it.** Three look-alikes rank high in search and are not the moment: a host
  reading the line in the episode's opening teaser; someone quoting or attributing it ("as Jensen says..."); a
  produced piece (news package, documentary) where a narrator retells what the person said between short bites. Use
  the person saying it themselves; in a produced piece, cut to their own words, or find the original interview.
- **The best voice.** The person it happened to, then insiders and witnesses, then experts whose job it is; a news
  anchor summarising almost never. A concrete example beats an abstraction from a bigger name.
- **Each clip adds something.** If two clips make the same point, keep the better one. Ten people each saying one line
  of your outline is a lip-sync, not a film: cut to a new voice when it answers, contradicts or shows what came before.
- **Fair.** Every clip means what its speaker meant, read with what was said around it. Never pair two clips so they
  imply something neither said; the same topic is not the opposite stance. On a contested matter, each side in its
  own words. The date in the label shows when it was said: a witness looking back is fine when the label says so, but
  do not pass hindsight off as what people said at the time.
- **Labelled.** `Name · role, show or venue, Mon YYYY`, under 60 characters, e.g. `Brian Greene · physicist, Royal
  Institution, Apr 2021`. The person heard first; when a clip opens on an interviewer's question, the one who answers.
  Labels carry who, where and when; do not write anything else into the film. A clip with several speakers (an
  interview exchange) is labelled by the one who carries it; a clip that hops between unrelated speakers needs cutting.
- **The right length.** Stop when the story is told. Shorter beats longer.

Then read it back with `read_story` as someone who knows nothing about the subject, clip by clip, and cut again
until every clip passes. A flaw you have seen is a reason to cut again, not a note for the handover: fix it, replace
the clip, or drop it.

## 4. Hand it over

Give the `watch_url` (it plays in any browser and can be shared), and the cut list if they will edit it. Say plainly
what you could not find (a voice missing from the archive, a beat with no good clip) rather than filling the gap with
a weaker clip. A story is unlisted unless the user asks for it to be public.
