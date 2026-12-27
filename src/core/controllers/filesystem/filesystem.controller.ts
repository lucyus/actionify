import fs from "fs";
import path from "path";
import stream from "stream";
import zlib from "zlib";
import { Inspectable } from "../../../core/utilities";
import type {
  FsCopyOptions,
  FsCreateOptions,
  FsListEntry,
  FsListOptions,
  FsMoveOptions,
  FsRemoveOptions,
} from "../../../core/types";

/**
 * @description Common filesystem operations.
 */
export class FilesystemController {

  static readonly #fileWriters: Map<string, stream.Writable> = new Map<string, stream.Writable>();

  public constructor() { }

  /**
   * @description Check if a file is readable.
   *
   * @param filePath Path to the file.
   * @returns Whether the file can be read.
   *
   * ---
   * @example
   * const isReadable = Actionify.filesystem.canRead("path/to/file.extension");
   */
  public canRead(filePath: string) {
    try {
      fs.accessSync(filePath, fs.constants.R_OK);
      return true;
    }
    catch (error) {
      return false;
    }
  }

  /**
   * @description Check if a file is writable.
   *
   * @param filePath Path to the file.
   * @returns Whether the file can be written to.
   *
   * ---
   * @example
   * const isWritable = Actionify.filesystem.canWrite("path/to/file.extension");
   */
  public canWrite(filePath: string) {
    try {
      fs.accessSync(filePath, fs.constants.W_OK);
      return true;
    }
    catch (error) {
      return false;
    }
  }

  /**
   * @description Check if a file is executable.
   *
   * @param filePath Path to the file.
   * @returns Whether the file can be executed.
   *
   * ---
   * @example
   * const isExecutable = Actionify.filesystem.canExecute("path/to/file.extension");
   */
  public canExecute(filePath: string) {
    try {
      fs.accessSync(filePath, fs.constants.X_OK);
      return true;
    }
    catch (error) {
      return false;
    }
  }

  /**
   * @description Check if a file exists.
   *
   * @param filePath Path to the file.
   * @returns Whether the file exists.
   *
   * ---
   * @example
   * const exists = Actionify.filesystem.exists("path/to/file.extension");
   */
  public exists(filePath: string) {
    try {
      fs.accessSync(filePath);
      return true;
    }
    catch (error) {
      return false;
    }
  }

  /**
   * @description Check if a file is GZIP-compressed.
   * This only checks the magic bytes in the file header.
   *
   * @param filePath Path to the file.
   * @returns Whether the file is GZIP-compressed.
   *
   * ---
   * @example
   * const isCompressed = Actionify.filesystem.isCompressed("path/to/file.extension");
   */
  public isCompressed(filePath: string): boolean {
    const fileDescriptor = fs.openSync(filePath, "r");
    try {
      const buffer = Buffer.alloc(2);
      const bytesRead = fs.readSync(fileDescriptor, buffer, 0, 2, 0);
      return bytesRead === 2
        && buffer[0] === 0x1f
        && buffer[1] === 0x8b
      ;
    }
    finally {
      fs.closeSync(fileDescriptor);
    }
  }

  /**
   * @description Read the whole content of a readable file and return it.
   * If the file is too large, use `readStream` instead.
   *
   * @param filePath Path to a readable file.
   * @returns The content of the file.
   *
   * ---
   * @example
   * const content = Actionify.filesystem.read("path/to/file.extension");
   */
  public read(filePath: string) {
    return fs.readFileSync(filePath, { encoding: "utf-8" });
  }

