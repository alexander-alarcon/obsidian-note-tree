import { bold, yellow } from "jsr:@std/fmt/colors";

import { APP_NAME } from "@/constants.ts";
import { success } from "@/cli/utils.ts";

export function printHelp() {
  console.log(bold(yellow("Obsidian Vault Note Tree Viewer\n")));

  success("Description:");
  console.log(
    "Generates a directory tree for your Obsidian vault, displaying the",
  );
  console.log(
    "hierarchical folder structure and the total number of Markdown notes",
  );
  console.log("contained in each folder.\n");

  success("Usage:");
  console.log(`  ${APP_NAME} <vault_path> [options]\n`);

  success("Positional arguments:");
  console.log(`  <vault_path>         Path to your Obsidian vault\n`);

  success("Options:");
  console.log(`  -f, --folder <folder> Show tree starting from a subfolder`);
  console.log(`  -i, --include-hidden Include hidden files and folders`);
  console.log(`  -h, --help           Show this help message\n`);

  success("Examples:");
  console.log(`  ${APP_NAME} /home/user/Vault`);
  console.log(`  ${APP_NAME} /home/user/Vault -f Movies`);
  console.log(`  ${APP_NAME} /home/user/Vault --include-hidden\n`);

  success("Notes:");
  console.log(
    `  - By default, hidden folders and files (those starting with a dot) are omitted.`,
  );
  console.log(`  - Folder argument must be inside the vault.`);
}
