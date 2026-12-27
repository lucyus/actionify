export type FsCreateOptions = {

  /**
   * @description Whether to create a directory instead of a file.
   *
   * @default false
   */
  isDirectory?: boolean;

  /**
   * @description Whether missing parent directories are created too. When
   * enabled, creating a directory that already exists does nothing.
   *
   * @default true
   */
  recursive?: boolean;

};