  /**
   * @description Read a readable file chunk by chunk and return a {@link https://nodejs.org/api/stream.html#readable-streams ReadableStream}.
   *
   * @param filePath Path to a readable file.
   * @param options Input file {@link https://nodejs.org/api/fs.html#fscreatereadstreampath-options ReadStreamOptions}, with optional gzip `decompress`.
   * @returns A {@link https://nodejs.org/api/stream.html#readable-streams ReadableStream} to the file.
   *
   * ---
   * @example
   * const readStream = Actionify.filesystem.readStream("path/to/file.extension");
   * readStream.on("data", (chunk) => console.log(chunk));
   */
  public readStream(
    filePath: string,
    options?: Parameters<typeof fs.createReadStream>[1] & { decompress?: boolean }
  ): stream.Readable {
    const safeOptions: Parameters<typeof fs.createReadStream>[1] = {
      ...(typeof options === "object" ? ((({ decompress: _, ...rest }) => rest)(options)) : {}),
      encoding: (typeof options === "string")
        ? options
        : (options?.encoding !== undefined ? options.encoding : "utf-8")
      ,
    };
    const shouldDecompress = (typeof options === "object" && options.decompress !== undefined)
      ? options.decompress
      : this.isCompressed(filePath)
    ;
    if (shouldDecompress) {
      const encoding = safeOptions.encoding !== undefined ? safeOptions.encoding : "utf-8";
      delete safeOptions.encoding;
      const decompressReadStream = fs.createReadStream(filePath, safeOptions).pipe(zlib.createGunzip());
      decompressReadStream.setEncoding(encoding);
      return decompressReadStream;
    }
    return fs.createReadStream(filePath, safeOptions);
  }

  /**
   * @description Write the given content to a writable file. Please note:
   * - If the file already contains content, it will be overwritten.
   * Otherwise, use `append` instead.
   * - If the file is too large, use `writeStream` instead.
   * - If `content` is too large, use `writeStream` instead.
   *
   * @param filePath Path to a writable file.
   * @param content Content to write to the file.
   *
   * ---
   * @example
   * Actionify.filesystem.write("path/to/file.extension", "Hello, world!");
   */
  public write(filePath: string, content: string) {
    fs.writeFileSync(filePath, content, { encoding: "utf-8" });
  }

  /**
   * @description Create a {@link https://nodejs.org/api/stream.html#writable-streams WritableStream} to a writable file.
   *
   * @param filePath Path to a writable file.
   * @param options Output file {@link https://nodejs.org/api/fs.html#fscreatewritestreampath-options WriteStreamOptions}, with optional gzip `compress`.
   * @returns A {@link https://nodejs.org/api/stream.html#writable-streams WritableStream} to the file.
   *
   * ---
   * @example
   * // Asynchronously write to a file
   * const writeStream = Actionify.filesystem.writeStream("path/to/file.extension");
   * writeStream.write("Hello, world!");
   * writeStream.end();
   *
   * // Asynchronously write to a file and compress it
   * const writeStream = Actionify.filesystem.writeStream("path/to/file.extension", { compress: true });
   * writeStream.write("Hello, world!");
   * writeStream.end();
   */
  public writeStream(
    filePath: string,
    options?: Parameters<typeof fs.createWriteStream>[1] & { compress?: boolean },
  ): stream.Writable {
    const absoluteFilePath = path.resolve(filePath);
    if (FilesystemController.#fileWriters.has(absoluteFilePath)) {
      return FilesystemController.#fileWriters.get(absoluteFilePath)!;
    }
    const shouldCompress = typeof options === "object" && options.compress === true;
    const safeOptions: Parameters<typeof fs.createWriteStream>[1] = {
      ...(typeof options === "object" ? ((({ compress: _, ...rest }) => rest)(options)) : {}),
      encoding: (typeof options === "string")
        ? options
        : (options?.encoding !== undefined ? options.encoding : "utf-8")
      ,
    };
    const simpleWriteStream = fs.createWriteStream(absoluteFilePath, safeOptions);
    const selectedWriteStream = shouldCompress ? zlib.createGzip() : simpleWriteStream;
    if (shouldCompress) {
      selectedWriteStream.pipe(simpleWriteStream);
    }
    FilesystemController.#fileWriters.set(absoluteFilePath, selectedWriteStream);
    selectedWriteStream.on("close", () => {
      FilesystemController.#fileWriters.delete(absoluteFilePath);
    });
    return selectedWriteStream;
  }

