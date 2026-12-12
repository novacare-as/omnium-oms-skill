# OmniumFileTypeOptions

An image format that users can convert product images to when they upload or edit them.

**Fields:**

- `fileType`: string, nullable — The image format: `jpg`, `png`, `gif`, `bmp`, `tga`, `webp` or `tiff`.
- `compressionOptions`: [`OmniumCompressionOptions`](OmniumCompressionOptions.md)
- `isDefault`: boolean — The image editor preselects this format. Only one format is the default.
