# Repository Summary

Last reviewed: 2026-12-19

This file is a quick map of the repository so future updates do not need to
rescan the whole folder before making small changes.

## Purpose

This repository hosts DBMS and MySQL learning materials as a GitHub Pages site.

Published site:

- https://vudmvn.github.io/dbms-course

## Site Architecture

- GitHub Pages is built with Jekyll.
- `_config.yml` controls the site metadata, URL, base path, Markdown behavior,
  included content folders, and excluded temporary/build files.
- `index.md` is the homepage and table of contents for the course.
- Content Markdown files are stored under topic folders, usually with local
  `images/` subfolders beside each lesson.
- GitHub Actions builds the site into `_site` and deploys it to Pages.

Important Jekyll settings:

- `url`: `https://vudmvn.github.io`
- `baseurl`: `/dbms-course`
- `markdown`: `kramdown`
- `permalink`: `pretty`
- Explicitly included folders: `DBMS_Basic`, `lectures`, `syllabus`
- Course content is organized under `lectures/` (`lectures/introduction/`, `lectures/entity-relationship-model/`, `lectures/relational-model-and-functional-dependencies/`, `lectures/normalization/`, and `lectures/MySQL/`) and covered by the Pages workflow trigger paths (`lectures/**`).
- Excluded temporary/build files include `TEMP_MARKDOWN_INPUT.md`, `node_modules`,
  and common LaTeX/log output files.

## Top-Level Structure

- `.github/workflows/pages.yml`
  - GitHub Actions workflow for building and deploying GitHub Pages.
  - Runs on push to `master` or `main` when relevant site files change.
  - Can also be run manually with `workflow_dispatch`.

- `assets/`
  - Shared site assets.
  - `assets/images/` contains shared images such as book covers.
  - `assets/interactive/` (`dbms-interactive.css` & `dbms-interactive.js`) provides the shared DRY stage-locked assessment, simulator mount, Master Hub `localStorage` sync, CSV report, and 2x High-DPI Canvas PNG certificate engine for interactive `.html` lessons.
  - `assets/beamer/dbmsbeamer.sty` provides the shared XeLaTeX Beamer theme, brand colors, SQL `listings`, TikZ styles, and classroom poll macros for lecture slide decks.

- `CONTENT_PHILOSOPHY.md`, `LECTURE_MD_TEMPLATE.md`, and `templates/`
  - `CONTENT_PHILOSOPHY.md` defines the Orthogonal 3-Format Learning Triad ("Read in `.md` · Do in `.html` · Teach in `Slides`"), Bloom-stratified zero-overlap quizzes (`<details>` Concept Checks in `.md` vs Applied/Diagnostic Checkpoints & Simulators in `.html` vs Live Class Polls in `Slides`), and Technical DRY rules.
  - `LECTURE_MD_TEMPLATE.md`, `templates/LECTURE_HTML_TEMPLATE.html`, and `templates/SLIDE_BEAMER_TEMPLATE.tex` provide the canonical authoring templates for the 3 formats (excluded from Jekyll publishing).

- `syllabus/`
  - Dedicated storage folder for official course syllabi (original documents and Markdown conversions):
    - `syllabus/syllabus-vnuis.md` & `syllabus/Syllabus_Database_VNUIS.pdf` (VNU-IS `INS2080`).
    - `syllabus/syllabus-neu.md` & `syllabus/27-DatabaseManagementSystem_221103.docx` (NEU `EP03.CNTT1152`).

- `lectures/`
  - Contains all lecture modules:
    - `lectures/introduction/`: Core DBMS introduction lessons.
    - `lectures/entity-relationship-model/`: Conceptual modeling lessons and ER labs.
    - `lectures/relational-model-and-functional-dependencies/`: Relational schema, key types, ER-to-relational mapping, functional dependencies & Armstrong axioms, and FD types & minimal cover lessons with a central interactive learning hub.
    - `lectures/normalization/`: Normal forms overview plus 1NF, 2NF, 3NF, and 4NF lessons.
    - `lectures/MySQL/`: MySQL lessons and how-to guides organized by topic folder (`mysql-server`, `database-administration`, `data-definition`, `querying-data`, `index-optimization`, `data-modification-transactions`, and `programmability`).
