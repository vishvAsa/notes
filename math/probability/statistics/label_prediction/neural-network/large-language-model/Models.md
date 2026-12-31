+++
title = "Models"
+++
Model power increases with number of parameters. 

## Glossary
- **Dense model**: Every parameter in the network is activated for every token processed (e.g., a 27B dense model computes all 27B weights per token).
- **MoE (Mixture of Experts)**: Instead of one monolithic feed-forward network per layer, the layer is divided into many specialized sub-networks ("experts", e.g., 64 to 512), and a lightweight **router** activates only a few experts (e.g., top-8) for each token.
  - **Total parameters**: All weights across all experts stored in VRAM/memory. Determines total knowledge capacity and memory footprint. A large total can store more diverse expertise, but you only benefit from parts that get activated effectively.
  - **Active parameters**: The subset of weights actually computed per token forward pass. They’re often a better proxy for “how strong is each step of thinking/generation?”
- **Engram conditional memory**: Separate lookup-style memory parameters (used in DeepSeek 4.1) that store factual associations without adding to the core transformer compute per token.
- **Prefill vs. Decode**: **Prefill** ingests and processes the input prompt in parallel; **Decode** generates output (thinking + response) autoregressively one token at a time.


## Review
Ranked roughly in decreasing order of intelligence

### 1T+
- **Claude Fable 5.2** (Anthropic, Nov 2026; parameters undisclosed; flagship reasoning model, $8/$40; 1M context / 128K output). Reported benchmarks: Vals Index 70.06%–71.31% (#1), AA Intelligence Index v5.0 64.8 (#1), Epoch Capabilities Index 173.4 (#1), Terminal-Bench 4.0 65.15% (#1 tied, Vals) / 67.6% (Anthropic), SWE-Bench Pro 93%, FrontierCode 2.0 49.1%, DeepSWE v1.1 74.3%.
- **Claude Sonnet 5.5** (Anthropic, Sep 2026; parameters undisclosed; $2/$10; 1M context / 128K output). Reported benchmarks: Vals Index 69.45%–70.85% (#2), AA Intelligence Index v5.0 56, Terminal-Bench 4.0 64.14% (Vals) / 70.6% (Anthropic), Code Migration v1.1 86.88% (#1), Vibe Code Bench v1.1 92.39% (very high token usage at max effort).
- **Claude Opus 4.6 Thinking / Opus 5.5 / Fable 5.1** (est. ≥1.5T–2T+ total MoE, undisclosed active; Opus 5.5: Vals Index 70.14%, Terminal-Bench 4.0 65.15% Vals, AA Intelligence Index v5.0 58–59).
- **Gemini 4 Argon** (est. ≥1.2T+ total MoE, undisclosed active) - much better than DeepSeek 4.1 Flash on sanskrit OCR. Good with hyphenation.
- **Gemini 4 Carbon** (est. ~1.0–1.2T+ total MoE, undisclosed active; speculative, unconfirmed).
- **Gemini 4 Neon** (Google, Nov 2026; parameters undisclosed; optimized Gemini 4 reasoning model; 1M context). Reported benchmarks: Vals Index 70.87% (#2/42), SWE-sweep 12.8% (mini-SWE) / 39.0% (Antigravity), Terminal-Bench 4.1 60.5%, FrontierCode 2.0 46.2%.
- **Gemini 4 Hydrogen** (Google, Nov 2026; parameters undisclosed; adapted from Gemini 4 Carbon for fast everyday coding/agentic work; 1M context). Reported benchmarks: Vals Index 68.49% (#6/37), Tax Agent Bench 52.30% (#1/85), Vals Finance Index 66.14% (#2/40), Terminal-Bench 4.0 54.04%.
- **GPT-6.2 Astra** (OpenAI, Nov 2026; `gpt-6.2-astra`; parameters undisclosed; GPT-6.2 flagship; 1M context / 128K output). Reported benchmarks: Vals Index 67.66% (#7/40), Vals Science Index 68.44% (#1/27), Terminal-Bench-Science 71.43% (#1/47, Vals) / 77.1% (OpenAI), Terminal-Bench 4.0 63.13%, AA Intelligence Index v5.0 62, Epoch Capabilities Index 173 (#1 tied).
- **GPT-6.2 Sol** (OpenAI, Nov 2026; `gpt-6.2-sol`; parameters undisclosed; GPT-6.2 everyday coding/agentic tier, $2/$10; 1.05M context / 128K output). Reported benchmarks: Vals Index 66.06% (#9/40), Vals Science Index 57.76%, Terminal-Bench-Science 58.57% (#3/47, Vals) / 68.0% (OpenAI), Terminal-Bench 4.0 60.61%, FrontierCode 2.0 43.8%, Agents' Last Exam v1.1 73.0%, AA Intelligence Index v5.0 57.3.
- **GPT-6 Astra** (OpenAI, Sep 2026; `gpt-6-astra`; parameters undisclosed; initial GPT-6 flagship; 1.05M context / 128K output). Reported benchmarks: Vals Index 65.02%, Vals Science Index 65.09%, Terminal-Bench-Science 62.86% (Vals) / 68.1% (OpenAI), Terminal-Bench 4.0 59.60% (Vals), AA Intelligence Index v5.0 57.
- **GPT-6.1 Sol** (OpenAI, Sep 2026; `gpt-6.1-sol`; parameters undisclosed; DevDay upgrade to GPT-6 Sol, $2/$10; 1.05M context / 128K output). Reported benchmarks: Vals Index 63.94%, Terminal-Bench 4.0 55.05% (Vals) / 58.18% (Codex), Terminal-Bench-Science 57.0%, FrontierCode 2.0 39.0%, Agents' Last Exam v1.1 72.5%, AA Intelligence Index v5.0 55.
- **GPT-6 Sol** (OpenAI, Sep 2026; `gpt-6-sol`; parameters undisclosed; GPT-6 coding/agentic tier below GPT-6 Astra, roughly level with GPT-5.6 Sol at half the price; 1.05M context / 128K output). Reported benchmarks: Vals Index 62.6%, AA Intelligence Index v4.3 48, Terminal-Bench 2.1 83.15% (Vals), DeepSWE v1.1 68.8%, Agents' Last Exam 56.4%, GPQA Diamond 92.9%.
- **GPT-5.6 Sol** (OpenAI, Jul 2026; `gpt-5.6-sol`; est. ~3.1T total MoE per Anpaure, undisclosed active; GPT-5.6 flagship; 1.05M context / 128K output). Reported benchmarks: Vals Index 63.71%, AA Intelligence Index v4.3 47.0, Terminal-Bench 2.1 88.8% (91.9% `ultra`) / 85.77% (Vals), DeepSWE v1.1 72.7%, SWE-bench Verified 96.20% (Vals), SWE-Bench Pro 64.6%, GPQA Diamond 94.6%.
- **Kimi K3.1 Pro** (Moonshot AI, Oct 2026; open-weight 3T-class MoE; 1M context). Reported benchmarks: Vals Index 60.88%–62.52%, Terminal-Bench 4.0 63.64% (#4, Vals).
- **GPT-5.5 Pro** (OpenAI, Apr 2026; `gpt-5.5-pro`; est. ~2.3T total MoE per Anpaure, undisclosed active; parallel test-time compute variant of GPT-5.5 for hardest reasoning/research; ~1.1M context / 128K output). Reported benchmarks: BrowseComp 90.1%, GPQA Diamond 91.2%.
- **GPT-5.6 Terra** (OpenAI, Jul 2026; `gpt-5.6-terra`; est. ~2.1T total MoE per Anpaure, undisclosed active; balanced GPT-5.6 mid-tier at half Sol's price; 1.05M context / 128K output). Reported benchmarks: Vals Index 53.1%–56.54%, AA Intelligence Index v4.1 55.0, Terminal-Bench 2.1 87.4% (OpenAI) / 77.53% (Vals), DeepSWE v1.1 69.6%, SWE-Bench Pro 63.4%, SWE-bench Verified 95.4% (Vals).
- **GPT-5.5 Thinking** (OpenAI, Apr 2026; ChatGPT reasoning surface of `gpt-5.5`; est. ~2.3T total MoE per Anpaure, undisclosed active; 1.05M context in API / 400K in Codex, 128K output). Reported benchmarks: AA Intelligence Index v4.3 38.4, Terminal-Bench 2.1 85.6% (OpenAI) / 79.4% (AA), DeepSWE v1.1 67.0%, SWE-Bench Pro 59.4%, ARC-AGI-2 85%.
- **Grok 4.7** (SpaceXAI/xAI, Sep 2026; parameters undisclosed, larger base than Grok 4.6; $2/$6; 500K context). Reported benchmarks: Vals Index 56.53%–60.22%, AA Intelligence Index 46, Terminal-Bench 4.0 28.79% (Vals) / 37.6% (xAI), DeepSWE v1.1 71.0%–73%, CursorBench 4.0 46.3%, AA-Briefcase 1657 Elo.
- **Grok 4.6** (SpaceXAI/xAI, Aug 2026; parameters undisclosed; $2/$6; 500K context). Reported benchmarks: Vals Index 55.03%–59.17%, AA Intelligence Index 44, Terminal-Bench 4.0 17.17% (Vals) / 20.3% (xAI), DeepSWE v1.1 65.2%–65.9%, GPQA Diamond 94.7%.
- **Kimi K3** (Moonshot AI, Jul 2026; open-weight 2.8T total / 104B active MoE, KDA + Gated MLA; native vision; 1M context). Reported benchmarks: Vals Index 50.95% (v2.2) / 57.81% (Jul 2026), AA Intelligence Index v4.1 57.1, Terminal-Bench 2.1 88.3% (Kimi Code) / 80.90% (Vals), Terminal-Bench 4.0 17.17% (Vals), DeepSWE v1.1 67.5%, FrontierSWE 81.2%, GPQA Diamond 93.5%.
- **GPT-5.6 Luna** (OpenAI, Jul 2026; `gpt-5.6-luna`; est. ~1.5T total MoE per Anpaure, undisclosed active; fast/low-cost GPT-5.6 tier; 1.05M context / 128K output). Reported benchmarks: AA Intelligence Index v4.1 51.2, Terminal-Bench 2.1 84.7% (OpenAI), DeepSWE v1.1 67.2%, SWE-Bench Pro 62.7%.
- **Gemini 2.5** (Pro est. ~1.0–1.2T+ total MoE) was good with sanskrit hyphenation. Gemini 2.5 scored 72.4 on Sanskrit and 80.3 on Sanskrit-English code-mixed text.
- **Mistral Large 3.5** (est. ~1.0–1.2T+ total MoE, undisclosed active).
- **longcat 2.5 preview** (1.6T total / 48B active MoE) - were quite bad at sanskrit.

### 500B+
- **Muse Spark 1.3** (est. ~816B total / ~42B active MoE, based on Muse Spark Open baseline) was good with general sanskrit; but markedly inferior to Gemini 4 models with intricate vedic text (didn't think of sandhi, touched lines it want' supposed to etc.). Also couldn't figure out how to use the IDE's diff interface unlike Gemini 4.
- **Muse Ember 1.1 Free** (`opencode/muse-ember-1.1-free`, `opencode-go/muse-ember-1.1-free`, `openrouter/meta/muse-ember-1.1:free`; paid `meta/muse-ember-1.1`, $0.07/$0.35, cache read $0.002) (Meta, Dec 2026; parameters undisclosed by Meta — Aggregate est. ~750B total / ~44B active; smallest/most cost-efficient Muse model, efficient execution model for high-volume repeated/sub-agent work; multimodal text/image/video/audio/PDF in, text out; 1M context / 524K output; reasoning minimal–max, default max). Reported benchmarks: AA Intelligence Index v5.0.2 41 (max), Terminal-Bench 4.1 54.0%, AutomationBench-AA 71.6%, FrontierCode-AA 2.0 29.7%. Anecdotally better than Muse Spark 1.3. Made Sanskrit PR review mistakes (2026-12-13: flagged intended scripture-citation renumbering on vishvAsa/rAmAnujIyam#513 as an error; withdrawn and struck through after maintainer correction; maintainer then manually edited/removed 3 of the agent's inline comments on that PR).
- **Crouton Alpha** (est. ~800B+ total / ~40B+ active MoE) much better than Beam. (supposed to be next muse)
- **DeepSeek 4.1 Flash** (`opencode/deepseek-v4.1-flash-free`; 763B total: 552B core + 196B Engram memory; 8B prefill / 16B decode active) was good with sanskrit commentary interleaving. Reported benchmarks (various harnesses): DeepSWE v1.1 up to 72.6%, Terminal-Bench 2.1 up to 90.6%.
- **Iceman Contributor Free** (stealth OpenCode & OpenCode Go model; lab undisclosed. Parameters undisclosed, no credible public estimate; unconfirmed rumor links it to Microsoft MAI / MAI-Thinking-1 (~1T total / ~35B active, per Microsoft/MAI reporting) but token-counting evidence is inconclusive per stealthmodels.com, so treat as speculation). 262K context / 131,072 output; text-only; reasoning + tool calling. Contributor variant: `opencode-go/iceman-contributor-free`; base free variant: `opencode/iceman-free` (released 2026-11-06). Seems smarter than Nemotron 3 Ultra
- **NVIDIA Nemotron 3 Ultra** (`nvidia/nemotron-3-ultra-550b-a55b:free`): 55B active / 550B total hybrid Transformer–Mamba MoE; frontier reasoning/orchestration; 1M context. Reported benchmarks: GPQA Diamond 87.0%, AIME 2025 94.3%, LiveCodeBench 89.0%, SWE-bench Verified 71.9%, Terminal-Bench 2.1 56.4%. Trial use only — no personal/confidential data. Free in Kilo.
- **GLM 5.3** (744B–753B total / 40B active MoE; Flash: 320B total / 18B active MoE) - good with structured tasks and coding. Reported benchmarks (Z.ai): Terminal-Bench 2.1 88.2%, DeepSWE v1.1 66.9%, FrontierSWE 78.1%, SWE-Marathon v1.1 42.5%, HLE (w/ tools) 62.5%.
- **Step 5 Preview Free** (604B total / 27B active MoE).
- **Claude Sonnet 4.6** (est. ~400B–600B total MoE, undisclosed active).
- **Thinking Machines Inkling 2 Small** (`thinkingmachines/inkling-2-small:free`): 17B active / 594B total multimodal MoE reasoning; ~1M context.
- **Particle AI Particle-1 Free** (`openrouter/particle-ai/particle-1:free`): rank-64 LoRA post-train of DeepSeek V4.1 Flash (~1.25% params trained), inheriting base backbone 552B core + 196B Engram memory / 8B prefill, 16B decode active; 1M context. Reported: ~28–52% fewer output tokens than base at roughly accuracy parity on coding benchmarks.
- **InclusionAI Ling 3.2 Flash Free** (`openrouter/inclusionai/ling-3.2-flash:free`): Ling 3.2 Flash; 560B total / 25B active MoE; 1M context (native multimodal).
- **ling 3.1 flash free** (560B total / 25B active MoE) - were quite bad at sanskrit.
- **Beam Free 202611** (Reflection Beam 1.0: 501B total / 23.4B active MoE; `opencode-go/beam-contributor`) was worse with sanskrit commentary interleaving; made overcomplications in programming. Stupider, but not too bad.
- **GPT-6.1 Terra** (OpenAI, Oct 2026; `gpt-6.1-terra`; proprietary mid-tier MoE, undisclosed parameters; $1/$5; 1.05M context / 128K output). Reported benchmarks: Vals Index 60.47%, AA Intelligence Index v5.0 51, Terminal-Bench 4.0 49.49% (Vals) / 50.3% (OpenAI), Vibe Code Bench 84.0%.

### 200B+
- **GLM 5.3 Flash** (320B total / 18B active MoE). Reported: SWE-bench Verified 92.0% (Mini-SWE-agent, Vals).
- **Xiaomi Mimo v2.6 Flash Free** (`opencode/mimo-v2.6-flash-free`): MiMo-V2.6-Flash; 309B total / 15B active MoE; 1M context. Reported benchmarks (Xiaomi): DeepSWE v1.1 67.9%, Terminal-Bench 4.0 28.8%, OSWorld-Verified 80.8%, CyberGym 95.1%.
- **Baidu ERNIE-5.5-Flash-Preview** (`baidu/ernie-5.5-flash-preview:free`): ~280B total; coding, agentic, deep research; ~1M context.
- **Dots Studio Dots3-Note Preview** (`dots-studio/dots-3-note-preview:free`): 16B active / 280B total MoE; 512K context. Free in Kilo.
- **Gemini 3.0, 3.5, 3.8 Flash** (est. ~250–300B total, low active MoE) were worse with sanskrit hyphenation. 3.5 worse than Iceman on general tasks.
- **Mistral Medium 3.5** (est. ~200–250B total MoE, undisclosed active).
- **HY4 Flash Free** (`opencode/hy4-flash-free`, `opencode-go/hy4-flash-free`): Tencent Hy4-flash; ~220B total (incl. ~64B Engram) / ~12B active per token; 1M context.
- **Stealth Glyph Cluster** (`stealth/glyph-cluster`): reasoning model for coding and long-context analysis via Vercel AI Gateway; parameters undisclosed, no credible public estimate; 256K context; prompts may be retained for training.

### Rest
- **Crux-Alpha Free** (`opencode/crux-alpha-free`): OpenCode free model; parameters undisclosed, no credible public estimate; released 2026-12-30; variants none/low/medium/high/xhigh/max; $0/$0.
- **SubQ Savant 1.4 Free** (`opencode/subq-savant-1.4-free`, `opencode-go/subq-savant-1.4-free`): Subquadratic's SubQ Savant 1.4 (subquadratic sparse-attention / SSA reasoning model; earlier SubQ models were bootstrapped from an open-weight Qwen-family base per MIT Tech Review / Subquadratic reporting, but Savant 1.4's base and size are undisclosed). Parameters undisclosed, no credible public estimate. 4.2M context; text/image/PDF in, text out; reasoning + tool calling; open weights no; released 2026-12-02 (opencode-go variant 2026-12-06); status beta; variants low/high/max; $0/$0 (limited-time free, own daily limit).
- **Flint 1.1 Free** (`opencode/flint-v1.1-free`, canonical `recursive/flint-v1.1`): Recursive's Flint 1.1 open-weight coding MoE (Apache 2.0); 39.8B total / ~2.5B active per token (256 routed experts, 6 selected + 1 shared expert); 262K context; reasoning + tool calling; knowledge cutoff 2026-06; released 2026-12-02; $0/$0 (limited-time free).
- **Big Pickle** (`opencode/big-pickle`): OpenCode stealth reasoning/coding model (underlying backend undisclosed and reported to rotate over time; community speculation includes GLM-4.6 / DeepSeek-class, unconfirmed). Parameters undisclosed, no credible public estimate. 200K context (160K input / 32K output); text-only; reasoning + tool calling; released 2025-10-17; $0/$0 (limited-time free).
- **GPT-6 Luna** (OpenAI, Sep 2026; `gpt-6-luna`; parameters undisclosed; ultra-low-cost high-volume GPT-6 tier, $0.10/$0.50; 1.05M context / 128K output). Reported benchmarks: Vals Index 52.32%, Terminal-Bench 4.0 13.64% (Vals), AA Intelligence Index v5.0 28.
- **GPT-OSS 120B** (`gpt-oss-120b-medium`: 116.8B total / 5.1B active MoE).
- **NVIDIA Nemotron 3.5 Super VL** (`opencode/nemotron-3.5-super-vl-free`, `nvidia/nemotron-3.5-super-vl:free`): 12B active / 120B total multimodal MoE; 1M context. Trial use only — no personal/confidential data. Free in Kilo.
- **Junie Lite** (Qwen 3.6: 27B dense).
- **Flint 40B Free** (`opencode/flint-40b-free`, canonical `recursive/flint-v1.0`): Recursive Flint v1.0 open-weight coding MoE (Apache 2.0); 39.8B total / ~2.5B active per token (256 routed experts, 6 selected + 1 shared expert; 49 layers: 2 dense + 47 MoE); 262K context; also `openrouter/recursive/flint-v1.0:free`.
- **Google Gemma 4 31B IT** (`google/gemma-4-31b-it:free`): 31B dense; instruction-tuned.
- **NVIDIA Nemotron 3 Nano Omni** (`nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free`): 30B-A3B multimodal perception/context sub-agent; 256K context.
- **Cohere North Mini Code** (`cohere/north-mini-code:free`): 3B active / 30B total sparse MoE; agentic coding; 256K context.
- **NVIDIA Nemotron 3.5 Lightning** (`opencode/nemotron-3.5-lightning-free`, `nvidia/nemotron-3.5-lightning:free`): 3B active / 30B total MoE; high-throughput agentic; 1M context. Reported benchmarks: MMLU-Pro 81.9%, GPQA 75.4%, IFBench 71.9%, AA-LCR 52.0%.
- **Tidepool Alpha Free** (`opencode/tidepool-alpha-free`): experimental stealth reasoning alpha (OpenCode); parameters undisclosed, no credible public estimate. 1,048,576 context / 131,072 output; text-only; reasoning + tool calling; released 2026-11-18; status deprecated (removed from live catalog 2026-12); $0/$0.
- **LiquidAI LFM3-1.7B** (`liquid/lfm-3-1.7b:free`): 1.7B dense; 256K context; agents/tool calling/structured outputs.
- **Auto Small free fallback** (no balance): `google/gemma-4-26b-a4b-it:free`.

## Frontier Model Size Estimates (from Anpaure)

| Model | Estimated total parameters |
|-------|-----------------------------|
| Claude Fable 5 | 4.5T |
| GPT‑5.6 Sol | 3.1T |
| Claude Opus 5 | 3.0T |
| Kimi K3 | 2.8T |
| Claude Opus 4.8 | 2.7T |
| GPT‑5.5 | 2.3T |
| GPT‑5.6 Terra | 2.1T |
| Claude Sonnet 5 | 1.6T |
| Grok 4.5 | 1.5T |
| GPT‑5.6 Luna | 1.5T |

