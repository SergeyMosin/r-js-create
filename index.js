#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { createInterface } from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const pkgJson = JSON.parse(fs.readFileSync(path.join(__dirname, 'package.json'), 'utf-8'));

const HELP_TEXT = `
Usage: npm create @rjs-dev [project-name] [options]

Options:
  -n, --nginx        Setup and use nginx(docker) instead of vite
  -h, --help         Show this help message
  -v, --version      Show package version

Examples:
  npm create @rjs-dev
  npm create @rjs-dev my-app
  npm create @rjs-dev my-app -- --nginx
`;

async function main() {

    const args = process.argv.slice(2).filter((arg) => arg !== '--');

    let parsed;
    try {
        parsed = parseArgs({
            args,
            allowPositionals: true,
            options: {
                nginx: { type: 'boolean', short: 'n' },
                help: { type: 'boolean' },
                version: { type: 'boolean' },
            },
        });
    } catch (err) {
        console.error(`Error: ${/** @type {Error} */ (err).message}\nRun with --help for usage information.`);
        process.exit(1);
    }

    const { values, positionals } = parsed;

    // Handle --help / -h
    if (values.help) {
        console.log(HELP_TEXT.trim());
        process.exit(0);
    }

    // Handle --version / -v
    if (values.version) {
        console.log(pkgJson.version);
        process.exit(0);
    }

    console.log(`\nCreate @rjs-dev App (v${pkgJson.version})\n`);

    const rl = createInterface({ input, output });

    try {
        let projectDir = positionals[0];
        if (!projectDir) {
            const answer = await rl.question('Project directory name (my-rjs-app): ');
            projectDir = answer.trim() || 'my-rjs-app';
        }

        const template = values.nginx ? 'nginx' : 'vite';

        if (template === 'nginx') {

            const answer = await rl.question(
                `Download latest r-js version from GitHub ? (y/N): `
            );

            if (answer.trim().toLowerCase() !== 'y') {
                console.log('r-js project create canceled.');
                process.exit(0)
            }
        }

        rl.close();

        const targetPath = path.resolve(process.cwd(), projectDir);
        if (fs.existsSync(targetPath) && fs.readdirSync(targetPath).length > 0) {
            console.error(`\nError: Directory "${projectDir}" already exists and is not empty.`);
            process.exit(1);
        }

        const templatePath = path.join(__dirname, 'templates', template);
        if (!fs.existsSync(templatePath)) {
            console.error(`\nError: Template "${template}" not found.`);
            process.exit(1);
        }

        console.log('Copying templates...');

        fs.cpSync(templatePath, targetPath, { recursive: true });

        // Update package.json name
        const targetPkgPath = path.join(targetPath, 'package.json');
        if (fs.existsSync(targetPkgPath)) {
            const targetPkg = JSON.parse(fs.readFileSync(targetPkgPath, 'utf-8'));
            targetPkg.name = path.basename(targetPath);
            fs.writeFileSync(targetPkgPath, JSON.stringify(targetPkg, null, 2) + '\n');
        }

        if (template === 'nginx') {

            console.log(`Fetching files...`);

            const baseUrl = 'https://raw.githubusercontent.com/SergeyMosin/r-js/v0.14.1/dist'

            const fd = [{
                fileName: 'r.alt.min.mjs',
                dir: path.resolve(targetPath, 'html', 'js')
            }, {
                fileName: 'r.d.ts',
                dir: targetPath
            }]

            for (let i = 0; i < fd.length; i++) {
                const fileRes = await fetch(baseUrl + '/' + fd[i].fileName);
                if (!fileRes.ok) {
                    throw new Error(`HTTP error! Status: ${fileRes.status}`);
                }

                const buffer = Buffer.from(await fileRes.arrayBuffer());
                fs.writeFileSync(path.join(fd[i].dir, fd[i].fileName), buffer);

                console.log(`${fd[i].fileName} fetch OK`);
            }
        }

        console.log(`\nDone! Created ${projectDir} using template "${template}".\n`);
        console.log('Next steps:');
        console.log(`  cd ${projectDir}`);

        if (template === 'vite') {
            const pm = detectPackageManager();
            console.log(`  ${pm} install`);
            console.log(`  ${pm} run dev`);
            console.log('');
        } else {
            console.log(`  docker compose up -d`);
            console.log(`  Local URL; http://localhost:8080`);
            console.log(`  See README.md for more options`);
            console.log('');
        }
    } catch (err) {
        rl.close();
        console.error('\nError:', err instanceof Error ? err.message : 'Unknown error');
        process.exit(1);
    }
}

function detectPackageManager() {
    const userAgent = process.env.npm_config_user_agent || '';
    if (userAgent.startsWith('pnpm')) return 'pnpm';
    if (userAgent.startsWith('yarn')) return 'yarn';
    if (userAgent.startsWith('bun')) return 'bun';
    return 'npm';
}

main();