  /**
   * @description Append the given content to a writable file.
   *
   * @param filePath Path to a writable file.
   * @param content Content to append to the file.
   *
   * ---
   * @example
   * Actionify.filesystem.append("path/to/file.extension", "Hello, world!");
   */
  public append(filePath: string, content: string) {
    fs.appendFileSync(filePath, content, { encoding: "utf-8" });
  }

  /**
   * @description Create a {@link https://nodejs.org/api/stream.html#writable-streams WritableStream} to an appendable file.
   *
   * @param filePath Path to an appendable file.
   * @param options Output file {@link https://nodejs.org/api/fs.html#fscreatewritestreampath-options WriteStreamOptions}.
   * @returns A {@link https://nodejs.org/api/stream.html#writable-streams WritableStream} to the file.
   *
   * ---
   * @example
   * const appendStream = Actionify.filesystem.appendStream("path/to/file.extension");
   * appendStream.write("Hello, world!");
   * appendStream.end();
   */
  public appendStream(
    filePath: string,
    options?: Parameters<typeof fs.createWriteStream>[1],
  ) {
    const absoluteFilePath = path.resolve(filePath);
    if (FilesystemController.#fileWriters.has(absoluteFilePath)) {
      return FilesystemController.#fileWriters.get(absoluteFilePath)!;
    }
    const safeOptions: Parameters<typeof fs.createWriteStream>[1] = {
      ...(typeof options === "object" ? options : {}),
      encoding: (typeof options === "string")
        ? options
        : (options?.encoding !== undefined ? options.encoding : "utf-8")
      ,
      flags: (typeof options === "object") ? options.flags ?? "a" : "a",
    };
    const appendStream = fs.createWriteStream(absoluteFilePath, safeOptions);
    FilesystemController.#fileWriters.set(absoluteFilePath, appendStream);
    appendStream.on("close", () => {
      FilesystemController.#fileWriters.delete(absoluteFilePath);
    });
    return appendStream;
  }

  /**
   * @description Create a file or directory. An existing file is overwritten
   * with empty content.
   *
   * @param filePath Path to a file or directory.
   * @param options Whether to create a directory, and whether to create missing
   * parent directories too.
   * @throws {TypeError} If `options` is not an object.
   *
   * ---
   * @example
   * // Create a file
   * Actionify.filesystem.create("/path/to/file.extension");
   *
   * // Create a directory
   * Actionify.filesystem.create("/path/to/directory", { isDirectory: true });
   *
   * // Fail if the parent directory is missing
   * Actionify.filesystem.create("/path/to/file.extension", { recursive: false });
   */
  public create(filePath: string, options: FsCreateOptions = {}) {
    if (typeof options !== "object" || options === null) {
      throw new TypeError(`Expected 'options' to be an object, received ${options === null ? "null" : typeof options}.`);
    }
    const { isDirectory = false, recursive = true } = options;
    if (isDirectory) {
      fs.mkdirSync(filePath, { recursive });
      return;
    }
    if (recursive) {
      fs.mkdirSync(path.dirname(filePath), { recursive });
    }
    this.write(filePath, "");
  }

  /**
   * @description Copy a file or directory. When copying a directory onto an
   * existing one, their contents are merged.
   *
   * A directory copy that fails partway, for instance on an existing file, keeps
   * what was already copied.
   *
   * When copying recursively, links are copied as links pointing to the same
   * target; on Windows, links to directories become junctions.
   *
   * @param sourcePath Path to the file or directory to copy.
   * @param destinationPath Path of the copy itself, not of the directory to put
   * it in.
   * @param options Whether to copy recursively, and whether to overwrite
   * existing files.
   * @throws {TypeError} If `options` is not an object.
   *
   * ---
   * @example
   * // Copy a file
   * Actionify.filesystem.copy("/path/to/file.extension", "/path/to/copy.extension");
   *
   * // Copy a directory, replacing existing files
   * Actionify.filesystem.copy("/path/to/directory", "/path/to/copy", { overwrite: true });
   *
   * // Copy a file only if the destination's parent directory exists
   * Actionify.filesystem.copy("/path/to/file.extension", "/path/to/copy.extension", { recursive: false });
   */
  public copy(sourcePath: string, destinationPath: string, options: FsCopyOptions = {}) {
    if (typeof options !== "object" || options === null) {
      throw new TypeError(`Expected 'options' to be an object, received ${options === null ? "null" : typeof options}.`);
    }
    const { recursive = true, overwrite = false } = options;
    if (recursive) {
      this.#copyWithLinks(sourcePath, destinationPath, { force: overwrite, errorOnExist: !overwrite });
      return;
    }
    fs.copyFileSync(sourcePath, destinationPath, overwrite ? 0 : fs.constants.COPYFILE_EXCL);
  }

