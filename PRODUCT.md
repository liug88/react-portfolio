# Product

## Register

brand

## Platform

web

## Users

The primary audience is tech recruiters and hiring managers evaluating Gavin Liu for a software engineering role. They arrive skimming — often from a LinkedIn profile, a résumé link, or an application — with limited time and a stack of other candidates open in adjacent tabs. Their job to be done is to decide, quickly, whether Gavin is worth a conversation. The site has to make that call easy: prove competence fast, convey the person behind the code, and hand them an obvious next step.

The funnel is deliberately kept wide. Gavin is completing a combined B.S. (May 2026) and M.S. (May 2027) at RPI and is open to summer 2026 internships, new-grad roles, and contract work — so the site must not narrow itself to a single hiring lane. It leads with the work and states availability as a fact, not as the pitch, so a recruiter for any of those tracks finds a reason to reach out.

A secondary audience is peers and potential collaborators (fellow students, open-source contributors), but every decision is settled in favor of the recruiter first.

## Product Purpose

This is Gavin Liu's personal portfolio (gavliu.com): a single-page site that presents who he is, what he has built, and where he has worked, in service of landing a software role. Gavin is a Computer Science student at Rensselaer Polytechnic Institute — B.S. expected May 2026, M.S. in Information Technology & Web Science (concentration: Software Design & Engineering) expected May 2027, with a 3× Dean's Honor List record. He has shipped production software across four companies and a string of ambitious personal projects, spanning full-stack web, AI infrastructure, data pipelines, and DevOps. Success is a recruiter leaving convinced enough to connect on LinkedIn or reach out — and remembering him afterward among a field of near-identical portfolios.

## Positioning

An engineer who ships production software across the full stack — and has done it at real companies, from AI infrastructure that cut inference costs 73% to campaign systems handling ten thousand concurrent workloads. Someone who picks up an unfamiliar stack fast and delivers with it.

## Conversion & proof

- Primary CTA: Connect on LinkedIn (linkedin.com/in/gavinliu368). Close behind: download résumé (the artifact recruiters file and forward) and email (gavinliu368@gmail.com). Availability — open to summer 2026 internships, new-grad, and contract roles — is stated as a fact near the top, not as the headline.
- The line a visitor remembers after 10 seconds: an engineer who already ships real production software and picks up new stacks fast — the range runs from a student Discord bot to AI cost-routing infrastructure in under three years.
- Belief ladder: (1) this is a real engineer, not a template — the craft of the page itself is the first proof; (2) he has done work that mattered, at real companies — current SWE roles plus a track record across healthcare, e-commerce, and fintech; (3) he goes deep and modern — AI routing, OAuth/MCP integration, FastAPI/Redis at scale, TDD/SOLID practice, not just coursework; (4) he learns fast and adapts — a widening arc of stacks and responsibility across every role and project; (5) he'd be a good person to work with — approachable, genuine, a teammate and a leader; (6) reaching out is low-risk and worthwhile → connect on LinkedIn.
- Proof on hand:
  - **Experience.** askROI (Software Engineering Intern, May 2025–present) — HuggingFace MCP OAuth integration for voice agents across 15+ services; a campaign management system with 8 RESTful CRUD endpoints supporting 10,000+ concurrent campaigns; a bulk CSV ingestion pipeline processing 50,000+ contacts per batch; Zod-validated auth and team isolation. Vendors First (current) — a fintech startup helping SMBs secure government contracts. IsaacGroup Healthcare (Frontend Developer Intern, 2024) — redesigned the landing page in TailwindCSS (+20% visitor retention), a React frontend on a MongoDB healthcare database serving 50+ physicians (+15% engagement). Rabbit Air (Software Engineering Intern, 2023) — a Python/Shopify-API data scraper (250+ records to CSV), an automated Google Merchant analytics pipeline (+20% ad visibility).
  - **Projects.** CascadeLearn (2025) — an AI routing system reducing inference costs 73% via complexity-based model selection, FastAPI + Redis backend handling 10,000+ low-latency queries, HuggingFace integration sustaining 95% accuracy at 27% of baseline cost, a React cost-savings dashboard. Plancake (2024–present) — an Agile-Scrum scheduling platform for RPI clubs with auth and core UI. Project CARPI (2023–present) — a Python Discord bot for the RPI community that evolved into a full web platform with a toolbox, course search, and 4-year academic planning.
  - **Skills.** Languages: TypeScript, Python, JavaScript, Java, C++, C. Frontend: React 19, Next.js 15, TailwindCSS, D3.js, Figma. Backend: Node.js, PostgreSQL, MongoDB, Django, Firebase, Redis. DevOps: Docker, Git, GitHub Actions, CI/CD. Practices: Agile-Scrum, TDD, BDD, SOLID.
  - **Leadership.** Google Developer Group Secretary, SASE Events Committee, PAL Vice President & Webmaster, CASA PR Chair, AMN Volunteer Chair.
  - **Artifacts.** Résumé PDF at `public/Gavin_Liu_SWE_Resume.pdf`; GitHub (github.com/liug88) and LinkedIn profiles. No testimonials or press yet — proof is carried by the work itself.

## Brand Personality

Confident but genuine. The voice should read as a sharp, capable engineer who is also a real, approachable person — technically credible without being cold or jargon-walled, ambitious without arrogance. Four qualities pull together: technical sharpness (precision and competence you can feel in the details), drive (hungry, always learning, growth-minded), approachability (warm, human, good-teammate energy), and distinctiveness (memorable, willing to stand apart from the crowd). The emotional goal is that a recruiter comes away impressed *and* liking him — competence earns the interview, personality makes him the one they remember.

## Anti-references

Not the generic dark-purple developer-portfolio template this currently resembles — black-to-purple radial gradient, gradient-clipped text, glowing tech pills, uniform slide-in-from-the-side reveals on every element. That look reads as AI-generated and templated, the opposite of distinctive. Not corporate or sterile: no faceless big-company boilerplate, no stiffness that erases the person. And not overdesigned or gimmicky: no particle fields, cursor trails, or animation-for-its-own-sake that buries the actual work under spectacle. Craft should be evident, never showing off.

## Design Principles

- **The page is the first project.** The craft of the site itself is exhibit one that Gavin can build. Every detail — spacing, motion, contrast, copy — is proof before a single project is read.
- **Distinctive, not decorated.** Stand apart through a committed point of view, not through effects piled on. Memorability comes from a strong, specific aesthetic, not from more animation.
- **Show the work, then the person.** Lead with evidence of real shipping; let personality come through in the voice and the details, so competence and likability land together.
- **Respect the skim.** Recruiters scan. Hierarchy, scannability, and one obvious next step matter more than completeness. Make the fast read the good read.
- **Range as the story.** The narrative is a widening arc of stacks and responsibility — from a student Discord bot to AI infrastructure across real companies. Structure the content so that growth is the thing a visitor feels.

## Accessibility & Inclusion

Target WCAG 2.1 AA as the baseline, and push toward AAA on contrast and legibility where it doesn't compromise the design — body and interactive text should clear AA comfortably, not sit at the edge. Full keyboard navigability with visible focus states, semantic landmarks, and meaningful alt text on all imagery. Every animation needs a `prefers-reduced-motion` alternative (crossfade or instant), and no meaning may be carried by color alone.
