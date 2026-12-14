# Open-source references and licenses

## Three.js
https://github.com/mrdoob/three.js
MIT. Vendored modules retain their headers; full license: vendor/LICENSE. MeshSurfaceSampler and bloom post-processing follow the official examples.

## Nungyeol
https://github.com/2lazzzy/nungyeol
The reindeer head sampling in shapes.js is adapted from src/deer-star.ts.

MIT License

Copyright (c) 2026 2lazzzy

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.


## Design references (no source copied)
- Grand Luxury Tree: https://github.com/Timo8848/gesture-Christmas_tree-3d_with_photo (515 stars at lookup)
- Gesture Christmas Tree: https://github.com/fuguther/gesture-christmas-tree-2 (86 stars at lookup)

These projects informed restrained gold color, layered particles, bloom and scatter interaction. Their repositories do not contain reusable reindeer or sleigh models. The tree, sleigh geometry, gift geometry, motion shaders and interface here are original.


## Quaternius — Ultimate Animated Animals (full-body Deer)

Author: Quaternius. License: CC0 1.0 public domain.
Official pack and license confirmation: https://quaternius.com/packs/ultimateanimatedanimals.html
License: https://creativecommons.org/publicdomain/zero/1.0/
Source model mirror: https://github.com/benjaminpjones/catch-the-animal/blob/main/models/glTF/Deer.gltf

`assets/deer-surface.bin` contains surface samples derived from the full-body Deer glTF. The sampled model retains torso, neck, muzzle, ears, eyes, four legs and hooves. The antlers, reins, harness lights and carriage composition are original additions. The prior Nungyeol head-only sampler has been removed from active code; its earlier attribution above is retained for provenance.

The dog is derived solely from the user-supplied photograph and processed locally. The page renders a gold particle relief, no photo texture. No third-party dog model or commercial model was used.

## User-supplied corgi and butterfly beadwork

The corgi and butterfly particle reliefs are derived from the user's additional beadwork photograph, masked and sampled locally. The photograph's background, keyrings, chain and watermark are not rendered. The app loads particle coordinates and warm-gold colors from `assets/corgi-charm-particles.bin` and `assets/butterfly-charm-particles.bin`; it does not display the photograph as a texture. The wing motion and particle transitions are original code.

## User-supplied man holding an umbrella

The final portrait and umbrella are sampled locally from the user's full-body photograph. The checkerboard background is removed; the app renders coordinates and champagne-gold light values from `assets/male-umbrella-particles.bin`, with no photographic texture. The companion is aligned to the woman's sampled ground line and scaled to stand approximately one head taller. The final shared-nebula transformation, particle blessing and surrounding stardust are original code.


## fflate 0.8.2

Copyright (c) 2023 Arjun Barrett. MIT License. Used to decode gzip-compressed, quantized particle data. Source: https://github.com/101arrowz/fflate . Full license: [vendor/FFLATE-LICENSE.txt](./vendor/FFLATE-LICENSE.txt).
