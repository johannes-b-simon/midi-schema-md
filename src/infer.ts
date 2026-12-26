const src = process.env.MIDI_NDJSON ?? '{"track":1,"vel":90}';
const rows = src.split("\n").filter(Boolean);
process.stdout.write("| field | type |\n| --- | --- |\n");
for (const line of rows) {
  const obj = JSON.parse(line) as Record<string, unknown>;
  for (const [k, v] of Object.entries(obj)) {
    process.stdout.write(`| ${k} | ${typeof v} |\n`);
  }
}