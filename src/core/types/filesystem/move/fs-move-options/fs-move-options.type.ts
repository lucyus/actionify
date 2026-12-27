export type FsMoveOptions = {

  /**
   * @description Whether directories can be moved, and missing parent
   * directories of the destination are created.
   *
   * @default true
   */
  recursive?: boolean;

  /**
   * @description Whether existing destination files are replaced. When
   * disabled, moving onto an existing file throws an error.
   *
   * @default false
   */
  overwrite?: boolean;

};
