# Portfolio presentation proposal

This draft describes six changes for design review. Implementation is pending owner approval. The existing article formatting work is tracked separately in [#9](https://github.com/zhoulinhua0-star/personal-site/pull/9).

## 1. P0 · Keep facts consistent

- Use “NYU ’30” in the introduction. Explain Liberal Studies Core and the intended Computer Science and Mathematics major on About and the résumé.
- Describe what Asterlo does today. Remove the conflicting pilot and distribution language. Confirm product availability before adding any additional release claims.
- Replace Work and Lab with Projects and Experiments in the résumé introduction. Use a consistent section index for Projects, Writing, Experiments and About.
- Correct the DeepSeek article to 256 routed experts, eight active per token, plus one shared expert. Update the analogy consistently and cite [section 4.2 of the technical report](https://arxiv.org/html/2412.19437#S4.SS2). Keep the original X link.

## 2. P1 · Give the introduction concrete examples

Lead with AI agents, iOS apps and how Asterlo works. Link to the Syllabus Crew Photon 2.0 track win at HackPrinceton and RepDay on the App Store. Check the first screen at phone and desktop widths. Keep the existing paper, type, illustration, blue links and yellow highlights.

## 3. P1 · Shorten the homepage and clarify navigation

Feature Asterlo, Syllabus Crew and RepDay, in that order. Keep the full collection on Projects. Place Writing before Experiments. Give Writing a direct navigation link and use About for the existing Approach destination. Preserve existing links to individual projects. Use right arrows for internal destinations and diagonal arrows for outbound links. Make the mobile résumé easy to reach.

## 4. P2 · Explain engineering decisions in case studies

Start with one native page per featured project. Show the problem, constraints, decisions, a navigable system diagram, results, and a short reflection. Link back to the collection. Keep project descriptions and existing outbound links available without JavaScript.

| Project | Decision to illustrate | Evidence to show |
| --- | --- | --- |
| Asterlo | How human approval, reply handling and duplicate prevention work together | 1,101 of 1,111 workflows finished without a failed or duplicate send in an isolated test environment. Keep this qualification beside the result. |
| Syllabus Crew | How the model and deterministic logic divide study tasks | Solo build in 36 hours, Photon 2.0 sponsor track win and 246 automated tests |
| RepDay | How one workout model supports planned and improvised sessions | U.S. App Store release, English and Chinese localization, on-device storage |

Review first-person reflections with the author. Avoid undated rolling analytics.

## 5. P2 · Simplify contact and booking

Offer a visible, selectable email address, a copy action with confirmation and a standard email link. Send visitors directly to the existing booking page to choose an available time once. Keep the email route available when Google services cannot be reached.

## 6. P3 · Improve reading, browsing and sharing

- Preview distinct share images for each project and article.
- Let readers open images at full size and move between them with arrow keys or touch controls. Escape closes the gallery and returns focus.
- Show reading progress on long articles. Keep the article controls and independent X link from #9.
- Let visitors select a technology to see matching projects and clear the filter.
- Offer a readable HTML résumé alongside the existing PDF links.
- Review a bilingual “Linhua Zhou / 周琳桦” signature in the current layout.

## Review checks

Before implementation, review the proposed copy, project selection, signature and interactions. After approval, verify static export, legacy links, mobile and desktop layouts, keyboard focus, reduced motion, light and dark themes, local assets and core content without JavaScript. Confirm that source links, article metadata, share images and sitemap entries match the intended destinations.
