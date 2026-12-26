// oxlint-disable effecttsgo/node-builtin-import -- Vitest discovery runs outside the application runtime.
import * as NodePath from "node:path";
import { createVitest } from "vite-plus/test/node";

export async function discoverShard(root: string, shard: string) {
  const context = await createVitest("test", { root, watch: false, shard });
  try {
    const files = await context.globTestSpecifications();
    const sequencer = new context.config.sequence.sequencer(context);
    const selected = await sequencer.shard(files);
    return selected.map((file) => NodePath.resolve(file.moduleId));
  } finally {
    await context.close();
  }
}
