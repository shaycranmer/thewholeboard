# The Whole Board

**Great Lakes plastic pollution, mapped: who's working on it, what's measurably worked, and what's still unclaimed.**

Twenty-two million pounds of plastic enter the Great Lakes every year. So do two hundred organizations' worth of response, spread across eight states, two countries, and tribal nations, each holding a piece of the picture no one else has. A global water crisis is just nested local water crises, and the people working them deserve to see the whole board they are part of. This site exists to help with that: to turn knowledge the field carries in its heads into public infrastructure that survives turnover, travels to newcomers, and can be laid on a decision-maker's desk.

**Live site:** _(GitHub Pages URL after deploy; custom domain: thewholeboard.org)_

## What's here

- **The Map**: every organization, filterable by type, lake, and focus, with what each is asking for
- **What's Working**: measurable wins with the playbooks that made them happen
- **Open Water**: unclaimed work, framed as invitations: research questions, policy openings, coordination gaps
- **The Report**: *22 Million Pounds: Mapping the Response to Plastic Pollution in the Great Lakes*, the full narrative synthesis
- **How We Know This**: methodology, the confidence-flag system, limitations, and every source

## Design commitments

1. **Every number is a door.** Each claim carries a source chip; click it for the citation, link, confidence grade (⬤ strong / ◐ moderate / ○ flagged), and retrieval date. If you can't verify a claim in under 60 seconds, that's a bug.
2. **Free and undefundable.** Static files, no server, no accounts, no build step, dependencies vendored into the repo. Hosting costs nothing and can't be cut.
3. **The data is yours.** Everything displayed lives in plain JSON under `data/`: download it, open it in Excel, correct it, extend it. Code is MIT; data and report are CC BY 4.0.
4. **Issue-agnostic by law.** Plastics is the first lens, not the subject. Every record carries an `issue` field; new lenses (phragmites, water quantity) drop in by adding data, not pages.
5. **No tribal data without partnership**, following CARE principles. The architecture is built to hold Indigenous data under Indigenous authority, if and when nations choose to bring it.

## How this was made (and why that's the point)

The Whole Board is a proof of concept in AI-human collaboration for the nonprofit sector, built by a human researcher (direction, domain judgment, field instinct, error-catching) working with an AI collaborator (wide synthesis, drafting, data structuring). The collaboration is documented, not hidden: the confidence-flag system exists precisely because AI can misplace certainty; the methodology page records where human judgment overruled AI inference. The sector with the most direct contact with human need is historically last to adopt new leverage. This project is an argument, in working code and cited prose, that it shouldn't be.

## Running locally

It's a static site, but browsers restrict `fetch()` on `file://` URLs, so use any tiny server:

```
python3 -m http.server 8000
```

then open http://localhost:8000. (On GitHub Pages it just works.)

## Repo hygiene rules

- No personal data, credentials, or private correspondence, ever. Organizational public info only.
- One external runtime dependency exists: OpenStreetMap map tiles on The Map page. Everything else (including Leaflet) is vendored in `lib/`. If tiles are unreachable, the org list below the map carries the full content.

## Status / TODO

- [x] Site skeleton: all six pages, shared styles, source-chip system, sample data
- [ ] Full data population from research files (`organizations.json` → 200+ records)
- [ ] Report Sections 3, 5, 6 + appendices; pour full text into `report.html`; generate `report.pdf`
- [ ] Needs-assessment responses incorporated
- [ ] Deploy: GitHub Pages, then point thewholeboard.org
