# Credits & Asset Attributions

- **Audio:** 100% procedurally synthesized at runtime using the Web Audio API (`src/client/audio/AudioEngine.ts`). Zero external audio files are used.
- **Player body model:** `public/models/cricketer.glb` is converted (FBX -> GLB, animations and textures stripped) from **"Animated Human" by Quaternius**, released under **CC0 1.0 Universal (public domain)**. Source: https://opengameart.org/content/animated-human-low-poly (also https://quaternius.com). Kit colours, skin tones, helmet, pads, gloves, shoes, cap and bat are added procedurally in code; all poses/animations are original (`src/client/animation/`).
- **Other 3D models & textures:** procedurally generated at runtime using Three.js geometries and HTML5 Canvas2D (`src/client/engine/StadiumBuilder.ts`, `src/client/animation/HumanRig.ts`). No copyrighted textures or models are used. Brand names on boards are fictional.
- **Libraries:** Three.js (MIT), Express (MIT), ws (MIT), bcryptjs (MIT), jsonwebtoken (MIT), @google-cloud/firestore (Apache-2.0), Vite (MIT), Vitest (MIT).
