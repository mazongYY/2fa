import { readFileSync } from 'node:fs';
import process from 'node:process';
import { isMainModule } from './is-main-module.js';

export const MAX_HEADER_LENGTH = 108;
export const ALLOWED_TYPES = [
	'feat',
	'fix',
	'security',
	'perf',
	'refactor',
	'style',
	'docs',
	'test',
	'build',
	'ci',
	'chore',
	'revert',
	'types',
	'release',
];

const CJK_PATTERN = /[\u3400-\u9FFF\uF900-\uFAFF\u3000-\u303F\uFF00-\uFFEF]/;
const HEADER_PATTERN = new RegExp(
	`^(${ALLOWED_TYPES.join('|')})(\\([a-z0-9._/-]+\\))?!?: (?:\\p{Extended_Pictographic}(?:\\uFE0F|\\u200D\\p{Extended_Pictographic})*\\s+)?\\S.*$`,
	'u',
);

export function validateCommitMessage(message) {
	const header = String(message ?? '')
		.split(/\r?\n/, 1)[0]
		.trimEnd();

	if (!header) {
		return { valid: false, header, reason: 'Commit header must not be empty.' };
	}
	if (header.length > MAX_HEADER_LENGTH) {
		return {
			valid: false,
			header,
			reason: `Commit header length (${header.length}) exceeds ${MAX_HEADER_LENGTH} characters.`,
		};
	}
	if (CJK_PATTERN.test(header)) {
		return {
			valid: false,
			header,
			reason: 'Commit header must be English only (no Chinese / CJK characters).',
		};
	}
	if (!HEADER_PATTERN.test(header)) {
		return {
			valid: false,
			header,
			reason: 'Commit header does not match <type>(<scope>)[!]: [emoji] <subject>.',
		};
	}
	return { valid: true, header };
}

function printUsageError(reason) {
	console.error(`Error: ${reason}`);
	console.error('');
	console.error(`Format: <type>(<scope>)[!]: <emoji> <subject>  (English only, header <= ${MAX_HEADER_LENGTH} chars)`);
	console.error(`Types:  ${ALLOWED_TYPES.join(', ')}`);
	console.error('Docs:   .github/COMMIT_CONVENTION.md');
	console.error('');
	console.error('Examples:');
	console.error('  feat(themes): ✨ align default Apple Design theme tokens');
	console.error('  fix(ui): 🐛 handle empty modal focus target');
	console.error('  docs(github): 📝 update README and PR template');
}

function main() {
	const args = process.argv.slice(2);
	let input = '';

	if (args[0] === '--message') {
		input = args.slice(1).join(' ');
	} else if (args[0]) {
		input = readFileSync(args[0], 'utf8');
	} else {
		input = readFileSync(0, 'utf8');
	}

	const result = validateCommitMessage(input);
	if (!result.valid) {
		printUsageError(result.reason);
		process.exitCode = 1;
	}
}

if (isMainModule(import.meta.url)) {
	main();
}
