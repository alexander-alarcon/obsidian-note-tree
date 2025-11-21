import { relative, resolve } from "@std/path";

import { fail } from "@/cli/utils.ts";

export async function validateVaultPath(vaultPath: string) {
  try {
    const stat = await Deno.stat(vaultPath);
    if (!stat.isDirectory) throw new Error();
  } catch {
    fail(
      `Error: The vault path '${vaultPath}' does not exist or is not a directory.`,
    );
  }
}

export async function validateFolderPath(
  vaultPath: string,
  folder?: string,
): Promise<string | undefined> {
  if (!folder) return undefined;

  const folderPath = resolve(vaultPath, folder);

  try {
    const stat = await Deno.stat(folderPath);
    if (!stat.isDirectory) throw new Error();
  } catch {
    fail(
      `Error: The folder '${folderPath}' does not exist or is not a directory.`,
    );
  }

  const rel = relative(vaultPath, folderPath);
  if (rel.startsWith("..") || rel === "") {
    fail(`Error: The folder '${folderPath}' must be inside the vault.`);
  }

  return folderPath;
}
