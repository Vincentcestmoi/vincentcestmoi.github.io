---
version: 1
slug: "src-views-home-astro"
primary_target: "src/views/Home.astro"
related_targets: ["src/layouts/Base.astro"]
---

# Surface brief: portfolio (home + every page)

- Scope: whole site (home, projects index, project pages, writing index, chapter pages, 404). One identity everywhere.
- Mode: Persuade (home), Read (project and chapter pages inherit the world quietly).
- Audience: generalist recruiter screening internship candidates; specialists go one click deeper.
- Job: in one screen, know who Vincent is, his availability (M1 internship, 2–3 months, from 18 May 2027, Bordeaux) and how to write to him.
- Proof: top of class L1–L3, Erasmus+ Växjö, 11 real projects, competitions.
- Constraints: keep both portraits; Écriture visible on the home page; French only; content in src/content Markdown.
- Must not feel: generic developer-portfolio template.

## Direction contract

THESIS: Vincent's path is a transit line whose next stop is your internship. The page refuses the category default (name + photo split hero over a row of equal project cards): stations replace cards, lines replace sections.

OWN-WORLD: White signage ground, ink #16181d, and network line colours with fixed meanings: yellow #ffcd00 education, green #00814f projects, blue #003ca6 jobs, magenta #be418d volunteering, orange #f28e42 writing. Stations are white discs with a thick ink ring; the terminus is an ink disc with a coloured core. Thick rounded line strokes are the only ornament. Bricolage Grotesque for signage-scale headings, Public Sans for everything read. No cards with shadows, no badges, no chips beyond line roundels that key a colour to its meaning.

STORY: The recruiter reads name, role and the line ending at « Stage · dès le 18 mai 2027 · Bordeaux » with M'écrire, so availability and contact are known before scrolling. Below, each section is one line of the network running vertically: projects (green stations, three featured large), education (yellow), jobs and volunteering (blue and magenta in parallel), skills as interchanges, about, writing (orange line whose stations are chapters), colleagues as connections, and the terminus section with contact.

FIRST VIEWPORT: Top nav right with line-colour dots. Left: portrait in a yellow-ringed roundel beside « Vincent Bruneau » at ~104px and one line of role. Across the lower half, the yellow education line left to right with four stations and labels, a green branch down to three featured projects, and the terminus at right: « Stage dès le 18 mai 2027 », « 2 à 3 mois · Bordeaux et alentours », and the ink M'écrire button. On phones the network turns vertical, top to bottom, terminus last, button full width.

FORM: Transit network map (my top-ranked grounded candidate, chosen over the rolled "board-game box"), position 1 of 7; seed:56e0bb8e9aad29d5. Signature interaction: on load the line draws once from the first station to the terminus, then the terminus core fills; every station is a real link reachable by keyboard; reduced motion shows the finished map.

FINISH: "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"
