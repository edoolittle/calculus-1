# MATH 110 Calculus I — Lab Instructor's Manual

This is the **public, open teaching-materials edition** of the manual. The
first developed module is Section 1.7, the epsilon–delta game, placed
after Chapter 3. These are 50-minute teaching guides, not compulsory
worksheets. The weekly quiz is independent work after the lab.

## Build

Run these commands from the repository root with GNU Make and a working
pdfLaTeX installation (standard LaTeX, AMS mathematics, geometry,
booktabs, tabularx, fancyhdr, xcolor and PGF/TikZ packages):

    make -C Labs manual      # complete manual
    make -C Labs LAB017      # individual module
    make -C Labs             # complete manual and all individual modules
    make -C Labs clean       # remove generated build directory

PDFs appear in Labs/build/. The shared source and diagrams are compiled
directly; no Asymptote, external graphics, shell escape, or network access
is needed. Each recipe runs pdfLaTeX twice to resolve page references.
The manual has its own targets so the course-wide Makefile can be
integrated with the lab builds in the reproducible-build work.

## Structure

    Labs/
      lab-common.tex                    shared document class, layout, macros
      MATH110-Lab-Instructor-Manual.tex  ordered master document
      LAB017.tex                        standalone wrapper; retained entry point
      modules/
        LAB017.tex                      Section 1.7 teaching content and TikZ

To add a module:

1. Create a content-only file in modules/ with a stable identifier and a
   call to the shared labmodule macro. Do not include a document class.
2. Create a top-level standalone wrapper named LAB...tex following LAB017.
3. Add the content file to the explicit ordered input list in the master
   manual. Section identifiers do not determine the instructional order.
4. Include placement, goals, preparation, a timed 50-minute plan, prompts
   and worked solutions, optional extension activities, accessibility and
   a general quiz handoff. Use unique labels for page references.
5. Build both the manual and standalone module; inspect the rendered pages.

The master contains only completed/drafted modules, not placeholders.
Do not hard-code dates or page numbers inside module bodies. Diagrams
use TikZ and must include textual explanations or an equivalent
nonvisual mathematical activity.

## Public/private boundary

Public material is covered by the repository's existing license:
original teaching activities, worked practice solutions and diagrams.
Instructor-only quiz-selection guidance, unreleased assessments and
question-bank exports, Moodle course backups, student records, and
restricted materials are not included. Keep them in authorized private
course storage. Check for these materials before each commit.

The full instructor-review pilot is retained separately in the private
course workspace; the public module intentionally omits its assessment
selection table and proposed quiz blueprint.
