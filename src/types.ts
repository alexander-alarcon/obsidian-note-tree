export interface CliOptions {
  vaultPath: string;
  folder?: string;
  includeHidden?: boolean;
  help?: boolean;
}

export interface TreeOptions {
  folder?: string;
  includeHidden?: boolean;
}

export interface TreeNode {
  name: string;
  notesCount: number;
  children: TreeNode[];
}
