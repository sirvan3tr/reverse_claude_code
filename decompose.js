#!/usr/bin/env node
import fs from 'fs';
import path from 'path';
import { parse } from '@babel/parser';

const command = process.argv[2];
const args = process.argv.slice(3);

const SOURCE_FILE = 'cli-prettify-original.js';
const STATUS_FILE = 'DEOBFUSCATION_STATUS.md';
const ENTRY_FUNCTION_NAME = 'ZV7';
const MANIFEST_FILE = 'modules/manifest.json';
const LARGE_FILES_START = '<!-- LARGE_FILES_START -->';
const LARGE_FILES_END = '<!-- LARGE_FILES_END -->';
const LARGE_FILE_MIN_LINES = 500;
const BUCKETS = new Set([
    'infra',
    'core',
    'app',
    'engine',
    'tools',
    'exec',
    'mcp',
    'ide',
    'auth',
    'telemetry',
    'utils',
    'prompts',
    'agents',
    'plugins',
    'vendor'
]);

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

function writeManifest(manifestPath, manifest) {
    fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2));
}

function readManifest(manifestPath) {
    if (!fs.existsSync(manifestPath)) return null;
    try {
        const raw = fs.readFileSync(manifestPath, 'utf8');
        return JSON.parse(raw);
    } catch (error) {
        console.error(`Failed to read manifest: ${error?.message || error}`);
        return null;
    }
}

function getParserOptions() {
    return {
        sourceType: 'module',
        allowReturnOutsideFunction: true,
        allowImportExportEverywhere: true,
        errorRecovery: true,
        plugins: [
            'classProperties',
            'classPrivateProperties',
            'classPrivateMethods',
            'dynamicImport',
            'exportDefaultFrom',
            'exportNamespaceFrom',
            'importMeta',
            'logicalAssignment',
            'nullishCoalescingOperator',
            'numericSeparator',
            'objectRestSpread',
            'optionalCatchBinding',
            'optionalChaining',
            'topLevelAwait'
        ]
    };
}

function isModuleWrapperDeclarator(declarator) {
    if (!declarator || declarator.type !== 'VariableDeclarator') return false;
    const init = declarator.init;
    if (!init || init.type !== 'CallExpression') return false;
    const callee = init.callee;
    if (!callee || callee.type !== 'Identifier') return false;
    return callee.name === 'O' || callee.name === 'U';
}

function isModuleWrapperNode(node) {
    if (!node || node.type !== 'VariableDeclaration') return false;
    return node.declarations.some(isModuleWrapperDeclarator);
}

function collectSymbols(node) {
    if (!node) return [];
    if (node.type === 'VariableDeclaration') {
        return node.declarations
            .map((decl) => decl.id)
            .filter((id) => id && id.type === 'Identifier')
            .map((id) => id.name);
    }
    if (node.type === 'FunctionDeclaration' && node.id?.name) return [node.id.name];
    if (node.type === 'ClassDeclaration' && node.id?.name) return [node.id.name];
    return [];
}

function findFirstModuleStart(body) {
    for (const node of body) {
        if (node.type !== 'VariableDeclaration') continue;
        if (node.declarations.some(isModuleWrapperDeclarator)) return node.start;
    }
    return 0;
}

function findEntryStart(body) {
    for (const node of body) {
        if (node.type === 'FunctionDeclaration' && node.id?.name === ENTRY_FUNCTION_NAME) {
            return node.start;
        }
    }
    if (body.length === 0) return 0;
    return body[body.length - 1].start ?? 0;
}

function sanitizeLabel(label) {
    return label
        .replace(/[^A-Za-z0-9_$]+/g, '_')
        .replace(/^_+/, '')
        .replace(/_+$/, '')
        .slice(0, 60) || 'node';
}

