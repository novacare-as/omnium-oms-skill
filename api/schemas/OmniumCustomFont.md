# OmniumCustomFont

A font file of the tenant that templates can use. Omnium writes an @font-face rule for each font to
`customFonts.css` in the template container, and the template editor lists the font.

**Fields:**

- `fontFamily`: string, nullable — The CSS font family, for example `'Open Sans', sans-serif`. The @font-face rule uses the first name in the list.
- `path`: string, nullable — The path of the font file in the template container. The file must be .woff2, .woff, .ttf, .otf or .eot; Omnium skips a font with another file type.
