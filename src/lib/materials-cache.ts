import type { BranchMaterialsData } from "@/types/branch-materials";

/** Last seen material list per branch, shown instantly while a fresh one loads. */
const key = (branch: string) => `bv-materials:${branch}`;

export function readMaterials(branch: string): BranchMaterialsData | null {
  try {
    const data = JSON.parse(localStorage.getItem(key(branch)) || "null");
    return data && Array.isArray(data.handwrittenNotes) ? data : null;
  } catch {
    return null;
  }
}

export function writeMaterials(branch: string, data: BranchMaterialsData) {
  try {
    localStorage.setItem(key(branch), JSON.stringify(data));
  } catch {
    /* storage full or blocked: caching is optional */
  }
}
