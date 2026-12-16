# Meridian Model Commands

- List an agent's configured models, with notes on when each fits, and
  runnable backups with `meridian spawn subagents NAME`, then pass
  `-m <model>` when choosing other than its default (a harder or easier task, a backup swap, parallel reviewers from different labs such
  as `opus` and `neon`, or a cross-lab re-review).
- Omit `-m` for a single reviewer or audit so it runs on its configured model.
- After a failure, change no model configuration: no `model` or `models` line,
  `[models.*]` alias, `harness_order` or `catalog_providers`, by hand or with
  `meridian mars agents set` or `models alias`. The user changes those once,
  for every agent, and `-m` covers this spawn.
