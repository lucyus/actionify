import type { Stats } from "fs";

/**
 * @description The {@link https://nodejs.org/api/fs.html#class-fsstats Stats}
 * of a listed file, directory or link, along with its path.
 */
export type FsListEntry = Stats & {

  /**
   * @description Absolute path to the entry.
   */
  path: string;

};
