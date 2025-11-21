import { parseArgs } from "jsr:@std/cli";
import { resolve } from "jsr:@std/path";

import { CliOptions } from "@/types.ts";
import { printHelp } from "@/cli/help.ts";
import { fail } from "@/cli/utils.ts";

export function parseArgsCli(): CliOptions {
  const args = parseArgs(Deno.args, {
    string: ["folder"],
    boolean: ["include-hidden", "help"],
    alias: { f: "folder", i: "include-hidden", h: "help" },
    default: { folder: null, "include-hidden": false, help: false },
  });

  if (args.help) {
    printHelp();
    Deno.exit(0);
  }

  const [vaultPathInput] = args._;

  if (!vaultPathInput) {
    fail("Error: You must provide the path to the vault.");
  }

  return {
    vaultPath: resolve(String(vaultPathInput)),
    folder: args.folder ? String(args.folder) : undefined,
    includeHidden: Boolean(args["include-hidden"]),
  };
}
