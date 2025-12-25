#!/usr/bin/env node
import fs from 'fs';
import path from 'path';

const command = process.argv[2];
const args = process.argv.slice(3);

const SOURCE_FILE = 'cli-prettify-original.js';

function listModules() {
    console.log(`Scanning ${SOURCE_FILE} for modules...`);
    const content = fs.readFileSync(SOURCE_FILE, 'utf8');
    const lines = content.split('\n');
    const modulePattern = /var (\w+) = O\(\(\) => \{/;

    lines.forEach((line, index) => {
        const match = line.match(modulePattern);
        if (match) {
            console.log(`Line ${index + 1}: Module ${match[1]}`);
        }
    });
}

function extractRange(start, end, target) {
    console.log(`Extracting lines ${start}-${end} to ${target}...`);
    const content = fs.readFileSync(SOURCE_FILE, 'utf8');
    const lines = content.split('\n');
    const extracted = lines.slice(start - 1, end).join('\n');
    fs.writeFileSync(target, extracted);
    console.log('Extraction complete.');
}

function search(pattern) {
    console.log(`Searching for pattern: ${pattern}`);
    const content = fs.readFileSync(SOURCE_FILE, 'utf8');
    const lines = content.split('\n');
    const regex = new RegExp(pattern);

    lines.forEach((line, index) => {
        if (regex.test(line)) {
            console.log(`Line ${index + 1}: ${line.trim().substring(0, 100)}...`);
        }
    });
}

function massExtract() {
    console.log(`Mass extracting from ${SOURCE_FILE}...`);
    const content = fs.readFileSync(SOURCE_FILE, 'utf8');
    const lines = content.split('\n');

    // 1. Extract Header (Intro + Boilerplate)
    // We'll take lines 1 to the first module definition
    const firstModuleIndex = lines.findIndex(l => l.includes('= O(() => {'));
    const header = lines.slice(0, firstModuleIndex).join('\n');
    fs.writeFileSync('modules/_infra.js', header);
    console.log(`Extracted infra to modules/_infra.js (${firstModuleIndex} lines)`);

    // 2. Extract Modules
    let moduleCount = 0;
    let currentModule = null;
    let currentBuffer = [];
    let braceCount = 0;

    for (let i = firstModuleIndex; i < lines.length; i++) {
        const line = lines[i];

        // Match start of module: var name = O(() => {
        const startMatch = line.match(/^var (\w+) = O\(\(\) => \{/);

        if (startMatch && braceCount === 0) {
            // Save previous module if it exists (though O blocks should be discrete)
            if (currentModule) {
                fs.writeFileSync(`modules/mod_${currentModule}.js`, currentBuffer.join('\n'));
                moduleCount++;
            }
            currentModule = startMatch[1];
            currentBuffer = [line];
            braceCount = (line.match(/\{/g) || []).length - (line.match(/\}/g) || []).length;
            continue;
        }

        if (currentModule) {
            currentBuffer.push(line);
            braceCount += (line.match(/\{/g) || []).length - (line.match(/\}/g) || []).length;

            if (braceCount === 0 && line.trim().endsWith('});')) {
                fs.writeFileSync(`modules/mod_${currentModule}.js`, currentBuffer.join('\n'));
                moduleCount++;
                currentModule = null;
                currentBuffer = [];
            }
        } else {
            // Lines between modules? We'll call them "leaked" or just "etc"
            // For now, let's just log them if they look significant
            if (line.trim().length > 0 && !line.startsWith('var ') && !line.startsWith('function ')) {
                // console.log(`Skipping line ${i+1}: ${line.trim().substring(0, 50)}`);
            }
        }
    }
    console.log(`Extracted ${moduleCount} modules.`);

    // 3. Extract Footer (Entry point)
    const footerStart = lines.findIndex(l => l.includes('async function ZV7()'));
    const footer = lines.slice(footerStart).join('\n');
    fs.writeFileSync('modules/_entry.js', footer);
    console.log(`Extracted entry point to modules/_entry.js`);

    // 4. Generate Rebuilt CLI
    const moduleFiles = fs.readdirSync('modules').filter(f => f.startsWith('mod_'));
    // We need to sort them numerically by order of extraction if we want to be safe,
    // but the current massExtract doesn't track order in filename.
    // Let's re-run massExtract but with index in filename.
}

function massExtractWithIndex() {
    console.log(`Mass extracting from ${SOURCE_FILE} with indexed names...`);
    const content = fs.readFileSync(SOURCE_FILE, 'utf8');
    const lines = content.split('\n');

    if (!fs.existsSync('modules')) fs.mkdirSync('modules');

    const firstModuleIndex = lines.findIndex(l => l.includes('= O(() => {'));
    const header = lines.slice(0, firstModuleIndex).join('\n');
    fs.writeFileSync('modules/000000_infra.js', header);

    let fileCount = 1;
    let currentBuffer = [];
    let moduleOrder = [];

    const footerStart = lines.findIndex(l => l.includes('async function ZV7()'));

    function saveBuffer(prefix) {
        if (currentBuffer.length === 0) return;
        const fileName = `${String(fileCount).padStart(6, '0')}_${prefix}.js`;
        fs.writeFileSync(`modules/${fileName}`, currentBuffer.join('\n'));
        moduleOrder.push(fileName);
        fileCount++;
        currentBuffer = [];
    }

    for (let i = firstModuleIndex; i < footerStart; i++) {
        const line = lines[i];

        // Trigger patterns for starting a new file
        const isModuleStart = line.match(/^var \w+ = [OU]\(/);
        const isFuncStart = line.match(/^function \w+\(/);
        const isClassStart = line.match(/^class \w+/);
        const isVarStart = line.match(/^(var|let|const) \w+ = /) && !line.includes(' = [OU](');

        if (isModuleStart || isFuncStart || isClassStart) {
            saveBuffer('etc');

            const nameMatch = line.match(/ ([\w\$]+)/);
            const name = nameMatch ? nameMatch[1] : 'anon';
            currentBuffer.push(line);
            saveBuffer(name); // Immediate save for modules/functions to keep them separate
            continue;
        }

        currentBuffer.push(line);

        // If buffer gets too big (e.g. 500 lines), split it anyway
        if (currentBuffer.length >= 500) {
            saveBuffer('chunk');
        }
    }

    saveBuffer('tail');

    const footer = lines.slice(footerStart).join('\n');
    fs.writeFileSync('modules/zzzzzz_entry.js', footer);

    // Generate rebuilt-cli.mjs
    console.log("Generating rebuilt-cli.mjs...");
    const manifest = [
        'modules/000000_infra.js',
        ...moduleOrder.map(m => `modules/${m}`),
        'modules/zzzzzz_entry.js'
    ];

    const rebuiltContent = manifest.map(f => fs.readFileSync(f, 'utf8')).join('\n');
    fs.writeFileSync('rebuilt-cli.mjs', rebuiltContent);
    console.log(`Rebuilt CLI generated with ${fileCount} pieces.`);
}

function pack() {
    console.log("Packing modules into rebuilt-cli.mjs (recursive)...");

    function getFiles(dir) {
        let results = [];
        const list = fs.readdirSync(dir);
        list.forEach(file => {
            file = path.join(dir, file);
            const stat = fs.statSync(file);
            if (stat && stat.isDirectory()) {
                results = results.concat(getFiles(file));
            } else {
                if (file.endsWith('.js')) results.push(file);
            }
        });
        return results;
    }

    const allFiles = getFiles('modules');
    // Sort by filename part, ensuring 000000_... comes first and zzzzzz_... comes last
    const sortedFiles = allFiles.sort((a, b) => {
        const baseA = path.basename(a);
        const baseB = path.basename(b);
        return baseA.localeCompare(baseB);
    });

    // Validate critical files exist somewhere in the tree
    const basenames = sortedFiles.map(f => path.basename(f));
    if (!basenames.some(f => f.startsWith('000000_')) || !basenames.some(f => f.includes('entry'))) {
        console.error("Error: Critical modules missing from modules/ directory tree.");
        console.error("Found basenames start:", basenames.slice(0, 5));
        console.error("Found basenames end:", basenames.slice(-5));
        process.exit(1);
    }

    const rebuiltContent = sortedFiles.map(f => fs.readFileSync(f, 'utf8')).join('\n');
    fs.writeFileSync('rebuilt-cli.mjs', rebuiltContent);
    console.log(`Rebuilt CLI packed with ${sortedFiles.length} pieces.`);
}

switch (command) {
    case 'list-modules':
        listModules();
        break;
    case 'extract-range':
        extractRange(parseInt(args[0]), parseInt(args[1]), args[2]);
        break;
    case 'search':
        search(args[0]);
        break;
    case 'mass-extract':
        massExtractWithIndex();
        break;
    case 'pack':
        pack();
        break;
    default:
        console.log('Usage:');
        console.log('  node decompose.js list-modules');
        console.log('  node decompose.js extract-range <start> <end> <target>');
        console.log('  node decompose.js search <pattern>');
        console.log('  node decompose.js mass-extract');
        console.log('  node decompose.js pack');
}
