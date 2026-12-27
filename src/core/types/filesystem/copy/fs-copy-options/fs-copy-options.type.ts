export type FsCopyOptions = {

  /**
   * @description Whether directories are copied with their contents, and
   * missing parent directories of the destination are created.
   *
   * @default true
   */
  recursive?: boolean;

  /**
   * @description Whether existing destination files are replaced. When
   * disabled, copying onto an existing file throws an error.
   *
   * @default false
   */
  overwrite?: boolean;

};
