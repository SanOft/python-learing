---
description: Scaffold a new FSD slice
---

Yangi FSD slice yaratish. Args: `<layer> <name>` (kebab-case)

`layer` quyidagilardan biri: `views`, `widgets`, `features`, `entities`

Misol: `/slice-add features toggle-task`

Quyidagilarni qil:
1. Papka tuzilmasini yarat: `src/<layer>/<name>/{ui,model,api,lib}/`
2. `index.ts` faylida public API barrel:
   ```ts
   // src/<layer>/<name>/index.ts
   export { /* main export */ } from "./ui/<name>";
   ```
3. Bo'sh `model/types.ts`, `api/<verb>.ts` (server actions uchun `"use server"` directive), `ui/<name>.tsx` (entry) skeleton
4. ESLint boundaries qoidalarini eslatib qo'y (faqat past qatlamga import)
