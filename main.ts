import fs from "node:fs";
import path from "node:path";

const entry = "The lift stopped between floors with a man eating a whole rotisserie chicken, and I stayed to hear how it ends.";
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outputPath = path.join(outputDirectory, "entry.txt");

try {
  fs.mkdirSync(outputDirectory, { recursive: true });
  fs.writeFileSync(outputPath, entry, { encoding: "utf8" });
} catch (error) {
  const detail = error instanceof Error ? error.message : String(error);
  console.error(`Entry output failed (${outputPath}): ${detail}`);
  process.exitCode = 1;
}
