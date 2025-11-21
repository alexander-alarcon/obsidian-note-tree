import { parseArgsCli } from "@/cli/args.ts";

import { displayNoteTree } from "@/core/counter.ts";
import { validateFolderPath, validateVaultPath } from "@/core/vault.ts";

async function cli() {
  const options = parseArgsCli();

  await validateVaultPath(options.vaultPath);
  const folderPath = await validateFolderPath(
    options.vaultPath,
    options.folder,
  );

  await displayNoteTree(options.vaultPath, {
    folder: folderPath,
    includeHidden: options.includeHidden,
  });
}

cli();
