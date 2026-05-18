---
description: Scaffold a new lesson MDX file with frontmatter
---

Yangi dars yaratish. Args: `<phase> <week> <slug> "<title>"`

Misol: `/lesson-add foundations 2 strings "String'lar va metodlari"`

Quyidagilarni qil:
1. `content/phases/<phase>/week-XX/<slug>.mdx` yarat (XX = zero-padded week)
2. Frontmatter shabloni:
   ```yaml
   ---
   phase: <phase>
   phaseOrder: <look up from content/phases/_meta.json>
   week: <week>
   day: <prompt or infer from existing lessons in week>
   order: <next after existing>
   slug: <slug>
   title: "<title>"
   goal: ""
   durationMinutes: 180
   topics: []
   prerequisites: []
   tasks:
     bronze: []
     silver: []
     gold: []
   quizCount: 0
   ---
   ```
3. Bo'limlarni `## 1. ... ## 11.` skeleton bilan (mavjud Day 1 fayli kabi) tuldir
4. `content/phases/<phase>/week-XX/_meta.json` ning `lessonOrder` ga qo'shish
5. Foydalanuvchidan tasdiq so'ra