- `_config.yml`
  - Jekyll/GitHub Pages configuration.

- `index.md`
  - Homepage and manual navigation index.
  - Supports a Vietnamese/English language switcher and an interactive VNUIS/NEU syllabus tab switcher on the same page.
  - Organizes course materials into 12 thematic blocks where MySQL practice is interleaved alongside database theory (without weekly divisions).
  - When adding a new published lesson, add its link here.

- `DEPLOYMENT_RULES.md`
  - Human-readable deployment notes and update process.

- `REPO_SUMMARY.md`
  - This quick repository map and maintenance note file.

- `TEMP_MARKDOWN_INPUT.md`
  - Temporary Markdown input file.
  - Currently contains temporary lesson input metadata and is
    excluded from the published site.

## Content Inventory

Current homepage sections (12 interleaved Theory & MySQL thematic blocks):

- Course syllabus (`syllabus/` — interactive tabs for VNUIS & NEU syllabi)
  - `syllabus/syllabus-vnuis.md` & `syllabus/Syllabus_Database_VNUIS.pdf`
  - `syllabus/syllabus-neu.md` & `syllabus/27-DatabaseManagementSystem_221103.docx`

- Reference books
  - Shared cover images in `assets/images/`

- Introduction
  - `introduction/01-introduction-to-dbms/introduction-to-dbms.md`
    - Slides: `gioi_thieu_csdl_vi_beamer.pdf`
    - Slides: `gioi_thieu_csdl_en_beamer.pdf`
    - Web: `introduction.html`
  - `introduction/02-dbms-system-architecture/dbms-system-architecture.md`
    - Slides: `kien_truc_dbms_vi.pdf`
    - Slides: `kien_truc_dbms_en.pdf`
  - `introduction/03-three-schema-architecture/three-schema-architecture.md`
    - Slides: `data_independence_beamer_pdflatex.pdf`
    - Slides: `data_independence_beamer_english_pdflatex.pdf`
  - `introduction/04-choosing-the-right-dbms/choose-right-dbms.md`
    - Slides: `choose-right-dbms-vi.pdf`
    - Slides: `choose-right-dbms-en.pdf`

- Entity Relationship Model
  - `entity-relationship-model/data-modeling/data-modeling.md`
  - `entity-relationship-model/er-model/er-model.md`
    - Slides: `er-model-vi.pdf`
    - Slides: `er-model-en.pdf`
    - Source: `er-model-vi.tex`
    - Source: `er-model-en.tex`

- ER Model Labs
  - `entity-relationship-model/lab-er-model-1.md`
    - Shown on the homepage as "Lab 1: ER model basics".
    - Duration: 60m.
    - Difficulty: Beginner.

- Relational Model and Functional Dependencies
  - `relational-model-and-functional-dependencies/relational-model-and-functional-dependencies.html`
    - Central interactive hub aggregating 5 lessons, 25 stages, 50 checkpoint questions, and master certificate export.
  - `relational-model-and-functional-dependencies/relational-schema/relational-schema.md` & `.html`
  - `relational-model-and-functional-dependencies/key/key.md` & `.html`
  - `relational-model-and-functional-dependencies/er-2-relational/er-2-relational.md` & `.html`
  - `relational-model-and-functional-dependencies/functional-dependency/functional-dependency.md` & `.html`
  - `relational-model-and-functional-dependencies/functional-dependency-types/functional-dependency-types.md` & `.html`

