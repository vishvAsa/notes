+++
title = "Problems & Fixes"
+++

<details><summary>File layout (for LLM use)</summary>

- **Purpose:** Persistent log of OS, desktop/GUI, driver, input, and hardware issues on the local workstation and their verified fixes.
- **Top links:** Keep the link to current hardware/architecture details (`/notes/computing/computer_architecture/use_history/`, local path `~/gitland/vishvAsa/notes/content/computing/computer_architecture/use_history/`) directly below this block.
- **Order:** **Newest first** under `## Log`, one `### YYYY-MM-DD — <Short problem title>` subsection per incident.
- **Entry template:**
  - `**Subsystem:**` short tags for fast grep (e.g., `cinnamon`, `nvidia`, `x11`, `fontconfig`, `audio`, `network`, `kernel`).
  - `**Environment:**` OS, DE/WM, driver/package versions, uptime if relevant.
  - `**Symptoms:**` observable behavior and what was *not* affected.
  - `**Ruled out:**` (optional) suspects checked and cleared so future runs skip false leads.
  - `**Root cause:**` confirmed technical cause.
  - `**Fix:**` exact commands/steps applied to resolve it.
  - `**Verification:**` how the fix was confirmed.
  - `**Prevention / Watch-out:**` (optional) preventive check or config note.
- **Workflow for LLMs:** Before debugging an OS/GUI/driver/hardware issue, grep this file by subsystem/symptom and read the matching recent entries + `use_history/current_specs.txt`. After verifying a fix, prepend a new `### YYYY-MM-DD — ...` entry at the top of `## Log`.

</details>

Current computer architecture & specs: [Use History](/notes/computing/computer_architecture/use_history/) ([current_specs.txt](/notes/computing/computer_architecture/use_history/current_specs.txt)).

## Log

### 2026-12-29 — Cinnamon start menu & panel context-menu text missing (stray `K`/`X` glyphs)

- **Subsystem:** `cinnamon`, `nvidia`, `x11`, `cogl`, `fonts`
- **Environment:** Debian 12 (bookworm), Cinnamon 5.6.8 (`X-Cinnamon` on X11, `DISPLAY=:1`), NVIDIA GeForce GTX 1050 (driver `580.178.04`), Cinnamon uptime ~19 days.
- **Symptoms:**
  - Start menu (`menu@cinnamon.org`) opened with icons and scrollbar visible, but almost all category and application labels were blank except isolated `K` and `X` characters (e.g., `K` from `KDE-Services`, `X` from `MX Tools`).
  - Panel right-click context menu labels (`Configure...`, `Remove...`, `Move`, `Panel edit mode`) were also blank while icons and the `OFF` toggle text rendered.
  - Desktop icon labels, panel clock (`Tue`), keyboard indicator (`EN`), GTK/Chrome/VS Code apps, and `fc-match Sans` (`Noto Sans Regular`) were all unaffected.
- **Ruled out:**
  - `~/.config/fontconfig/conf.d/65-noto-devanagari.conf` (added 2026-12-28) — `Noto Sans Devanagari` lacks Latin A–Z/a–z glyphs, which initially looked suspicious, but `fc-match Sans` / `fc-match "Sans:lang=en"` still resolved to `Noto Sans Regular`, and restoring `65-noto-devanagari.conf` unaltered kept all menu labels working.
  - `org.cinnamon app-menu-label` is intentionally `''` by schema default (explaining why the panel Menu button shows only an icon, unrelated to missing popup labels).
- **Root cause:** Corrupted Cogl/Pango OpenGL glyph texture atlas in the long-running Cinnamon compositor (`cinnamon --replace`) on proprietary NVIDIA X11 (VRAM eviction / suspend-resume).
- **Fix:** Reloaded Cinnamon in-place via `Alt+F2` → `r` → `Enter` to rebuild the OpenGL glyph atlas without closing open windows.
- **Verification:** Re-opened the Cinnamon start menu (both before and after restoring `65-noto-devanagari.conf`) and visually confirmed all category and application labels rendered crisply.
- **Prevention / Watch-out:** If this recurs after suspend/resume, verify whether `NVreg_PreserveVideoMemoryAllocations=1` is enabled in `/etc/modprobe.d/` alongside `nvidia-suspend`/`nvidia-resume` systemd services.
