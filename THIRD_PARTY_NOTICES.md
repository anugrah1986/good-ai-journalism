# Third-Party Notices & Non-Code Licenses

While the original source code of **AI for Good Journalism** is licensed under the [GNU General Public License v3.0 or later](./LICENSE) (`GPL-3.0-or-later`), this repository also includes non-code materials, brand assets, and third-party components subject to their own licenses and terms.

---

## 1. Content & Open Education Resources (OER)

Unless stated otherwise on a specific document, editorial text and Open Education Resources stored under `public/resources/` are licensed under the **Creative Commons Attribution-ShareAlike 4.0 International License (`CC BY-SA 4.0`)**:

- Full license text: <https://creativecommons.org/licenses/by-sa/4.0/legalcode>

---

## 2. Trademarks, Logos & Partner Marks

The GNU GPL v3.0 license covers the **source code only** and does **not** grant permission to use the trade names, trademarks, service marks, or logos of the project or its consortium partners, except as required for reasonable and customary use in describing the origin of the work.

This includes (without limitation):

- `public/logo.png`, `src/assets/logo.png`, `src/assets/logo-opt.webp`, and favicon assets in `public/`
- The names **AI for Good Journalism**, **The Good AI!**, **Konsorsium Good AI**, **Icebauhaus**, **Labtek Indie**, and **BandungBergerak**

If you fork or redeploy this software, please replace the branding assets and site metadata so your deployment does not imply official endorsement by Konsorsium Good AI or its partners.

---

## 3. UI Primitives

Reusable UI components under `src/components/ui/` are adapted from [shadcn/ui](https://ui.shadcn.com/) (licensed under the **MIT License**) on top of [Radix UI](https://www.radix-ui.com/) primitives (licensed under the **MIT License**).

---

## 4. Notable Non-Permissive Dependencies

Most npm dependencies in this project use permissive GPLv3-compatible licenses (`MIT`, `ISC`, `Apache-2.0`, `BSD-2-Clause`, `BSD-3-Clause`, `0BSD`, `Unlicense`, `Python-2.0`). The following installed dependencies carry copyleft, font, or attribution licenses that remain compatible with `GPL-3.0-or-later`:

| Package | License | Usage |
| :--- | :--- | :--- |
| `@fontsource-variable/montserrat` | `OFL-1.1` | Self-hosted Montserrat variable font (see full license text below) |
| `@img/sharp-libvips-*` | `LGPL-3.0-or-later` | Native image processing library (via `sharp`) |
| `@img/sharp-wasm32` | `Apache-2.0 AND LGPL-3.0-or-later AND MIT` | Optional WebAssembly runtime for `sharp` |
| `lightningcss` (and platform binaries) | `MPL-2.0` | CSS parser/minifier used during build |
| `caniuse-lite` | `CC-BY-4.0` | Browser compatibility dataset used by build tooling |

Refer to `package-lock.json` and each package's directory in `node_modules/` for complete copyright notices and license texts of all transitive dependencies.

---

## 5. Font License: Montserrat (`public/fonts/montserrat-latin-wght-normal.woff2` & `@fontsource-variable/montserrat`)

```text
Copyright 2011 The Montserrat Project Authors (https://github.com/JulietaUla/Montserrat)
Montserrat-Italic[wght].ttf: Copyright 2011 The Montserrat Project Authors (https://github.com/JulietaUla/Montserrat)

This Font Software is licensed under the SIL Open Font License, Version 1.1.
This license is copied below, and is also available with a FAQ at:
http://scripts.sil.org/OFL


-----------------------------------------------------------
SIL OPEN FONT LICENSE Version 1.1 - 26 February 2007
-----------------------------------------------------------

PREAMBLE
The goals of the Open Font License (OFL) are to stimulate worldwide
development of collaborative font projects, to support the font creation
efforts of academic and linguistic communities, and to provide a free and
open framework in which fonts may be shared and improved in partnership
with others.

The OFL allows the licensed fonts to be used, studied, modified and
redistributed freely as long as they are not sold by themselves. The
fonts, including any derivative works, can be bundled, embedded,
redistributed and/or sold with any software provided that any reserved
names are not used by derivative works. The fonts and derivatives,
however, cannot be released under any other type of license. The
requirement for fonts to remain under this license does not apply
to any document created using the fonts or their derivatives.

DEFINITIONS
"Font Software" refers to the set of files released by the Copyright
Holder(s) under this license and clearly marked as such. This may
include source files, build scripts and documentation.

"Reserved Font Name" refers to any names specified as such after the
copyright statement(s).

"Original Version" refers to the collection of Font Software components as
distributed by the Copyright Holder(s).

"Modified Version" refers to any derivative made by adding to, deleting,
or substituting -- in part or in whole -- any of the components of the
Original Version, by changing formats or by porting the Font Software to a
new environment.

"Author" refers to any designer, engineer, programmer, technical
writer or other person who contributed to the Font Software.

PERMISSION & CONDITIONS
Permission is hereby granted, free of charge, to any person obtaining
a copy of the Font Software, to use, study, copy, merge, embed, modify,
redistribute, and sell modified and unmodified copies of the Font
Software, subject to the following conditions:

1) Neither the Font Software nor any of its individual components,
in Original or Modified Versions, may be sold by itself.

2) Original or Modified Versions of the Font Software may be bundled,
redistributed and/or sold with any software, provided that each copy
contains the above copyright notice and this license. These can be
included either as stand-alone text files, human-readable headers or
in the appropriate machine-readable metadata fields within text or
binary files as long as those fields can be easily viewed by the user.

3) No Modified Version of the Font Software may use the Reserved Font
Name(s) unless explicit written permission is granted by the corresponding
Copyright Holder. This restriction only applies to the primary font name as
presented to the users.

4) The name(s) of the Copyright Holder(s) or the Author(s) of the Font
Software shall not be used to promote, endorse or advertise any
Modified Version, except to acknowledge the contribution(s) of the
Copyright Holder(s) and the Author(s) or with their explicit written
permission.

5) The Font Software, modified or unmodified, in part or in whole,
must be distributed entirely under this license, and must not be
distributed under any other license. The requirement for fonts to
remain under this license does not apply to any document created
using the fonts or their derivatives.

TERMINATION
This license becomes null and void if any of the above conditions are
not met.

DISCLAIMER
THE FONT SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT
OF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL THE
COPYRIGHT HOLDER BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
INCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL
DAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
FROM, OUT OF OR IN CONNECTION WITH THE USE OR INABILITY TO USE THE
FONT SOFTWARE OR THE USE OR OTHER DEALINGS IN THE FONT SOFTWARE.
```
