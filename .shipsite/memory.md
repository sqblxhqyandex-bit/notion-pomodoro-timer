# Site memory

<!-- site-memory/1 -->

What this site's agents (the engineer, its repairs, the designer and the maker) decided and learned, so a mistake fixed once stays fixed.
Every build, repair and design run reads it first. It is your file: edit, add or delete any line, and add sections of your own.
One line per entry: `- date · what — why: reason (from where)`.
An owner decision that relays your words reads `- date · intent — owner's words: "…" — examples, not rules: … — why: …`: your words kept verbatim, the intent in one sentence, and what you named only as an example.

## Owner decisions
_(none yet)_

## Never do
_(none yet)_

## Product decisions
- 2026-12-13 · Maker chose build: Restore the actual repository mount and a consistent supported Node 22 build/check environment; ensure the manifest and lockfile are present in the same workspa — why: The build check resolves Next from an npx cache while the app workspace cannot resolve Next, React or React DOM. The engineer reports manifest declarations exist via read_file but the command runner sees no package.json, lockfile or git rep (from run_9024cadc-010)
- 2026-12-13 · Maker chose build: Restore a real resolvable funnel runtime and its generation path, or implement a compatible maintained runtime in the repository, supplying eventAliases and ins — why: Both compile errors point to the same missing runtime, not an impossible product or design: the declaration exists but its generated implementation and source do not. A fresh engineering repair can restore or implement the contract without (from run_f946165f-cdd)
- 2026-12-13 · 默认 25 分钟计时已有有效输入，开始按钮应立即可用；免费计时和复制嵌入链接不依赖登录。 — why: 产品方案要求先试跑，首页绘制检查误把默认状态当成缺少输入。 (from run_01563f27-7af-design)

## Open issues
- 2026-12-15 · 首页设计稿本轮未能实际绘制，计时闭环、联系表单和付款交付不可视为已验证。 — why: 站长浏览器当日额度耗尽；设计契约检查通过不等于渲染或真实功能测试通过。 (from run_95d1aa98-992-design)

## Lessons
_(none yet)_
