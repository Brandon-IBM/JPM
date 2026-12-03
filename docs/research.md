# Research and source handling

Inspection date: 2026-12-03. These are supplied references, not automatically verified sources. Query strings and fragments below are preserved exactly. The prompt's separate brand-procedure link was omitted; no URL has been invented for it.

Status vocabulary: `not inspected`, `verified`, `partially verified`, `unavailable`. A verified status means the described published page content was inspected, **not** that company statements were independently corroborated. A partially verified status means only the stated sections or excerpt were read. An uninspected reference is not assumed accessible or inaccessible. No failed access attempts are being recast as verified.

The interface renders these same results from `src/data/researchReferences.ts`; a unit test checks that URLs and statuses match this document. Research pages are not fetched at runtime.

## Supplied references

**1. Annual Report | JPMorganChase** — `partially verified`

https://www.jpmorganchase.com/ir/annual-report?utm_source=openai

Inspected the report landing-page excerpt and executive-letter links. Supports only the existence of the published report landing page, not every associated report claim.

**2. 2026 Company Update Transcript** — `not inspected`

https://www.jpmorganchase.com/content/dam/jpmc/jpmorgan-chase-and-co/investor-relations/documents/events/2026/jpmc-company-update-2026/company-update-full-event-transcript.pdf?utm_source=openai#page=5

PDF contents not inspected. No claim attributed.

**3. Letter to Shareholders from Jennifer A. Piepszak, Annual Report 2025** — `partially verified`

https://www.jpmorganchase.com/ir/annual-report/2025/ar-ceo-letter-jennifer-piepszak?utm_source=openai

Inspected the technology/data/AI and workforce sections, not the entire page. The company describes modern cloud/data foundations, generative AI deployment, LLM Suite and Employee Assistant. This is published company context, not independent validation or proof of a coordination gap.

**4. JPMorganChase Publishes 2025 Annual Report, Including Chairman & CEO Letter to Shareholders** — `not inspected`

https://jpmorganchaseco.gcs-web.com/news-releases/news-release-details/jpmorganchase-publishes-2025-annual-report-including-chairman/?utm_source=openai

Not inspected. No claim attributed.

**5. Firm Overview** — `not inspected`

https://www.jpmorganchase.com/content/dam/jpmc/jpmorgan-chase-and-co/investor-relations/documents/2026-company-updates/firm-overview.pdf?utm_source=openai#page=14

PDF contents not inspected. No claim attributed.

**6. Investor Relations | JPMorganChase** — `not inspected`

https://www.jpmorganchase.com/ir?utm_source=openai

Not inspected. No claim attributed.

**7. 2026 Company Update Transcript — Firm Overview** — `not inspected`

https://www.jpmorganchase.com/content/dam/jpmc/jpmorgan-chase-and-co/investor-relations/documents/2026-company-updates/company-update-firm-overview-transcript.pdf?utm_source=openai#page=4

PDF contents not inspected. No claim attributed.

**8. 2026 Company Update Transcript — Highlights** — `not inspected`

https://www.jpmorganchase.com/content/dam/jpmc/jpmorgan-chase-and-co/investor-relations/documents/2026-company-updates/company-update-highlights-transcript.pdf?utm_source=openai#page=2

PDF contents not inspected. No claim attributed.

**9. Letter to Shareholders from Douglas B. Petno and Troy Rohrbaugh, Annual Report 2025** — `not inspected`

https://www.jpmorganchase.com/ir/annual-report/2025/ar-ceo-letter-petno-rohrbaugh?utm_source=openai

Not inspected. No claim attributed.

**10. SEC filing — jpm-20251231** — `not inspected`

https://www.sec.gov/Archives/edgar/data/19617/000162828026008131/jpm-20251231.htm?utm_source=openai

Not inspected. No filing claims validated.

**11. 2026 Company Update** — `not inspected`

https://www.jpmorganchase.com/ir/2026-company-update?utm_source=openai

Not inspected. No claim attributed.

**12. Quarterly Earnings | JPMorganChase** — `not inspected`

https://www.jpmorganchase.com/ir/quarterly-earnings?utm_source=openai

Not inspected. No claim attributed.

**13. 2024 Sustainability Report** — `not inspected`