function getNodeLabel(node) {
    switch (node.type) {
        case 'VariableDeclaration': {
            const first = node.declarations.find(d => d.id && d.id.type === 'Identifier');
            return first?.id?.name || 'var';
        }
        case 'FunctionDeclaration':
            return node.id?.name || 'function';
        case 'ClassDeclaration':
            return node.id?.name || 'class';
        case 'ImportDeclaration': {
            const source = node.source?.value || '';
            return source ? `import_${source}` : 'import';
        }
        case 'ExportDefaultDeclaration':
            return 'export_default';
        case 'ExportNamedDeclaration':
            return 'export_named';
        case 'ExpressionStatement': {
            const expr = node.expression;
            if (expr?.type === 'CallExpression' && expr.callee?.type === 'Identifier') {
                return `${expr.callee.name}_call`;
            }
            return 'expr';
        }
        default:
            return node.type?.toLowerCase?.() || 'node';
    }
}

function stripBackticks(value) {
    const trimmed = value.trim();
    const match = trimmed.match(/`([^`]+)`/);
    return (match ? match[1] : trimmed).trim();
}

function parseStatusMappings(statusPath) {
    const content = fs.readFileSync(statusPath, 'utf8');
    const lines = content.split('\n');
    const mappings = [];
    let headerMap = null;
    let inTable = false;

    for (const line of lines) {
        if (!line.trim().startsWith('|')) {
            inTable = false;
            headerMap = null;
            continue;
        }

        const cells = line.split('|').slice(1, -1).map(cell => cell.trim());
        if (cells.length === 0) continue;

        const isDivider = cells.every(cell => /^:?-{3,}:?$/.test(cell));
        if (isDivider) continue;

        if (cells.includes('Original Name') && cells.includes('Bucket')) {
            headerMap = new Map();
            cells.forEach((cell, index) => {
                headerMap.set(cell, index);
            });
            inTable = true;
            continue;
        }

        if (!inTable || !headerMap) continue;

        const getCell = (name) => {
            const index = headerMap.get(name);
            if (index === undefined || index < 0 || index >= cells.length) return '';
            return stripBackticks(cells[index]);
        };

        const bucket = getCell('Bucket');
        const originalName = getCell('Original Name');
        const astFile = getCell('AST File');
        const proposedName = getCell('Proposed Name');

        if (!bucket || !originalName) continue;
        mappings.push({
            bucket,
            originalName,
            astFile: astFile || null,
            proposedName: proposedName || null
        });
    }

    return mappings;
}

function findFilesByBasename(dir, basename) {
    const matches = [];
    function walk(current) {
        const entries = fs.readdirSync(current, { withFileTypes: true });
        for (const entry of entries) {
            const fullPath = path.join(current, entry.name);
            if (entry.isDirectory()) {
                walk(fullPath);
            } else if (entry.isFile()) {
                if (entry.name === basename) matches.push(fullPath);
            }
        }
    }
    walk(dir);
    return matches;
}

function listJsFiles(dir) {
    const results = [];
    function walk(current) {
        const entries = fs.readdirSync(current, { withFileTypes: true });
        for (const entry of entries) {
            const fullPath = path.join(current, entry.name);
            if (entry.isDirectory()) {
                walk(fullPath);
            } else if (entry.isFile() && entry.name.endsWith('.js')) {
                results.push(fullPath);
            }
        }
    }
    walk(dir);
    return results;
}

function countLines(source) {
    if (source.length === 0) return 0;
    return source.split('\n').length;
}

function bucketFromPath(filePath) {
    const parts = path.normalize(filePath).split(path.sep);
    const modulesIndex = parts.lastIndexOf('modules');
    if (modulesIndex === -1 || modulesIndex + 1 >= parts.length) return null;
    const bucket = parts[modulesIndex + 1];
    return BUCKETS.has(bucket) ? bucket : null;
}

function countMatches(source, regex, limit) {
    let count = 0;
    regex.lastIndex = 0;
    let match;
    while ((match = regex.exec(source)) && count < limit) {
        count += 1;
    }
    return count;
}

function looksLikeUnicodeMappingTable(source) {
    const rangeCount = countMatches(source, /\[\s*\[\s*\d+\s*,\s*\d+\s*\]\s*,\s*\d+/g, 1500);
    if (rangeCount < 1200) return false;
    const nonAsciiCount = countMatches(source, /[^\x00-\x7F]/g, 200);
    return nonAsciiCount >= 80;
}

function getLargeFileRules() {
    return [
        {
            label: 'React (production runtime)',
            bucket: 'vendor',
            test: (source) => /react\.dev\/errors|Minified React error/i.test(source),
            evidence: 'match: /react\\.dev\\/errors|Minified React error/i'
        },
        {
            label: 'React DevTools backend',
            bucket: 'vendor',
            test: (source) => /react-devtools|__REACT_DEVTOOLS_APPEND_COMPONENT_STACK__|getInternalModuleRanges/i.test(source),
            evidence: 'match: /react-devtools|__REACT_DEVTOOLS_APPEND_COMPONENT_STACK__|getInternalModuleRanges/i'
        },
        {
            label: 'tslib helpers',
            bucket: 'vendor',
            test: (source) => /__esDecorate|__runInitializers|__extends|__awaiter|__generator/.test(source),
            evidence: 'match: /__esDecorate|__runInitializers|__extends|__awaiter|__generator/'
        },
        {
            label: 'Commander CLI',
            bucket: 'vendor',
            test: (source) => /CommanderError|Command passed to \\.addCommand\\(\\)/.test(source),
            evidence: 'match: /CommanderError|Command passed to \\.addCommand\\(\\)/'
        },
        {
            label: 'mime-db data',
            bucket: 'vendor',
            test: (source) => source.includes('source: "iana"') && source.includes('application/'),
            evidence: 'match: source: \"iana\" + application/'
        },
        {
            label: 'JSON-RPC schema',
            bucket: 'mcp',
            test: (source) => /\bjsonrpc\b/i.test(source),
            evidence: 'match: /\\bjsonrpc\\b/i'
        },
        {
            label: 'MCP transport manager',
            bucket: 'mcp',
            test: (source) => /sse-ide|ws-ide|mcp__ide__executeCode|mcp__ide__getDiagnostics/i.test(source),
            evidence: 'match: /sse-ide|ws-ide|mcp__ide__executeCode/i'
        },
        {
            label: 'Plugin marketplace manager',
            bucket: 'plugins',
            test: (source) => source.includes('marketplace') && source.includes('plugin'),
            evidence: 'match: marketplace + plugin'
        },
        {
            label: 'Log list/search UI',
            bucket: 'app',
            test: (source) => source.includes('showAllProjects') && source.includes('filteredLogs'),
            evidence: 'match: showAllProjects + filteredLogs'
        },
        {
            label: 'CLI input component',
            bucket: 'app',
            test: (source) => /stash-hint|thinking-toggled|external_editor_used/i.test(source),
            evidence: 'match: /stash-hint|thinking-toggled|external_editor_used/i'
        },
        {
            label: 'Vim-style input handler',
            bucket: 'app',
            test: (source) => source.includes('"INSERT"') && source.includes('"NORMAL"') && source.includes('startOfLogicalLine'),
            evidence: 'match: \"INSERT\" + \"NORMAL\" + startOfLogicalLine'
        },
        {
            label: 'Lodash 4.17.x',
            bucket: 'vendor',
            test: (source) => /lodash|4\.17\.21|_\.template/.test(source),
            evidence: 'match: /lodash|4\\.17\\.21|_\\.template/'
        },
        {
            label: 'RxJS',
            bucket: 'vendor',
            test: (source) => /\bObservable\b|\bSubject\b|\bSubscriber\b|rxjs/.test(source),
            evidence: 'match: /\\bObservable\\b|\\bSubject\\b|\\bSubscriber\\b|rxjs/'
        },
        {
            label: 'Zod validation',
            bucket: 'vendor',
            test: (source) => /\bZod(?:Object|String|Number|Array|Enum)?\b|invalid_type|too_small|too_big/.test(source),
            evidence: 'match: /Zod|invalid_type|too_small|too_big/'
        },
        {
            label: 'AJV JSON schema',
            bucket: 'vendor',
            test: (source) => /\bajv\b|KeywordCxt|coerceTypes|useDefaults|CodeGen:|ValueScope/.test(source),
            evidence: 'match: /ajv|KeywordCxt|coerceTypes|useDefaults|CodeGen:|ValueScope/'
        },
        {
            label: 'undici fetch/dispatcher',
            bucket: 'vendor',
            test: (source) => /referrerPolicySet|badPortsSet|normalizedMethodRecordsBase|webidl/i.test(source),
            evidence: 'match: /referrerPolicySet|badPortsSet|normalizedMethodRecordsBase|webidl/i'
        },
        {
            label: 'fetch/blob types',
            bucket: 'vendor',
            test: (source) => /\[object Blob\]|\bBlob\b|FormData/.test(source),
            evidence: 'match: /\\[object Blob\\]|\\bBlob\\b|FormData/'
        },
        {
            label: 'parse5 HTML parser',
            bucket: 'vendor',
            test: (source) => /IN_TABLE_BODY_MODE|DATA_STATE|parse5|tokenizer/i.test(source),
            evidence: 'match: /IN_TABLE_BODY_MODE|DATA_STATE|parse5|tokenizer/i'
        },
        {
            label: 'CSS selector engine',
            bucket: 'vendor',
            test: (source) => /Invalid selector|Bad combinator|cssid|combinator/i.test(source),
            evidence: 'match: /Invalid selector|Bad combinator|cssid|combinator/i'
        },
        {
            label: 'HTML entities table',
            bucket: 'vendor',
            test: (source) => /HTML_ENTITIES|XML_ENTITIES/.test(source),
            evidence: 'match: /HTML_ENTITIES|XML_ENTITIES/'
        },
        {
            label: 'gRPC JS',
            bucket: 'vendor',
            test: (source) => /channelz\.proto|grpc\+proto|@grpc\/grpc-js/i.test(source),
            evidence: 'match: /channelz\\.proto|grpc\\+proto|@grpc\\/grpc-js/i'
        },
        {
            label: 'protobuf descriptors',
            bucket: 'vendor',
            test: (source) => /descriptorpb|com\.google\.protobuf|DescriptorProtos|EDITION_2023/i.test(source),
            evidence: 'match: /descriptorpb|com\\.google\\.protobuf|DescriptorProtos|EDITION_2023/i'
        },
        {
            label: 'protobufjs parser',
            bucket: 'vendor',
            test: (source) => /proto3_optional|syntax\s*=\s*\"proto[23]\"|proto2|proto3/.test(source),
            evidence: 'match: /proto3_optional|syntax=\\\"proto[23]\\\"|proto2|proto3/'
        },
        {
            label: 'OpenTelemetry protobuf',
            bucket: 'vendor',
            test: (source) => /opentelemetry|OTLP/i.test(source),
            evidence: 'match: /opentelemetry|OTLP/i'
        },
        {
            label: 'AWS SDK / Smithy',
            bucket: 'vendor',
            test: (source) => /defaultSigningName: \"bedrock\"|smithy|aws-sdk|amazonaws/i.test(source),
            evidence: 'match: /defaultSigningName: \"bedrock\"|smithy|aws-sdk|amazonaws/i'
        },
        {
            label: 'GrowthBook SDK',
            bucket: 'vendor',
            test: (source) => /GrowthBook|remoteEval|gbloaded/i.test(source),
            evidence: 'match: /GrowthBook|remoteEval|gbloaded/i'
        },
        {
            label: 'DOMException messages',
            bucket: 'vendor',
            test: (source) => /Hierarchy request error|Index size error|DOMString size error/i.test(source),
            evidence: 'match: /Hierarchy request error|Index size error|DOMString size error/i'
        },
        {
            label: 'BigNumber.js',
            bucket: 'vendor',
            test: (source) => /BigNumber Error/.test(source),
            evidence: 'match: /BigNumber Error/'
        },
        {
            label: 'ASN.1/X509 (node-forge)',
            bucket: 'vendor',
            test: (source) => /X509 CERTIFICATE|SubjectPublicKeyInfo|BEGIN CERTIFICATE|END CERTIFICATE|X\\.509/i.test(source) || /\.asn1\b|\basn1\s*[=\\.]/i.test(source),
            evidence: 'match: /X509 CERTIFICATE|SubjectPublicKeyInfo|BEGIN CERTIFICATE|END CERTIFICATE|X.509|asn1/'
        },
        {
            label: 'HTML tag list',
            bucket: 'vendor',
            test: (source) => /ARTICLE|BLOCKQUOTE|CANVAS|FIELDSET|FIGCAPTION/.test(source),
            evidence: 'match: /ARTICLE|BLOCKQUOTE|CANVAS|FIELDSET|FIGCAPTION/'
        },
        {
            label: 'highlight.js languages',
            bucket: 'vendor',
            test: (source) => /highlight\.js|hljs|language:|aliases:/i.test(source),
            evidence: 'match: /highlight\\.js|hljs|language:|aliases:/i'
        },
        {
            label: 'Markdown parser',
            bucket: 'vendor',
            test: (source) => source.includes('blockquote') && source.includes('heading') && source.includes('fences') && source.includes('list'),
            evidence: 'match: blockquote + heading + fences + list'
        },
        {
            label: 'glob/minimatch',
            bucket: 'vendor',
            test: (source) => /minimatch|\bglob\b|brace expansion/i.test(source),
            evidence: 'match: /minimatch|glob|brace expansion/i'
        },
        {
            label: 'yaml',
            bucket: 'vendor',
            test: (source) => /\byaml\b/i.test(source),
            evidence: 'match: /\\byaml\\b/i'
        },
        {
            label: 'archive (tar/zip)',
            bucket: 'vendor',
            test: (source) => /ustar|tarball|\buntar\b|\btar\b|\bzip\b/i.test(source),
            evidence: 'match: /ustar|tarball|untar|tar|zip/i'
        },
        {
            label: 'uri-js URL parser',
            bucket: 'vendor',
            test: (source) => /URI is not a|URI can not be parsed|HTTP URIs must have a host/i.test(source),
            evidence: 'match: /URI is not a|URI can not be parsed|HTTP URIs must have a host/i'
        },
        {
            label: 'ansi/terminal',
            bucket: 'vendor',
            test: (source) => /\bansi\b|\bxterm\b|\btty\b/i.test(source),
            evidence: 'match: /ansi|xterm|tty/i'
        },
        {
            label: 'HTML DOM implementation',
            bucket: 'vendor',
            test: (source) => /mozHTMLParser|HTMLElement|ownerDocument\.implementation|DOCUMENT_NODE|ELEMENT_NODE|documentElement/.test(source),
            evidence: 'match: /mozHTMLParser|HTMLElement|ownerDocument\\.implementation|DOCUMENT_NODE|ELEMENT_NODE|documentElement/'
        },
        {
            label: 'tree-sitter WASM bindings',
            bucket: 'vendor',
            test: (source) => /_ts_tree_|_ts_parser_|tree-sitter/.test(source),
            evidence: 'match: /_ts_tree_|_ts_parser_|tree-sitter/'
        },
        {
            label: 'whatwg-url parser',
            bucket: 'vendor',
            test: (source) => /percentDecodeString|utf8PercentEncodeString|isSpecialQueryPercentEncode|isPathPercentEncode/.test(source),
            evidence: 'match: /percentDecodeString|utf8PercentEncodeString|isSpecialQueryPercentEncode|isPathPercentEncode/'
        },
        {
            label: 'ws WebSocket',
            bucket: 'vendor',
            test: (source) => /WebSocket is not open|CONNECTING|CLOSING|binaryType/.test(source),
            evidence: 'match: /WebSocket is not open|CONNECTING|CLOSING|binaryType/'
        },
        {
            label: 'fast-xml-parser',
            bucket: 'vendor',
            test: (source) => /XMLBuilder|XMLParser|XMLValidator/.test(source),
            evidence: 'match: /XMLBuilder|XMLParser|XMLValidator/'
        },
        {
            label: 'color-convert',
            bucket: 'vendor',
            test: (source) => source.includes('ansi16') && source.includes('ansi256') && source.includes('rgb') && source.includes('hsl'),
            evidence: 'match: ansi16 + ansi256 + rgb + hsl'
        },
        {
            label: 'jsbn BigInteger',
            bucket: 'vendor',
            test: (source) => /\bBigInteger\b|jsbn/i.test(source),
            evidence: 'match: /BigInteger|jsbn/i'
        },
        {
            label: 'lru-cache',
            bucket: 'vendor',
            test: (source) => /LRU_CACHE_UNBOUNDED|ttlAutopurge|AbortController is not defined/i.test(source),
            evidence: 'match: /LRU_CACHE_UNBOUNDED|ttlAutopurge|AbortController is not defined/i'
        },
        {
            label: 'js-sdsl OrderedMap/OrderedSet',
            bucket: 'vendor',
            test: (source) => /OrderedMap|OrderedSet|Iterator access denied!/i.test(source),
            evidence: 'match: /OrderedMap|OrderedSet|Iterator access denied!/i'
        },
        {
            label: 'date-fns formatters',
            bucket: 'vendor',
            test: (source) => source.includes('ordinalNumber') && source.includes('formatting') && source.includes('standalone'),
            evidence: 'match: ordinalNumber + formatting + standalone'
        },
        {
            label: 'tr46 IDNA mapping table',
            bucket: 'vendor',
            test: (source) => looksLikeUnicodeMappingTable(source),
            evidence: 'heuristic: unicode mapping table'
        }
    ];
}

function classifyLargeFile(filePath, source) {
    const bucket = bucketFromPath(filePath);
    if (bucket && bucket !== 'vendor') {
        return {
            bucket,
            label: `${bucket} module`,
            evidence: `path: modules/${bucket}`
        };
    }
    const rules = getLargeFileRules();
    for (const rule of rules) {
        if (rule.test(source, filePath)) {
            return {
                bucket: rule.bucket,
                label: rule.label,
                evidence: rule.evidence
            };
        }
    }
    if (bucket) {
        return {
            bucket,
            label: `${bucket} module`,
            evidence: `path: modules/${bucket}`
        };
    }
    return {
        bucket: 'vendor',
        label: 'unknown large module',
        evidence: 'no strong match'
    };
}

function updateLargeFilesTable(statusPath) {
    if (!fs.existsSync(statusPath)) {
        console.error(`Status file not found: ${statusPath}`);
        process.exit(1);
    }
    if (!fs.existsSync('modules')) {
        console.error('modules/ directory not found. Run mass-extract first.');
        process.exit(1);
    }
    const content = fs.readFileSync(statusPath, 'utf8');
    const startIndex = content.indexOf(LARGE_FILES_START);
    const endIndex = content.indexOf(LARGE_FILES_END);
    if (startIndex === -1 || endIndex === -1 || endIndex <= startIndex) {
        console.error('Large files markers not found in DEOBFUSCATION_STATUS.md.');
        process.exit(1);
    }

    const files = listJsFiles('modules');
    const rows = [];
    for (const filePath of files) {
        const source = fs.readFileSync(filePath, 'utf8');
        const lines = countLines(source);
        if (lines <= LARGE_FILE_MIN_LINES) continue;
        const classification = classifyLargeFile(filePath, source);
        rows.push({
            bucket: classification.bucket,
            path: filePath,
            lines,
            label: classification.label,
            evidence: classification.evidence
        });
    }

    rows.sort((a, b) => b.lines - a.lines);
    const table = rows.map((row) => {
        return `| ${row.bucket} | \`${row.path}\` | ${row.lines} | ${row.label} | ${row.evidence} |`;
    }).join('\n');

    const before = content.slice(0, startIndex + LARGE_FILES_START.length);
    const after = content.slice(endIndex);
    const updated = `${before}\n${table}\n${after}`;
    fs.writeFileSync(statusPath, updated);
    console.log(`Updated large files table with ${rows.length} entries.`);
}

