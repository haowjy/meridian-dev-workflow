# Meridian Model Commands

- List an agent's configured models, with notes on when each fits, and
  runnable backups with `meridian spawn subagents NAME`, then pass
  `-m <model>` when the notes point to another model than its default for
  this task (a new build or a fix round, a bug hunt, a backup swap, or a
  first review on a model other than the implementer's).
- After a failure, change no model configuration: no `model` or `models` line,
  `[models.*]` alias, `harness_order` or `catalog_providers`, by hand or with
  `meridian mars agents set` or `models alias`. The user changes those once,
  for every agent, and `-m` covers this spawn.
