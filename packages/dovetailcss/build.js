import { bundle, browserslistToTargets } from 'lightningcss';
import browserslist from 'browserslist';
import { mkdirSync, watch } from 'node:fs';
import { basename, relative } from 'node:path';

// Always run relative to this package, whatever directory the script was launched from
process.chdir(import.meta.dir);

const ENTRY = 'src/index.css';      // the file that @imports everything else
const OUT_DIR = 'dist';
const NAME = 'dovetailcss';
const targets = browserslistToTargets(browserslist());

// lightningcss emits `"sourceRoot": null`
function fixMap(map) {
  const json = JSON.parse(map.toString());
  delete json.sourceRoot;
  json.sources = json.sources.map((s) => relative(OUT_DIR, s));
  return JSON.stringify(json);
}

async function build() {
  mkdirSync(OUT_DIR, { recursive: true });

  for (const minify of [false, true]) {
    const file = `${NAME}${minify ? '.min' : ''}.css`;
    const { code, map } = bundle({ filename: ENTRY, minify, sourceMap: true, targets });

    await Bun.write(
      `${OUT_DIR}/${file}`,
      code + `\n/*# sourceMappingURL=${basename(file)}.map */`
    );
    await Bun.write(`${OUT_DIR}/${file}.map`, fixMap(map));
    console.log(`built ${OUT_DIR}/${file} (${(code.length / 1024).toFixed(1)} KB)`);
  }
}

await build();

if (process.argv.includes('--watch')) {
  let timer;
  watch('src', { recursive: true }, () => {
    clearTimeout(timer);
    timer = setTimeout(() => build().catch((e) => console.error(e.message)), 50);
  });
  console.log('watching src/ ...');
}