function organizeFromStatus(statusPath, dryRun) {
    if (!fs.existsSync(statusPath)) {
        console.error(`Status file not found: ${statusPath}`);
        process.exit(1);
    }
    if (!fs.existsSync('modules')) {
        console.error('modules/ directory not found. Run mass-extract first.');
        process.exit(1);
    }

    const mappings = parseStatusMappings(statusPath);
    if (mappings.length === 0) {
        console.error('No mappings found in DEOBFUSCATION_STATUS.md with Bucket and Original Name columns.');
        process.exit(1);
    }

    const manifest = readManifest(MANIFEST_FILE);
    if (!manifest || !Array.isArray(manifest.files)) {
        console.error(`Manifest not found or invalid: ${MANIFEST_FILE}`);
        process.exit(1);
    }

    const symbolIndex = new Map();
    for (const entry of manifest.files) {
        const symbols = Array.isArray(entry.symbols) ? entry.symbols : [];
        for (const symbol of symbols) {
            if (!symbolIndex.has(symbol)) symbolIndex.set(symbol, []);
            symbolIndex.get(symbol).push(entry);
        }
    }

    const moved = [];
    const skipped = [];
    const missing = [];
    const conflicts = [];

    for (const mapping of mappings) {
        const bucket = mapping.bucket;
        const symbol = mapping.originalName;
        let entry = null;

        if (mapping.astFile) {
            entry = manifest.files.find((file) => file.path === mapping.astFile);
        }

        if (!entry) {
            const candidates = symbolIndex.get(symbol) || [];
            if (candidates.length === 1) entry = candidates[0];
            else if (candidates.length > 1) {
                conflicts.push({ symbol, reason: 'multiple-manifest-entries', matches: candidates.map((c) => c.path) });
                continue;
            }
        }

        if (!entry) {
            missing.push({ symbol, reason: 'not-found-in-manifest' });
            continue;
        }

        let currentPath = entry.path;
        if (!currentPath || !fs.existsSync(currentPath)) {
            const basename = currentPath ? path.basename(currentPath) : `${symbol}.js`;
            const matches = findFilesByBasename('modules', basename);
            if (matches.length === 1) {
                currentPath = matches[0];
                entry.path = currentPath;
            } else if (matches.length > 1) {
                conflicts.push({ symbol, reason: 'multiple-paths', matches });
                continue;
            } else {
                missing.push({ symbol, reason: 'missing-file', path: currentPath });
                continue;
            }
        }

        const targetDir = path.join('modules', bucket);
        const targetPath = path.join(targetDir, path.basename(currentPath));

        if (currentPath === targetPath) {
            skipped.push({ symbol, reason: 'already-in-bucket', path: currentPath });
            continue;
        }

        if (!dryRun) {
            fs.mkdirSync(targetDir, { recursive: true });
            fs.renameSync(currentPath, targetPath);
            entry.path = targetPath;
        }
        moved.push({ source: currentPath, target: targetPath, symbol });
    }

    if (!dryRun) writeManifest(MANIFEST_FILE, manifest);

    const mode = dryRun ? 'Dry run' : 'Organize';
    console.log(`${mode} complete.`);
    console.log(`Moved: ${moved.length}`);
    console.log(`Skipped: ${skipped.length}`);
    console.log(`Missing: ${missing.length}`);
    console.log(`Conflicts: ${conflicts.length}`);

    if (missing.length > 0 || conflicts.length > 0) {
        console.log('Details:');
        missing.slice(0, 10).forEach(item => {
            console.log(`  Missing: ${item.symbol || item.target} (${item.reason})`);
        });
        conflicts.slice(0, 10).forEach(item => {
            console.log(`  Conflict: ${item.symbol || item.target} -> ${item.matches.join(', ')}`);
        });
    }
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
    console.log(`Mass extracting from ${SOURCE_FILE} with AST-based ranges...`);
    const content = fs.readFileSync(SOURCE_FILE, 'utf8');
    let ast;
    try {
        ast = parse(content, getParserOptions());
    } catch (error) {
        console.error(`AST parse failed: ${error?.message || error}`);
        process.exit(1);
    }
    const body = ast.program.body || [];

    if (!fs.existsSync('modules')) fs.mkdirSync('modules', { recursive: true });

    const infraEnd = findFirstModuleStart(body);
    let entryStart = findEntryStart(body);
    if (entryStart < infraEnd) entryStart = infraEnd;
    if (entryStart > content.length) entryStart = content.length;

    const manifest = {
        sourceFile: SOURCE_FILE,
        generatedAt: new Date().toISOString(),
        entryFunction: ENTRY_FUNCTION_NAME,
        files: []
    };

    const infraPath = 'modules/000000_infra.js';
    fs.writeFileSync(infraPath, content.slice(0, infraEnd));
    manifest.files.push({
        id: '000000_infra',
        path: infraPath,
        kind: 'infra',
        start: 0,
        end: infraEnd,
        symbols: []
    });

    let fileCount = 1;

    const startIndex = Math.max(0, body.findIndex(node => node.start >= infraEnd));
    for (let i = startIndex; i < body.length; i++) {
        const node = body[i];
        if (!node || node.start < infraEnd) continue;
        if (node.start >= entryStart) break;

        let end = entryStart;
        if (i + 1 < body.length && body[i + 1].start < entryStart) {
            end = body[i + 1].start;
        }

        if (end <= node.start) continue;

        const label = sanitizeLabel(getNodeLabel(node));
        const fileName = `${String(fileCount).padStart(6, '0')}_${label}.js`;
        const filePath = `modules/${fileName}`;
        fs.writeFileSync(filePath, content.slice(node.start, end));
        manifest.files.push({
            id: fileName.replace(/\.js$/, ''),
            path: filePath,
            kind: isModuleWrapperNode(node) ? 'module' : 'node',
            nodeType: node.type,
            label,
            start: node.start,
            end,
            symbols: collectSymbols(node)
        });
        fileCount++;
    }

    const entryPath = 'modules/zzzzzz_entry.js';
    fs.writeFileSync(entryPath, content.slice(entryStart));
    manifest.files.push({
        id: 'zzzzzz_entry',
        path: entryPath,
        kind: 'entry',
        start: entryStart,
        end: content.length,
        symbols: [ENTRY_FUNCTION_NAME]
    });

    writeManifest(MANIFEST_FILE, manifest);

    // Generate rebuilt-cli.mjs
    console.log("Generating rebuilt-cli.mjs...");
    const rebuiltContent = manifest.files.map(f => fs.readFileSync(f.path, 'utf8')).join('\n');
    fs.writeFileSync('rebuilt-cli.mjs', rebuiltContent);
    console.log(`Rebuilt CLI generated with ${manifest.files.length} pieces.`);
}