https://www.jpmorganchase.com/content/dam/jpmorganchase/documents/about/jpmc-sustainability-report-2024.pdf?utm_source=openai#page=39

PDF contents not inspected. No claim attributed.

**14. Investing in our people, platforms and AI** — `not inspected`

https://www.jpmorganchase.com/content/dam/jpmc/jpmorgan-chase-and-co/investor-relations/documents/annualreport-2025.pdf?utm_source=openai#page=69

PDF contents not inspected. Landing-page inspection does not validate this excerpt.

**15. Letter to Shareholders from Marianne Lake, Annual Report 2025** — `not inspected`

https://www.jpmorganchase.com/ir/annual-report/2025/ar-ceo-letter-marianne-lake?trk=public_post_comment-text&utm_source=openai

Not inspected. No claim attributed.

**16. Financing the AI economy** — `partially verified`

https://www.jpmorgan.com/artificial-intelligence?utm_source=openai

Page retrieved, but only its navigation excerpt inspected. No substantive AI-economy claim verified.

**17. Artificial Intelligence Research** — `verified`

https://www.jpmorgan.com/US/en/technology/artificial-intelligence?utm_source=openai

Inspected the published AI Research page body. Describes an AI/ML research program, publications and initiatives including synthetic data, explainability and cryptography. Verifies the published descriptions only; does not establish a need for any of this demo's workflows. The demo does not use company research datasets.

## Claim-to-source limits

| Category | Supported mapping / boundary |
| --- | --- |
| Published company context | Reference 3 describes existing AI and data investments, LLM Suite and Employee Assistant. Reference 17 describes research activity. These remain attributed company statements. |
| Broader supplied research claims | Engineering assistance, advisor assistance and research-tool coverage were supplied context; their specific implementation, scope and overlap were not independently checked. No adoption numbers, performance claims or dates appear as interface claims. Dates/years in exact reference titles are bibliographic metadata, not adoption assertions. |
| Workflow hypotheses | None of the references establishes a confirmed need, missing capability, client pain point or meeting commitment. Change impact, release evidence and data handoff are conversation hypotheses. |
| Synthetic fixtures | Every local application, ID, team, policy, threshold, version and artifact is fictional. The computed results derive exclusively from local fixtures, never public research pages. |

## Brand inspection

Inspected corporate homepage: https://www.jpmorganchase.com

Its HTML linked the following stylesheet, which was retrieved and inspected directly:

https://www.jpmorganchase.com/etc.clientlibs/cws/clientlibs/clientlib-jpmc/clientlib-site.min.ce7fcde6c4d6729eec197c6a8d512638.css

The stylesheet is the source URL for every directly observed color below. Observation of a CSS value does not make it an official brand specification or a usage permission. No logo, remote font or official visual asset is copied.

| Demo token / use | Color | Source URL | Status |
| --- | --- | --- | --- |
| Primary accent / selected tabs, CTA, progress | `#8f5a39` | Official stylesheet URL above | Directly observed in focused/actionable styles; choosing it as the demo primary is an approximation of application, not a brand rule. |
| Secondary accent / evidence highlights, focus rings | `#176c86` | Official stylesheet URL above | Directly observed in navigation/search hover styles. Demo use is a design choice. |
| Panel surface | `#ffffff` | Official stylesheet URL above | Directly observed as `#fff`. |
| Primary text | `#202020` | Official stylesheet URL above | Directly observed. |
| Warm evidence highlight | `#f4efe7` | Official stylesheet URL above | Directly observed in travertine surface styling. |
| Page surface | `#f5f4f1` | https://www.jpmorganchase.com | Approximated, non-official neutral; not an exact observed value. |
| Muted surface | `#f5f6f6` | https://www.jpmorganchase.com | Approximated, non-official neutral. |
| Secondary text | `#5b6265` | https://www.jpmorganchase.com | Approximated, non-official neutral chosen for contrast. |
| Border | `#dce0df` | https://www.jpmorganchase.com | Approximated, non-official neutral. |

Other tinted surfaces and hover shades in CSS are demo approximations, not additional verified brand colors. Accents are limited to controls, progress, evidence highlighting and small status indicators. The design uses neutral panels and system fonts, not decorative gradients or brand impersonation. Text contrast is tested independently of source provenance.
