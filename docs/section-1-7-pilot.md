# Section 1.7 pilot — instructor review

Sequence: 2.1–2.8 → 1.7 → 3.1. Do not add a separate 2.9 lecture.
The existing dated syllabus and common.tex are intentionally unchanged
until the new term calendar is confirmed.

## First review
- Lecture 1.7: replace stub, including two original TikZ diagrams.
- Problem Set 1.7: nine questions and worked solutions in C/B/A tiers.
- Labs/LAB017.tex: first instructor-manual module; 50 minutes, no in-lab quiz.
- Lecture 3.2: one epsilon–delta application of MVT.
- Targeted corrections in FS02, LE031, LE042 and PS045.

## Before release
- Compile from each source directory using the existing LaTeX workflow
  (the lab module can be built with pdflatex twice from Labs).
- Inspect each rendered page/slide; especially all diagram labels and contrast.
- Update the new term schedule, then rebuild the existing named PDFs
  and upload them to Moodle Private files, preserving filenames and aliases.
- Create or confirm the Moodle development clone, and import only tested
  question/glossary XML there. Do not overwrite the live student course.
- Keep Moodle exports, unreleased quiz items, and licensed third-party
  material out of this public repository.

## Next Moodle pilot
- STACK: parameterized linear tolerances, quadratic derivative predictions,
  safe and optimal delta, reciprocal functions, holes, zero derivatives,
  and nonexistence. Distinguish any valid delta from the largest delta
  in the answer tests, and include feedback for invalid or zero deltas.
  Test multiple random seeds and boundary values in Moodle.
- JSXGraph: a labelled epsilon band, delta band, curve, tangent and
  numerical input alternative to dragging. The visual is exploratory,
  not a proof.
- Glossary: limit, epsilon, delta, neighbourhood, derivative, tangent,
  absolute value, tolerance and continuity; manually export/import glossary
  XML each term.
- Quiz: unsupervised, available from end of lab until midnight that day.
  Confirm actual lab dates and timing before setting availability.
- Separate private Moodle version-control workflow: user-free backup,
  question bank and glossary exports; reconcile changes by other designers
  with a fresh export before importing revisions.

## Larger course roadmap
1. Repair mathematical and build-blocking errors; complete missing integration
   materials and formula sheet.
2. Pilot Section 1.7 and validate its instructional sequence with students.
3. Simplify lengthy MVT materials, without making its epsilon–delta
   reinforcement more than the one example.
4. Expand STACK across course outcomes, with practice and assessment separated.
5. Convert existing Asymptote figures incrementally to TikZ; use JSXGraph
   for interactive Moodle counterparts and provide nonvisual alternatives.
6. Expand the lab manual module by module, allowing more activities than
   fit in the scheduled 50 minutes.
7. Develop Indigenous mathematics activities with locally appropriate
   knowledge holders and permission when needed; avoid invented cultural
   attributions. Distinguish mathematical measurement models from Indigenous
   knowledge itself.
8. Establish term-to-term reproducible release and Moodle export/import checks.

## Validation status
Source-level checks and symbolic differentiation of corrected
antiderivatives completed. PDF rendering is pending because the execution
environment lacks a usable pdflatex format and TeX packages. No STACK,
JSXGraph or Moodle runtime tests have been performed.
