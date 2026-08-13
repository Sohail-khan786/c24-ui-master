import { registerRemotes, loadRemote } from "@module-federation/runtime";

import { REMOTES } from "./remotes";

const loadedRemotes = new Set<string>();

export async function loadFederatedRemote<T>(
  remoteName: keyof typeof REMOTES,
  moduleName: string,
): Promise<T> {
  if (!loadedRemotes.has(remoteName)) {
    const remote = REMOTES[remoteName];

    registerRemotes([
      {
        name: remote.name,
        entry: remote.entry,
        type: "module",
      },
    ]);

    loadedRemotes.add(remoteName);
  }

  const module = await loadRemote<T>(`${remoteName}/${moduleName}`);
  return module as T;
}
