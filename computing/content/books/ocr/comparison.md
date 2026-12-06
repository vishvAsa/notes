+++
title = "Vision OCR model comparison"
+++

Benchmarks for **Sanskrit, Vedic-accented, mixed English+Indic, Tamil and Kannada** scans, measured head-to-head on the same **9 hard pages** (test data below). Use this page to *choose* a model; for *how to run* each one (Kaggle kernels, `datalab_ocr`, Drive OCR, Gemini paragraph repair) see the `text-extraction-ocr` skill: [SKILL.md](https://github.com/sanskrit-coders/doc_curation/blob/master/doc_curation/llm/configurer/data/opencode/skills/text-extraction-ocr/SKILL.md).

- **CER** = character error rate after Unicode/whitespace normalisation (lower is better).
- **IAST** / **Svara** = % of Roman-IAST diacritics / Vedic accent marks preserved — the two things general OCR silently drops most often.
- Script columns: **Pure Deva** (pure Devanāgarī + Hindi), **Mixed** (English + IAST + inline Devanāgarī), **Inline Deva** (Devanāgarī inside English prose), **Tamil**, **Kannada**.
- **`s/pg`** = wall-clock seconds per page (`T4` GPU for open weights, API latency for paid).
- Numbers are our own measurements unless marked *vendor*; `-` means the model has not been run in this harness yet.
- Rows are ordered by usefulness (open weights) and by `All9` CER (paid, where the grid's row numbers are the ranks).

## Open-weights & self-hosted

Includes the Google Drive OCR baseline for reference. All open models were run on Kaggle `2×T4`; only the 7 Mahābhāṣya pages are in the public dataset, so `tadevaOCR` is measured on a 3-page subset plus its Maṇipravāḷa corpus.

<div class="spreadsheet" src="../open-weight-models.toml" fullHeightWithRowsPerScreen=8> </div>

- **`datalab-to/surya-ocr-2`** (`0.65B`) is the best measured general multi-script model: `3.44%` overall, `2.61%` on pure Devanāgarī (2× better than Drive OCR), zero repeat loops.
- **`buddhist-nlp/mitra-sanskrit-ocr`** is a full fine-tune of `surya-ocr-2` with identical prompt/output, so it is a **drop-in replacement** (`stage --model buddhist-nlp/mitra-sanskrit-ocr`). On our 7 Mahābhāṣya pages (HF transformers; rerun queued with surya-matched `max_new_tokens=3072`) it matched surya on pure Devanāgarī (`2.81%`) and Tamil (`8.57%`) but **degenerated on 4/7 mixed/long pages** (p088 hit a 4096-token HTML-entity loop; p082/p086/p087 emitted control chars, giving `27.92%` overall) — treat as promising but **not yet validated** here; re-run with surya's exact decode/settings before relying on it.
- **`datalab-to/chandra-ocr-2`** (`5.3B`) is the only model that keeps Roman IAST (`85%` recall) *and* Devanāgarī *and* layout — but it is 5.3B and needs `chandra-ocr`/`vllm` or bbox dedup to avoid wrap-around duplication.
- **`tadeva-maNipravALa-ocr`** (CPU, `~5 s/page`) is the exception for bulk work: intra-word Devanāgarī↔Tamil splitting for Maṇipravāḷa, and the only pipeline that beats every model on Tamil (`7.62%` on `sub_p087`).
- **`Qwen3-VL`** is for English + IAST diacritics (`82–92%` recall) and footnote/layout QA — never quantize below `Q4_K_M` on Indic scans.
- **No open-weights model preserves Vedic svaras** (`0%` everywhere). For printed udātta/svarita bars use `doc_curation.pdf.ocr.vedic_accent_cv`.
- **Google Drive OCR** at `2.9 s/page` and zero GPU quota remains the default first pass; escalate to a VLM when it drops inline Devanāgarī, strips IAST diacritics, or fails on degraded scans.
- **`PaddleOCR-VL-1.5`** should not be used on Sanskrit/Indic — it enters `ॐ`-loop hallucinations (`41 min/page`, `52.84%` CER).

## Paid / token-limited vision models

Gemini 4 (Neon / Hydrogen / Carbon), Claude Opus & Sonnet 5.5, and Muse, evaluated on all 9 pages (some only on a subset — see *Pages scored*). Use these for **targeted hard pages, Vedic-accented scans, or paragraph-level repair** (`doc_curation.pdf.ocr.gemini_repair` sends only garbled paragraphs) rather than burning quota on bulk 500-page books.

<div class="spreadsheet" src="../paid-vision-models.toml" fullHeightWithRowsPerScreen=9> </div>

- **Default: `gemini-4-hydrogen-medium`** — best quality/speed/cost trade-off (`1.24%` All9, `0.20%` inline Devanāgarī, `100%` IAST & svara, `25 s/pg`) at half Neon's list price.
- **Fastest ~1% tier: `gemini-4-neon-low`** (`13 s/pg`) — but weaker on Kannada (`2.16%`); use `hydrogen-low` (`8.7 s/pg`) instead if Tamil/Kannada matter more than pure Devanāgarī.
- **Highest accuracy: `gemini-4-neon-high`** (`0.78%` All9) at `147 s/pg` — reserve for the hardest critical pages.
- **Claude: `claude-opus-5-5-low`** (`1.55%` All9, `0%` Tamil error, `100%` svara) is the best Claude tier and beats `#medium`/`#high`. **Never use Sonnet on Vedic-accented scans** (`0%` svara at `#medium`/`#high`, `52%` at `#low`).
- **Muse** matches Gemini on clean non-Vedic pages but drops all svaras and hits `429` after ~5 dense pages in a 5-hour window.
- **Skip `Gemini 4 Carbon`** — slower than Hydrogen at every effort level without an accuracy upside.

## Test data — the 9 benchmark pages

7 *Mahābhāṣya* pages (2 Charudeva Shastri pure Devanāgarī Sanskrit + Hindi + footnotes + svaras; 5 Subrahmanya Sastri mixed English + IAST + inline Devanāgarī + svaras + Tamil + footnotes) plus 2 *Sāracandrikā* Kannada pages (prose + Sanskrit quotes; Kannada-script Sanskrit ślokas).

`sub_pNNN` / `charu_pNNN` = **1-based** PDF page of the source; `kn_smk` filenames keep the **0-based** render index.

| Page files | Source | PDF page (printed) | Render |
|---|---|---|---|
| `charu_p011_pas.png`<br>`charu_p012_svara.png` | archive.org [`in.ernet.dli.2015.406302`](https://archive.org/details/in.ernet.dli.2015.406302) → `2015.406302.Vyakaran-Mahabhashya.pdf` (Charudeva Shastri; local zip `~/Downloads/vyakaran-mahabhashya-charudev-shastri.zip`) | 11, 12 (6, 7) | `dpi=220` |
| `sub_p082_mixed.png`, `sub_p086_trilingual.png`, `sub_p087_tamil.png`, `sub_p088_vedic.png`, `sub_p256_vrddhi.png` | archive.org [`LecturesOnPatanjalisVyakaranaMahabhashya1`](https://archive.org/details/LecturesOnPatanjalisVyakaranaMahabhashya1) → `LecturesMahabhasya.pdf` (Subrahmanya Sastri Vol. I) | 82, 86, 87, 88, 256 (9, 13, 14, 15, 183) | `dpi=220` |
| `kn_smk_p030.png`<br>`kn_smk_p050.png` | `/media/vvasuki/vData/text/granthasangrahaH/AgamaH/vaiShNavaH/shrIvaiShNavaH/venkaTanAthaH/rts/smk/rts-kn_smk_1.pdf` (Sāracandrikā Kannada edition, local) | **0-based** 30, 50 → 31, 51 (intro folio `xi`; RTS main-text start) | `dpi=200`, RGB |

- Kaggle dataset **`vishvasvasuki/mahabhashya-ocr-eval`** — 7 pages, CC0. The 2 Kannada pages are **not** in it (they were scored locally), so re-render them from the table above.
- Kaggle kernels: **`vishvasvasuki/mahabhashya-ocr-eval-hf`** (HF `transformers`: surya, chandra, sansar, paddle) and **`vishvasvasuki/mahabhashya-ocr-eval-qwen3vl`** (`llama-server` GGUF).
- Scripts + verified `GROUND_TRUTH` for all 9 pages: [`doc_curation_projects/vyaakaraNa/ocr_eval_kaggle/`](https://github.com/sanskrit-coders/doc_curation/tree/master/doc_curation_projects/vyaakaraNa/ocr_eval_kaggle) (`score_eval.py`, `hf_eval/eval_hf_models.py`, `qwen3vl_eval/eval_qwen3vl.py`, `eval_paid_models.py`).

### Re-rendering

```python
import pymupdf

doc = pymupdf.open("LecturesMahabhasya.pdf")
for pno in (82, 86, 87, 88, 256):
    doc[pno - 1].get_pixmap(dpi=220).save(f"sub_p{pno:03d}.png")

kn = pymupdf.open("rts-kn_smk_1.pdf")  # 0-based indices here
for idx in (30, 50):
    kn[idx].get_pixmap(dpi=200, colorspace=pymupdf.csRGB).save(f"kn_smk_p{idx:03d}.png")
```

### Scoring

```bash
~/gitland/python_venv/bin/python doc_curation_projects/vyaakaraNa/ocr_eval_kaggle/score_eval.py out1.jsonl out2.jsonl …
```

Each JSONL row is `{model, file, status, elapsed_s, text}`; `elapsed_s` feeds the *s/pg* column. CER is computed against the normalised ground truth for each of the 9 files, then aggregated per script class (pure Deva / mixed / inline / Tamil / Kannada) and over all scored pages (`All9` = all 9, `All7` = the 7 Mahābhāṣya pages only).

## Caveats

- **Vedic svaras are the single biggest differentiator.** Every open-weights VLM scores `0%`; Gemini 4 and Claude Opus score `~100%`; Sonnet 5.5 drops them at `#medium`/`#high`. Always run `vedic_accent_cv` when accents must be exact.
- **Small differences are not significant.** CER deltas below `~0.2%` on 9 pages are within page-to-page noise; prefer the faster/cheaper tier when the difference is that small.
- **`Pages scored` matters.** A `1/7` score (Gemini 3 Flash Preview, Muse ember) is one easy page, not a benchmark.
- **Re-score before trusting a row** after changing prompts, resize, `max_new_tokens` or quantisation — several failures here (`PaddleOCR` loops, Muse stdout duplication) are settings-sensitive.
