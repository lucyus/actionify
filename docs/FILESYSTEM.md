[← Home](../README.md#features)

# Filesystem Manager

> The Filesystem Manager simplifies file and directory operations, allowing you to create, read, write, and delete files effortlessly. With built-in verification tools, you can also check file existence, permissions, and executability for reliable automation.

## 1. File interaction

### 1.1. Create a file or directory

```js
const { Actionify } = require("@lucyus/actionify");

// Create a file
Actionify.filesystem.create("/path/to/file.extension");

// Create a directory
Actionify.filesystem.create("/path/to/directory", { isDirectory: true });

// Fail if the parent directory is missing
Actionify.filesystem.create("/path/to/file.extension", { recursive: false });
```

> Note: missing parent directories are created by default, and creating a directory that already exists does nothing. Set `recursive` to `false` to throw an error in both cases instead. An existing file is overwritten with empty content.

### 1.2. Read a file

```js
const { Actionify } = require("@lucyus/actionify");

// Synchronously read a file
const fileContent = Actionify.filesystem.read("path/to/file.extension");

// Asynchronously read a file
const readStream = Actionify.filesystem.readStream("path/to/file.extension");
readStream.on("data", (fileChunk) => console.log(fileChunk));
```

> See also: [ReadStream](https://nodejs.org/api/stream.html#readable-streams)

### 1.3. Write to a file

```js
const { Actionify } = require("@lucyus/actionify");

// Synchronously write to a file
Actionify.filesystem.write("path/to/file.extension", "Hello, world!");

// Asynchronously write to a file
const writeStream = Actionify.filesystem.writeStream("path/to/file.extension");
writeStream.write("Hello, world!");
writeStream.end();

// Asynchronously write to a file and compress it
const writeStream = Actionify.filesystem.writeStream("path/to/file.extension", { compress: true });
writeStream.write("Hello, world!");
writeStream.end();
```

> See also: [WriteStream](https://nodejs.org/api/stream.html#writable-streams)

### 1.4. Append to a file

```js
const { Actionify } = require("@lucyus/actionify");

// Synchronously append to a file
Actionify.filesystem.append("path/to/file.extension", "Hello, world!");

// Asynchronously append to a file
const appendStream = Actionify.filesystem.appendStream("path/to/file.extension");
appendStream.write("Hello, world!");
appendStream.end();
```

> See also: [WriteStream](https://nodejs.org/api/stream.html#writable-streams)

### 1.5. Remove a file or directory

```js
const { Actionify } = require("@lucyus/actionify");

// Remove a file
Actionify.filesystem.remove("/path/to/file.extension");

// Remove a directory and its contents
Actionify.filesystem.remove("/path/to/directory");

// Remove a directory only if it is empty
Actionify.filesystem.remove("/path/to/directory", { recursive: false });

// `delete` is an alias of `remove` and accepts the same options
Actionify.filesystem.delete("/path/to/file.extension");
```

> Note: removal is permanent. By default, a directory is removed with all its contents; set `recursive` to `false` to throw an error instead if it isn't empty. A link is removed without touching its target, and removing a path that doesn't exist throws an error.

### 1.6. Watch a file or directory

```js
const { Actionify } = require("@lucyus/actionify");

// Watch for file changes
const fileWatcher = Actionify.filesystem.watch("/path/to/file.extension", (event, filename) => {
  // The file has changed, do something here...
});

// Watch for changes inside a directory
const directoryWatcher = Actionify.filesystem.watch("/path/to/directory", (event, filename) => {
  // Something in the directory has changed, do something here...
});
```

> Hint: `Actionify.filesystem.watch()` can be used as a hot reloader when combined with [Actionify.restart()](./LIFECYCLE.md#22-restart)

> See also: [FSWatcher](https://nodejs.org/docs/latest/api/fs.html#class-fsfswatcher)

### 1.7. Copy a file or directory

```js
const { Actionify } = require("@lucyus/actionify");

// Copy a file
Actionify.filesystem.copy("/path/to/file.extension", "/path/to/copy.extension");

// Copy a directory and its contents, replacing existing files
Actionify.filesystem.copy("/path/to/directory", "/path/to/copy", { overwrite: true });

// Copy a file only if the destination's parent directory exists
Actionify.filesystem.copy("/path/to/file.extension", "/path/to/copy.extension", { recursive: false });
```

> Note: the destination is the path of the copy itself, not of the directory to put it in. By default, directories are copied with their contents (merged into the destination if it already exists), missing parent directories are created, and copying onto an existing file throws an error. A directory copy that fails partway keeps what was already copied. When copying recursively, links are copied as links pointing to the same target, so editing through a copied link changes the original; on Windows, links to directories become junctions.

### 1.8. Move or rename a file or directory

```js
const { Actionify } = require("@lucyus/actionify");

// Move or rename a file
Actionify.filesystem.move("/path/to/file.extension", "/path/to/renamed.extension");

// Move a directory, replacing existing files
Actionify.filesystem.move("/path/to/directory", "/path/to/destination", { overwrite: true });

// Move a file only if the destination's parent directory exists
Actionify.filesystem.move("/path/to/file.extension", "/path/to/renamed.extension", { recursive: false });
```

> Note: the destination is the new path of the file or directory, not of the directory to put it in. By default, missing parent directories are created, moving onto an existing file throws an error, and moving a directory onto an existing one merges their contents. Conflicts are checked before anything is moved.

> Note: moving to another drive or mount copies the source, then deletes it, which is slower and not atomic. Links are recreated as links; on Windows, links to directories become junctions.

### 1.9. List a directory or file

```js
const { Actionify } = require("@lucyus/actionify");

// List everything in a directory
const entries = Actionify.filesystem.list("/path/to/directory");
const filePaths = entries.filter((entry) => entry.isFile()).map((entry) => entry.path);

// List only the direct entries of a directory
const directEntries = Actionify.filesystem.list("/path/to/directory", { recursive: false });

// Get the stats of a file
const [ file ] = Actionify.filesystem.list("/path/to/file.extension");
console.log(file.size, file.mtime);
```

> Note: each entry is the [Stats](https://nodejs.org/api/fs.html#class-fsstats) of a file, directory or link, with its absolute `path`. Links inside the directory are listed but not followed. Each directory comes before its contents, and siblings are sorted by name.

> Note: the listing fails as a whole if any entry cannot be read, for instance a locked system file at the root of a Windows drive, or a protected subdirectory.


## 2. File Verification

### 2.1. Check if a file exists

```js
const { Actionify } = require("@lucyus/actionify");

const exists = Actionify.filesystem.exists("path/to/file.extension");
```

### 2.2. Check if a file is readable

```js
const { Actionify } = require("@lucyus/actionify");

const isReadable = Actionify.filesystem.canRead("path/to/file.extension");
```

### 2.3. Check if a file is writable

```js
const { Actionify } = require("@lucyus/actionify");

const isWritable = Actionify.filesystem.canWrite("path/to/file.extension");
```

### 2.4. Check if a file is executable

```js
const { Actionify } = require("@lucyus/actionify");

const isExecutable = Actionify.filesystem.canExecute("path/to/file.extension");
```

### 2.5. Check if a file is compressed

```js
const { Actionify } = require("@lucyus/actionify");

const isCompressed = Actionify.filesystem.isCompressed("path/to/file.extension");
```

---

[← Home](../README.md#features)
