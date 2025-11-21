import { join, resolve } from "jsr:@std/path";
import { bold, yellow } from "jsr:@std/fmt/colors";

import { TreeOptions } from "@/types.ts";
import { fail, success } from "@/cli/utils.ts";

interface DirNode {
  name: string;
  path: string;
  notesCount: number;
  subdirs: DirNode[];
}

async function buildTree(
  dirPath: string,
  options: TreeOptions,
): Promise<DirNode> {
  const node: DirNode = {
    name: dirPath.split("/").pop() || dirPath,
    path: dirPath,
    notesCount: 0,
    subdirs: [],
  };

  try {
    for await (const entry of Deno.readDir(dirPath)) {
      if (entry.name.startsWith(".") && !options.includeHidden) continue;

      const fullPath = join(dirPath, entry.name);

      if (entry.isDirectory) {
        const child = await buildTree(fullPath, options);
        node.notesCount += child.notesCount;
        node.subdirs.push(child);
      } else if (entry.isFile && entry.name.endsWith(".md")) {
        node.notesCount += 1;
      }
    }
  } catch (error) {
    if (error instanceof Deno.errors.NotFound) {
      fail(`Error: path '${dirPath}' does not exist.`);
    }
    throw error;
  }

  return node;
}

function printTree(node: DirNode, prefix = "") {
  console.log(
    `${prefix}├── ${bold(node.name)} ${yellow(`[${node.notesCount} notes]`)}`,
  );
  for (const child of node.subdirs) {
    printTree(child, prefix + "│   ");
  }
}

export async function displayNoteTree(vaultPath: string, options: TreeOptions) {
  const startPath = options.folder
    ? resolve(vaultPath, options.folder)
    : vaultPath;
  const tree = await buildTree(startPath, options);

  success(`Vault: ${options.folder || vaultPath}`);
  printTree(tree);
  success(`\nTotal notes: ${tree.notesCount}`);
}
