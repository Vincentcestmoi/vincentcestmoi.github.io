# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: a generalist recruiter or HR person (not an operations-research specialist) screening internship candidates. In under a minute they must understand who Vincent is, what level he is at, when and where he is available, and how to contact him, without reading any mathematics.

Secondary (confirmed by the site's content, not ranked by the user): specialist internship supervisors in operations research who open project pages for depth; classmates and friends listed in « Collègues & amis »; readers of his fiction.

## Product Purpose

Personal portfolio of Vincent Bruneau, M1 student (Master MAS, CMI OSIA, Optimisation) at Université de Bordeaux. Its job is to get him a 2–3 month M1 internship from 18 May 2027, in or around Bordeaux. Success: a recruiter reaches out (e-mail or LinkedIn) after a short visit. Secondary purpose: show the person behind the CV (fiction writing, volunteering, interests).

## Positioning

Top of his class three years running in a double maths–CS degree, who turns messy real problems (home-care rounds, marine protection zones, timetables) into mathematical models and solves them, and who also writes a fantasy serial. No neighbouring student portfolio can claim that exact combination.

## Operating Context

Visitors arrive from a LinkedIn profile, a CV or an application e-mail, often on a laptop during screening, sometimes on a phone. The site is in French only (decided in questionnaire round 1). Static Astro 7 site, hosted on GitHub Pages; all content lives in Markdown/MDX under `src/content/`.

## Capabilities and Constraints

- Pages: home (hero, featured projects, education, experience & volunteering, skills, about, writing, colleagues & friends, contact), projects index with theme filters, one page per project, writing index, one page per chapter, 404.
- 11 projects with real screenshots for some; drawn SVG motifs for the others.
- No CV PDF online (round 1 decision); e-mail is shown publicly (round 2).
- Light and dark themes exist today; keeping a theme switch is open.

## Brand Commitments

- Both portraits must stay: the colour portrait (`src/assets/portrait.jpg`) and the black-and-white one (`src/assets/portrait-bw.jpg`).
- The Écriture section must stay visible on the home page, not hidden in a footer link.
- One visual identity across the whole site, including project and chapter pages (reading pages stay highly legible).
- Not binding (user did not keep them): the polytope hero figure, the current fir-green accent, the squared-paper background.

## Evidence on Hand

Real: degree results (top of class L1–L3), Linguaskill C1 certificate, Erasmus+ semester in Växjö, project write-ups and screenshots in `src/assets/projects/`, GitHub repositories, competition entries (Global Game Jam 2025, Nuit de l'Info 2023/2024, Concours Général 2022), 13 chapters + epilogues of « Luc et Mélissa » and the standalone « Tedr̈ies Nòl ». No testimonials, no employer references, no CV PDF: do not fabricate any.

## Product Principles

1. A non-specialist understands the profile, availability and contact in one screen.
2. Every claim is backed by a project, a result or a document already on the site.
3. Depth is one click away for specialists, never in the recruiter's way.
4. The person shows through (writing, volunteering, colleagues) without diluting the internship goal.

## Accessibility & Inclusion

WCAG 2.2 AA contrast, full keyboard use, reduced-motion respected, readable on phones.