- Normalization
  - `normalization/normalization.html`
    - Central interactive hub aggregating 5 lessons, 25 stages, 50 checkpoint questions, real-time aggregate score tracking, and master certificate export.
  - `normalization/normal-forms/normal-forms.md` & `.html`
  - `normalization/1st-normal-form/1st-normal-form.md` & `.html`
  - `normalization/2nd-normal-form/2nd-normal-form.md` & `.html`
  - `normalization/3rd-normal-form/3rd-normal-form.md` & `.html`
  - `normalization/4th-normal-form/4th-normal-form.md` & `.html`

- MySQL Server
  - `MySQL/mysql-server/mysql-server.html`
    - Central interactive hub aggregating 5 canonical lessons, 25 stages, 50 checkpoint questions, real-time aggregate score tracking, and master certificate export.
  - `MySQL/mysql-server/gioi-thieu-mysql/gioi-thieu-mysql.md`, `exploring-mysqld-architecture.md` & `.html`
  - `MySQL/mysql-server/installation-and-connection/installation-and-connection.md` (consolidated with 48 step-by-step screenshots) & `.html`
  - `MySQL/mysql-server/start-stop-MySQL/start-stop-MySQL.md`, `server-lifecycle-lab.md` & `.html`
  - `MySQL/mysql-server/configuration-and-datadir/configuration-and-datadir.md` (consolidated full option-file & `datadir` tutorial) & `.html`
  - `MySQL/mysql-server/storage-engine/storage-engine.md` & `.html`, paired with `MySQL/mysql-server/mysql-sample-database/mysql-sample-database.md` (8-table `classicmodels` schema + `SOURCE` import guide + `classicmodels.sql`)

- MySQL Database Administration
  - `MySQL/database-administration/database-administration.html`
    - Central interactive hub aggregating 5 canonical lessons, 25 stages, 50 checkpoint questions, 5 auto-grading SQL labs (80 SQL exercises total), real-time aggregate score tracking, and master certificate export.
  - `MySQL/database-administration/database/create-use-drop-database.md`, `.html` & `database-lifecycle-sql-lab.html`
  - `MySQL/database-administration/show-command/show-command.md`, `.html` & `show-command-sql-lab.html`
  - `MySQL/database-administration/backup-and-recovery/backup-and-recovery.md`, `.html` & `backup-recovery-sql-lab.html`
  - `MySQL/database-administration/user-administration/user-administration.md`, `.html` & `user-administration-sql-lab.html`
  - `MySQL/database-administration/security/encryption-decryption.md`, `.html` & `security-encryption-sql-lab.html`

- MySQL SQL Statements
  - `MySQL/data-definition/`
  - `MySQL/querying-data/`
  - `MySQL/index-optimization/`
    - `index/index-1.md`, `index/index-2.md`, `index/index-3.md`
    - Interactive labs: `index/dbms_index_1_interactive_lab.html`, `index/dbms_index_2_interactive_lab.html`, `index/dbms_index_3_interactive_lab.html`
    - Full dataset performance lab: `index/classicmodels-index-performance-lab.html` (Full classicmodels dataset with 3,864 rows, side-by-side execution time benchmarking, EXPLAIN QUERY PLAN, covering index, filesort elimination, and 10 auto-grading tuning challenges).
  - `MySQL/data-modification-transactions/`
    - `transaction.md`
      - Web: `transaction.html` (Dual-engine interactive lab with SQLite WebAssembly + JS fallback, live visual state inspector, uncommitted row tracking, savepoint stack, session timeline logging, 15 auto-grading SQL tasks, 10 ACID quizzes, CSV report & 2x High-DPI Canvas PNG certificate generator).
      - Slides: `transaction_beamer.pdf` (20-slide presentation).
      - Source: `transaction_beamer.tex`
  - `MySQL/programmability/`
## Canonical Lessons and Duplicate Reduction

Superseded single-topic folders (`create-database`, `select-database`, `drop-database`, `sql-create-table`, `load-sample-database`, the 4 separate `huong_dan_*` setup folders, loose `exploring-mysql-server-*.md` files, and the old `introduction/introduction.md` redirect stub) have been consolidated into canonical lesson folders and removed so `lectures/` has zero unlinked/orphan `.md` files:

- `relational-model-and-functional-dependencies/functional-dependency/` is the canonical lesson integrating formal functional dependencies, Armstrong's axioms, attribute closure algorithms, and candidate key discovery.
- `relational-model-and-functional-dependencies/functional-dependency-types/` is the canonical lesson integrating FD classifications, minimal cover (canonical cover) algorithms, and the bridge to normalization forms.
- `MySQL/database-administration/database/create-use-drop-database.md` is the canonical lesson for creating, selecting, and dropping databases.
- `MySQL/database-administration/show-command/show-command.md` focuses cleanly on `SHOW` statements and `INFORMATION_SCHEMA`/`performance_schema`, while `MySQL/database-administration/backup-and-recovery/backup-and-recovery.md` contains the full `SHOW PROCESSLIST`, `KILL`, and `mysqldump` backup/restore tutorial.
- `MySQL/data-definition/create-table-statement.md` and `MySQL/data-definition/table/tables.md` are the canonical lessons for `CREATE TABLE`, constraints, and table lifecycle topics.
- `MySQL/data-modification-transactions/dml/insert-update-delete.md` (Beginner `classicmodels` DML lab) and `MySQL/data-modification-transactions/modifying-data.md` (Intermediate cross-table DML, `ON DELETE CASCADE`, `REPLACE`) form a two-stage DML progression on the homepage.
- `MySQL/mysql-server/` is organized into clean canonical lesson folders with zero loose root `.md` files:
  - `gioi-thieu-mysql/` (`gioi-thieu-mysql.md` + `exploring-mysqld-architecture.md`)
  - `installation-and-connection/` (`installation-and-connection.md` integrating Windows Installer, Workbench, CLI options, and VS Code setup with 48 screenshots)
  - `start-stop-MySQL/` (`start-stop-MySQL.md` + `server-lifecycle-lab.md`)
  - `configuration-and-datadir/` (`configuration-and-datadir.md` integrating full `my.ini`/`my.cnf` precedence, system variables, and `datadir` inspection)
  - `storage-engine/` (`storage-engine.md`) paired with `mysql-sample-database/` (`mysql-sample-database.md`, `classicmodels.sql`, ERD, and VI/EN PDFs)
## Deployment Flow

Current working branch and push target:

- Local branch: `deploy-dbms-pages`
- Tracking branch: `course/main`
- GitHub Pages repo remote: `course` -> `https://github.com/vudmvn/dbms-course.git`
- Source/development remote: `origin` -> `https://github.com/vudmvn/dbms.git`
- Because the local branch name differs from `main`, push with:

```powershell
git push course HEAD:main
```

Recommended commit/push process:

1. Check scope first:

```powershell
git status -sb
git diff -- <paths>
```

2. Stage only intended files. Do not stage `TEMP_MARKDOWN_INPUT.md` unless
   explicitly requested. For ER model lessons, keep `.webp` files for Markdown
   pages and matching `.png` files for LaTeX/PDF builds when both are referenced.

```powershell
git add -- <intended-files>
```

3. Commit with a short message:

```powershell
git commit -m "Short change summary"
```

4. Push to the Pages repository:

```powershell
git push course HEAD:main
```

5. Confirm the workflow:

```powershell
gh run list --repo vudmvn/dbms-course --limit 5
```

6. Check the public page and any images directly with `Invoke-WebRequest`.

General content flow:

1. Add or edit Markdown content under `lectures/` (e.g. `lectures/introduction/`, `lectures/entity-relationship-model/`, `lectures/relational-model-and-functional-dependencies/`, `lectures/normalization/`, or `lectures/MySQL/`).
2. Add any lesson images inside that lesson folder, usually under `images/`.
3. Update `index.md` if the lesson should appear on the homepage.
4. Commit and push to `course/main`.
5. GitHub Actions workflow `Deploy GitHub Pages` builds with Jekyll and deploys.

Workflow trigger paths:

- `lectures/**`
- `syllabus/**`
- `index.md`
- `favicon.ico`
- `_config.yml`
- `DEPLOYMENT_RULES.md`
- `.github/workflows/pages.yml`

## Update Notes

- 2026-12-19: Consolidated official course syllabi into dedicated `syllabus/` folder (`Syllabus_Database_VNUIS.pdf` + `syllabus-vnuis.md` for VNU-IS `INS2080`, and `27-DatabaseManagementSystem_221103.docx` + `syllabus-neu.md` for NEU `EP03.CNTT1152`), added `syllabus` to `_config.yml` and GitHub Pages workflow paths. Restructured bilingual `index.md` with an interactive VNUIS/NEU syllabus switcher, a 12-topic quick roadmap interleaving database theory with progressive MySQL practice (including Topic 12 roadmap for Distributed DBMS, BI & Data Warehouses, and Big Data & NoSQL), fixed English translation gaps, and linked missing PDF slide decks (`MySQL_Window_Functions_Beamer.pdf`, `select_statement_2_beamer.pdf`, `mysql-sample-database.pdf`).

- 2026-11-24: Created dedicated interactive Index Performance & Benchmark Lab (`lectures/MySQL/index-optimization/index/classicmodels-index-performance-lab.html`) powered by SQLite WebAssembly with the complete full dataset of Classicmodels (all 8 tables, 3,864 records). Features side-by-side before/after index performance measurement (microseconds/ms over 500 iterations), visual EXPLAIN QUERY PLAN diff, speedup multiplier, scan reduction calculation, covering index tests, filesort elimination inspection, live data/index catalog browser, and 10 auto-grading challenges. Updated index interactive labs and `index.md`.

- 2026-11-24: Created comprehensive interactive HTML learning & practice lab for MySQL Transactions (`lectures/MySQL/data-modification-transactions/transaction.html`) featuring Dual-Engine simulation (SQLite WebAssembly + zero-dependency JS transaction engine fallback), live transaction state visualizer with uncommitted row tracking, savepoints stack, session timeline log, 15 auto-grading SQL practice tasks, 10 checkpoint quizzes, CSV export, and 2x High-DPI Canvas completion certificate. Built professional 20-slide Beamer presentation (`transaction_beamer.pdf` and source `transaction_beamer.tex`) covering ACID, autocommit, savepoints, implicit commits, isolation levels, and locking. Updated `index.md` bilingual links.

- 2026-11-04: Upgraded all 5 MySQL Database Administration interactive SQL labs to Dual-Engine architecture with SQLite WebAssembly (`sql.js@1.10.3`), custom registered crypto/system functions, attached `information_schema` and `mysql` schemas, real-time live catalogs, resilient offline pure-JS fallback, and normalized comment stripping (`--`, `/* */`, `#`) to resolve statement truncation bugs.
- 2026-11-03: Created 5 comprehensive interactive auto-grading SQL practice labs (80 exercises total) for MySQL Database Administration with pure in-browser simulation engines, real-time live catalogs, dual-panel playground/practice editors, hint reveals, auto-checking, CSV score export, and high-DPI Canvas 2x PNG report generators. Updated Master Hub and index.md.
- 2026-11-03: Reorganized Database Management & MySQL Administration chapter into 5 stage-locked interactive HTML lessons with checkpoint quizzes, instant feedback, Canvas 2x PNG report generation, and a central interactive Master Hub (`database-administration.html`) with cross-lesson synchronization and master certificate export. Created dedicated backup and recovery guide (`backup-and-recovery.md`), standardized folder structure for `show-command` and `user-administration`, and updated `index.md` bilingually.
- 2026-10-29: Reorganized MySQL Server chapter into 5 stage-locked interactive HTML lessons with checkpoint quizzes, instant feedback, Canvas 2x PNG report generation, and a central interactive Master Hub (`mysql-server.html`) with cross-lesson synchronization and master certificate export. Cleaned up empty files and consolidated navigation bilingually.
- 2026-10-29: Reorganized Normalization chapter into 5 stage-locked interactive HTML lessons with checkpoint quizzes, instant feedback, Canvas 2x PNG report generation, and a central interactive Master Hub (`normalization.html`) with cross-lesson synchronization and master certificate export. Updated `index.md` bilingually.
- 2026-10-28: Reorganized Relational Model and Functional Dependencies chapter into 5 stage-locked interactive HTML lessons with checkpoint quizzes, PNG certificate export, and a central interactive learning hub (`relational-model-and-functional-dependencies.html`), updated `index.md` bilingually.
- 2026-06-04: Refreshed `entity-relationship-model/er-model/` attribute and relationship
  image references against the GeeksforGeeks source, then regenerated the
  Vietnamese and English ER model PDFs.