  /**
   * @description Move or rename a file or directory. When moving a directory
   * onto an existing one, their contents are merged and the source is removed.
   * Conflicts are checked before anything is moved.
   *
   * Moving to another drive or mount copies the source, then deletes it. Links
   * are recreated as links; on Windows, links to directories become junctions.
   *
   * @param sourcePath Path to the file or directory to move.
   * @param destinationPath New path of the file or directory, not of the
   * directory to put it in.
   * @param options Whether to move recursively, and whether to overwrite
   * existing files.
   * @throws {TypeError} If `options` is not an object.
   * @throws {Error} If the destination conflicts with the source.
   *
   * ---
   * @example
   * // Move or rename a file
   * Actionify.filesystem.move("/path/to/file.extension", "/path/to/renamed.extension");
   *
   * // Move a directory, replacing existing files
   * Actionify.filesystem.move("/path/to/directory", "/path/to/destination", { overwrite: true });
   *
   * // Move a file only if the destination's parent directory exists
   * Actionify.filesystem.move("/path/to/file.extension", "/path/to/renamed.extension", { recursive: false });
   */
  public move(sourcePath: string, destinationPath: string, options: FsMoveOptions = {}) {
    if (typeof options !== "object" || options === null) {
      throw new TypeError(`Expected 'options' to be an object, received ${options === null ? "null" : typeof options}.`);
    }
    const { recursive = true, overwrite = false } = options;
    const source = path.resolve(sourcePath);
    const destination = path.resolve(destinationPath);
    if (!recursive && fs.lstatSync(source).isDirectory()) {
      throw new Error(`Cannot move directory '${source}' when 'recursive' is disabled.`);
    }
    const relativeDestination = path.relative(source, destination);
    if (relativeDestination === "") {
      if (source === destination) {
        throw new Error(`Cannot move '${source}' onto itself.`);
      }
      // Case-only rename on a case-insensitive filesystem
      fs.renameSync(source, destination);
      return;
    }
    if (relativeDestination.split(path.sep)[0] !== ".." && !path.isAbsolute(relativeDestination)) {
      throw new Error(`Cannot move '${source}' inside itself.`);
    }
    this.#assertMovable(source, destination, overwrite);
    if (recursive) {
      fs.mkdirSync(path.dirname(destination), { recursive });
    }
    this.#moveEntry(source, destination);
  }

  /**
   * @description Permanently remove a file or directory. A link is removed
   * without touching its target. `delete` is an alias of this method.
   *
   * @param filePath Path to a file or directory.
   * @param options Whether to remove directories with their contents.
   * @throws {TypeError} If `options` is not an object.
   * @throws {Error} If the path does not exist.
   *
   * ---
   * @example
   * // Remove a file
   * Actionify.filesystem.remove("/path/to/file.extension");
   *
   * // Remove a directory and its contents
   * Actionify.filesystem.remove("/path/to/directory");
   *
   * // Remove a directory only if it is empty
   * Actionify.filesystem.remove("/path/to/directory", { recursive: false });
   */
  public remove(filePath: string, options: FsRemoveOptions = {}) {
    if (typeof options !== "object" || options === null) {
      throw new TypeError(`Expected 'options' to be an object, received ${options === null ? "null" : typeof options}.`);
    }
    const { recursive = true } = options;
    // On Linux, a link written as 'link/' or 'link/.' stands for its target,
    // whose contents would be removed
    const trailingSeparators = process.platform === "win32" ? /(?<=[^/\\:])(?:[/\\]+\.?)+$/ : /(?<=[^/])(?:\/+\.?)+$/;
    const trimmedPath = filePath.replace(trailingSeparators, "");
    const isLink = fs.lstatSync(trimmedPath, { throwIfNoEntry: false })?.isSymbolicLink() === true;
    const entryPath = isLink ? trimmedPath : filePath;
    if (!recursive && fs.lstatSync(entryPath).isDirectory()) {
      fs.rmdirSync(entryPath);
      return;
    }
    fs.rmSync(entryPath, { recursive });
  }

