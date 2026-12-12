# OmniumCompressionOptions

Compression settings for images that Omnium converts to another format.

**Fields:**

- `quality`: integer (int32), nullable — The image quality from 0 to 100 for `jpg` and `webp`. For `png`, the value sets the compression level. Empty means the default of the format, which is 75 for `webp`.