function pack() {
    console.log("Packing modules into rebuilt-cli.mjs...");

    const manifest = readManifest(MANIFEST_FILE);
    if (manifest && Array.isArray(manifest.files) && manifest.files.length > 0) {
        const missing = manifest.files.filter((file) => !fs.existsSync(file.path));
        if (missing.length > 0) {
            console.error("Error: Missing files referenced by manifest:");
            missing.slice(0, 10).forEach((file) => console.error(`  ${file.path}`));
            process.exit(1);
        }
        const rebuiltContent = manifest.files.map((file) => fs.readFileSync(file.path, 'utf8')).join('\n');
        fs.writeFileSync('rebuilt-cli.mjs', rebuiltContent);
        console.log(`Rebuilt CLI packed with ${manifest.files.length} pieces (manifest).`);
        return;
    }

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
    case 'organize': {
        const dryRun = args.includes('--dry-run');
        const statusIndex = args.findIndex(arg => arg === '--status');
        const statusPath = statusIndex !== -1 ? args[statusIndex + 1] : STATUS_FILE;
        if (statusIndex !== -1 && !statusPath) {
            console.error('Missing value for --status');
            process.exit(1);
        }
        organizeFromStatus(statusPath, dryRun);
        break;
    }
    case 'large-files': {
        const statusIndex = args.findIndex(arg => arg === '--status');
        const statusPath = statusIndex !== -1 ? args[statusIndex + 1] : STATUS_FILE;
        if (statusIndex !== -1 && !statusPath) {
            console.error('Missing value for --status');
            process.exit(1);
        }
        updateLargeFilesTable(statusPath);
        break;
    }
    default:
        console.log('Usage:');
        console.log('  node decompose.js list-modules');
        console.log('  node decompose.js extract-range <start> <end> <target>');
        console.log('  node decompose.js search <pattern>');
        console.log('  node decompose.js mass-extract');
        console.log('  node decompose.js pack');
        console.log('  node decompose.js organize [--dry-run] [--status <file>]');
        console.log('  node decompose.js large-files [--status <file>]');
}