  /**
   * @description Alias of `remove`: permanently delete a file or directory.
   *
   * @param filePath Path to a file or directory.
   * @param options Whether to delete directories with their contents.
   * @throws {TypeError} If `options` is not an object.
   * @throws {Error} If the path does not exist.
   *
   * ---
   * @example
   * // Delete a file
   * Actionify.filesystem.delete("/path/to/file.extension");
   *
   * // Delete a directory and its contents
   * Actionify.filesystem.delete("/path/to/directory");
   *
   * // Delete a directory only if it is empty
   * Actionify.filesystem.delete("/path/to/directory", { recursive: false });
   */
  public delete(filePath: string, options: FsRemoveOptions = {}) {
    this.remove(filePath, options);
  }

  /**
   * @description List the files, directories and links of a directory, along
   * with their stats. Links inside the directory are not followed. Each
   * directory comes before its contents, and siblings are sorted by name.
   *
   * The listing fails as a whole if any entry cannot be read, for instance a
   * locked system file at the root of a Windows drive.
   *
   * @param filePath Path to a directory or file. A file is listed on its own.
   * @param options Whether to list the contents of subdirectories too.
   * @returns The {@link https://nodejs.org/api/fs.html#class-fsstats Stats} of
   * each entry, with its absolute `path`.
   * @throws {TypeError} If `options` is not an object.
   * @throws {Error} If the path does not exist, or an entry cannot be read.
   *
   * ---
   * @example
   * // List everything in a directory
   * const entries = Actionify.filesystem.list("/path/to/directory");
   * const filePaths = entries.filter((entry) => entry.isFile()).map((entry) => entry.path);
   *
   * // List only the direct entries of a directory
   * const directEntries = Actionify.filesystem.list("/path/to/directory", { recursive: false });
   *
   * // Get the stats of a file
   * const [ file ] = Actionify.filesystem.list("/path/to/file.extension");
   */
  public list(filePath: string, options: FsListOptions = {}): FsListEntry[] {
    if (typeof options !== "object" || options === null) {
      throw new TypeError(`Expected 'options' to be an object, received ${options === null ? "null" : typeof options}.`);
    }
    const { recursive = true } = options;
    const absolutePath = path.resolve(filePath);
    if (fs.statSync(absolutePath, { throwIfNoEntry: false })?.isDirectory()) {
      return this.#listDirectory(absolutePath, recursive);
    }
    return [ this.#toListEntry(absolutePath) ];
  }

  /**
   * @description Watch a file or directory for changes.
   *
   * @param path The file or directory path to watch.
   * @param callback The callback to call when the file or directory changes.
   * @param options The options to pass to the watcher.
   * @returns A {@link https://nodejs.org/api/fs.html#class-fsfswatcher FSWatcher}
   *
   * ---
   * @example
   * // Watch a file for changes
   * const fileWatcher = Actionify.filesystem.watch("/path/to/file.extension", (event, filename) => {
   *   // The file has changed, do something here...
   * });
   *
   * // Watch a directory for changes
   * const directoryWatcher = Actionify.filesystem.watch("/path/to/directory", (event, filename) => {
   *   // Something in the directory has changed, do something here...
   * });
   */
  public watch(
    path: string,
    callback: fs.WatchListener<string | Buffer> = () => {},
    options: fs.WatchOptions = { encoding: "utf-8", recursive: true },
  ): fs.FSWatcher {
    return fs.watch(path, options, callback);
  }

  /**
   * @description Throw if moving `source` to `destination` would conflict with
   * an existing file or directory.
   */
  #assertMovable(source: string, destination: string, overwrite: boolean) {
    const sourceStats = fs.lstatSync(source);
    const destinationStats = fs.lstatSync(destination, { throwIfNoEntry: false });
    if (destinationStats === undefined) {
      return;
    }
    if (sourceStats.isDirectory() !== destinationStats.isDirectory()) {
      throw new Error(`Cannot move '${source}' onto '${destination}': only one of them is a directory.`);
    }
    if (sourceStats.isDirectory()) {
      for (const name of fs.readdirSync(source)) {
        this.#assertMovable(path.join(source, name), path.join(destination, name), overwrite);
      }
    }
    else if (!overwrite) {
      throw new Error(`Cannot move '${source}': '${destination}' already exists.`);
    }
  }

