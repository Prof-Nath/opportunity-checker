# Version 7 source and implementation record

Reviewed on 11 October 2026. This is a curated snapshot, not a live application-status feed. Source review verifies stated facts, not legitimacy, eligibility of a particular learner, enrolment completion or selection.

| Record | Official evidence | Publication decision |
| --- | --- | --- |
| NNPC/SEPLAT JV National Undergraduate Scholarship 2026 | [Seplat call](https://www.seplatenergy.com/news-insights/news/nnpcseplat-jv-national-undergraduate-scholarship-2026/) and [official application poster](https://www.seplatenergy.com/media/s0lngtpc/undergraduate-scholarship2026-5.pdf) | Published **historical** round, closed 13 March 2026; no current apply link. Provider lists second year onward, selected subjects, O-level credits, and 3.5 CGPA but no GPA scale or express nationality restriction. No future round is asserted. |
| Cisco Introduction to Cybersecurity | [Cisco course](https://www.netacad.com/courses/introduction-to-cybersecurity) and [Cisco Networking Academy](https://www.cisco.com/site/us/en/learn/training-certifications/training/netacad/index.html) | Published free self-paced training. No stipend, degree or exact closing date asserted; enrolment/account flow not completed. |
| Cisco Python Essentials 1 | [Cisco course](https://www.netacad.com/courses/python-essentials-1) and [Cisco catalogue](https://www.netacad.com/catalogs/learn?courseLang=en-US) | Published free self-paced training. No stipend, degree or exact closing date asserted; enrolment/account flow not completed. |
| 3MTT DeepTech_Ready | [Official 3MTT page](https://3mtt.nitda.gov.ng/deeptech/) | **Unpublished owner review queue.** Public page describes the programme but does not establish which cohort is currently accepting applications. |

The eight fictional examples are untouched and remain excluded from default real discovery. V7 seeds are idempotent `INSERT OR IGNORE` with a metadata checkpoint. Existing opportunity IDs, user accounts, applications, bookmarks, Passport, alerts and review records are never rewritten by this curation. No D1 schema migration is required.

Matching now evaluates an explicitly published minimum academic year from a Passport academic-year entry (`100`/`200`, `1`/`2`, or `Year 1`/`Year 2`). Unknown or unrecognized entries prompt confirmation. Seplat's CGPA scale stays unstructured because the primary announcement does not disclose a scale. The provider's course names are split only where the printed slash clearly lists two alternatives.

The site remains owner-private. Authentication and user data flows are unchanged. Browser, OAuth, physical-device and unattended notification delivery acceptance require separate observation; a local Worker test does not establish those outcomes.