- 2026-06-04: Expanded `MySQL/mysql-server/storage-engine/` into a full lecture, kept its
  `images/` placeholder, and linked it from the bilingual homepage.
- 2026-06-04: Added `entity-relationship-model/lab-er-model-1.md` and a bilingual Labs
  section in `index.md`.
- 2026-06-04: Refreshed the repository summary against current `index.md`,
  `_config.yml`, workflow paths, branch, and remotes.
- 2026-06-01: Added bilingual PDF slides and Beamer source files for
  `introduction/data-independence/`, and linked the slides from `index.md`.
- 2026-06-01: Expanded `entity-relationship-model/er-model/` with ER diagram illustrations
  for entities, attributes, relationships, cardinality, participation, and ER
  diagram construction steps.
- 2026-06-01: Added Vietnamese and English ER model Beamer slides/PDFs, linked
  them from `index.md`, and refreshed ER cardinality/participation images to
  match the GeeksforGeeks source page.
- 2026-06-01: Added `MySQL/mysql-server/mysql-sample-database/` with the classicmodels
  sample database lesson and local ER diagram image.
- 2026-05-31: Added `entity-relationship-model/`, `relational-model-and-functional-dependencies/`, and `normalization/` lessons and renamed the folder from
  `Data Modeling` to avoid space-encoded URLs.
- 2026-05-31: Added `entity-relationship-model/**`, `relational-model-and-functional-dependencies/**`, `normalization/**` to the Pages workflow trigger paths so
  edits in that folder rebuild GitHub Pages.
- 2026-05-31: Documented the practical commit/push flow for the
  `deploy-dbms-pages` branch and `course/main` remote.
- 2026-05-28: Added this repository summary file.
- 2026-05-28: Updated `index.md` with a Vietnamese/English language switcher.
- 2026-05-27: Deployment rules note says the latest deploy activation was on this date.
- Current git status during review was clean before editing this file.

## Maintenance Notes

- Keep lesson links in `index.md` relative to the repository root.
- Because `_config.yml` uses `baseurl: /dbms-course`, avoid hard-coding root-relative
  links like `/assets/...` unless they are passed through Jekyll URL filters.
- For lesson pages using `permalink`, prefer a permalink that matches the lesson
  folder, for example `permalink: /entity-relationship-model/er-model/`. This lets local
  image links such as `images/example.png` work both locally and on GitHub Pages.
- If a page is served at a nested pretty URL such as
  `/folder/lesson/lesson/`, relative image links like `images/x.png` will point
  to the wrong folder on the website. Either add an appropriate `permalink` or
  adjust image paths deliberately.
- Markdown files do not need YAML front matter because `jekyll-optional-front-matter`
  is enabled.
- If adding a new top-level publishable content folder, update
  `.github/workflows/pages.yml` trigger paths. Add it to `_config.yml` under
  `include` only when Jekyll needs explicit inclusion for that path.
- Avoid relying on `TEMP_MARKDOWN_INPUT.md` for published content; it is excluded.
- PowerShell currently prints a local profile warning about missing
  `D:\Anaconda\Scripts\conda.exe`; command results are still usable despite that
  warning.