  /**
   * @description Move an entry already checked by `#assertMovable`, merging it
   * into the destination if that is an existing directory.
   */
  #moveEntry(source: string, destination: string) {
    if (fs.lstatSync(destination, { throwIfNoEntry: false })?.isDirectory()) {
      for (const name of fs.readdirSync(source)) {
        this.#moveEntry(path.join(source, name), path.join(destination, name));
      }
      fs.rmdirSync(source);
      return;
    }
    try {
      fs.renameSync(source, destination);
    }
    catch (error) {
      if ((error as NodeJS.ErrnoException).code !== "EXDEV") {
        throw error;
      }
      this.#copyWithLinks(source, destination, { preserveTimestamps: true });
      fs.rmSync(source, { recursive: true });
    }
  }

  /**
   * @description Recursively copy an entry, recreating its links. `fs.cpSync`
   * alone would turn nested Windows junctions into real directories.
   */
  #copyWithLinks(source: string, destination: string, options: fs.CopySyncOptions) {
    const links: string[] = [];
    fs.cpSync(source, destination, {
      ...options,
      recursive: true,
      filter: (entry) => {
        if (!fs.lstatSync(entry).isSymbolicLink()) {
          return true;
        }
        links.push(entry);
        return false;
      },
    });
    for (const link of links) {
      const linkDestination = path.join(destination, path.relative(source, link));
      // Read before removing, as the destination may be the source itself
      const target = fs.readlinkSync(link);
      const type = fs.statSync(link, { throwIfNoEntry: false })?.isDirectory() ? "junction" : "file";
      if (fs.lstatSync(linkDestination, { throwIfNoEntry: false }) !== undefined) {
        if (options.force === false) {
          throw new Error(`Cannot copy '${link}': '${linkDestination}' already exists.`);
        }
        fs.rmSync(linkDestination);
      }
      fs.mkdirSync(path.dirname(linkDestination), { recursive: true });
      fs.symlinkSync(target, linkDestination, type);
    }
  }

  /**
   * @description List the entries of a directory. Node's own `recursive` option
   * of `fs.readdirSync` requires Node.js 18.17.
   */
  #listDirectory(directoryPath: string, recursive: boolean): FsListEntry[] {
    return fs.readdirSync(directoryPath).sort().flatMap((name) => {
      const entry = this.#toListEntry(path.join(directoryPath, name));
      return (recursive && entry.isDirectory())
        ? [ entry, ...this.#listDirectory(entry.path, recursive) ]
        : [ entry ]
      ;
    });
  }

  /**
   * @description Get the stats of a file, directory or link, along with its path.
   */
  #toListEntry(absolutePath: string): FsListEntry {
    return Object.assign(fs.lstatSync(absolutePath), { path: absolutePath });
  }

  /**
   * @description Customize the default inspect output (with `console.log`) of a
   * class instance.
   */
  public [Symbol.for('nodejs.util.inspect.custom')](depth: number, inspectOptions: object, inspect: Function) {
    return Inspectable.format(this, depth, inspectOptions, inspect);
  }

}
