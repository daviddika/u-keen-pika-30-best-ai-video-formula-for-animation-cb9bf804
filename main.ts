import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The MILO FORMULA: a repeatable AI animation recipe (997 characters).
// Writes it to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Self-checks the 1..1000 character gate before writing, so a bad edit
// fails loudly instead of producing an invalid entry.
const ENTRY = `MILO FORMULA - repeatable AI animation.

TEMPLATE: "[CHARACTER] + [ACTION] + [SETTING], Pixar-style 3D, soft warm light 3200K, [CAMERA], motion 0.35, seed 424242, 9:16, 24fps, 1080x1920, CFG 7."

CHARACTER: one sheet verbatim every scene: "Milo, small orange tabby, big green eyes, blue knitted scarf." Seed 424242 + ref milo_ref.png (IP-Adapter 0.7).

SOUND: one voice per character: Milo's warm meow, ElevenLabs "Warm Cat", stability 0.5. Rain -18dB, piano 72BPM, music -6dB under meows; Resolve mix, -14 LUFS.

WORKFLOW: lock sheet+seed+ref; storyboard; stills (Midjourney v6); animate (Runway Gen-4, 5s/scene); voice+SFX (ElevenLabs); edit (Resolve); QC eyes/scarf/seed.

SCENES: 1) Milo walks alone in rain, lantern unlit - rain+piano only. 2) Lantern lights warm gold, rain turns to sparkles - chime, piano swells. 3) Milo shares light with friends under one big umbrella - meows+soft chorus.

CONSISTENCY: carry sheet, seed, ref, voice, LUT, light every scene; change only the action line.
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
if (ENTRY.length < 1 || ENTRY.length > 1000) {
  throw new Error(`entry length ${ENTRY.length} is outside the 1..1000 gate`);
}
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
