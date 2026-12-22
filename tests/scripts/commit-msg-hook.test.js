import { spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { afterEach, describe, expect, it } from 'vitest';
import { MAX_HEADER_LENGTH, validateCommitMessage } from '../../scripts/check-commit-msg.js';

const checker = fileURLToPath(new URL('../../scripts/check-commit-msg.js', import.meta.url));
const hook = fileURLToPath(new URL('../../.husky/commit-msg', import.meta.url));
const directories = [];

function writeTempMessage(message) {
	const directory = mkdtempSync(join(tmpdir(), '2fa-commit-msg-'));
	directories.push(directory);
	const file = join(directory, 'COMMIT_EDITMSG');
	writeFileSync(file, message, 'utf8');
	return file;
}

function checkCli(message) {
	const file = writeTempMessage(message);
	return spawnSync(process.execPath, [checker, file], { encoding: 'utf8', windowsHide: true }).status;
}

afterEach(() => {
	for (const directory of directories.splice(0)) {
		rmSync(directory, { recursive: true, force: true });
	}
});

describe('commit-msg convention validator', () => {
	it.each([
		'fix(api): handle empty response\n',
		'feat(themes): ✨ align default Apple Design theme tokens\n',
		'refactor(ui): ♻️ rebuild web and extension UI with Apple Design\n\nLonger explanation in the body.\n',
		`docs: ${'a'.repeat(MAX_HEADER_LENGTH - 'docs: '.length)}\n`,
		'security(auth): 🔒 enforce strict origin check\n',
		'feat(api)!: ✨ drop legacy endpoint\n',
	])('accepts %j', (message) => {
		expect(validateCommitMessage(message).valid).toBe(true);
		expect(checkCli(message)).toBe(0);
	});

	it('rejects a header longer than 108 characters', () => {
		const message = `docs: ${'a'.repeat(MAX_HEADER_LENGTH - 'docs: '.length + 1)}\n`;
		expect(validateCommitMessage(message).valid).toBe(false);
		expect(checkCli(message)).not.toBe(0);
	});

	it('rejects Chinese / CJK characters in the header', () => {
		const message = 'feat(ui): ✨ 更新默认主题\n';
		expect(validateCommitMessage(message).valid).toBe(false);
		expect(checkCli(message)).not.toBe(0);
	});

	it('rejects a malformed header even when a body line looks valid', () => {
		const message = 'Update stuff\n\nfix: this line is only the body\n';
		expect(validateCommitMessage(message).valid).toBe(false);
		expect(checkCli(message)).not.toBe(0);
	});

	it('rejects uppercase scopes', () => {
		expect(validateCommitMessage('feat(UI): ✨ uppercase scope\n').valid).toBe(false);
	});

	const hasSh = spawnSync('sh', ['-c', 'exit 0'], { windowsHide: true }).status === 0;
	it.skipIf(!hasSh)('runs through the .husky/commit-msg shell hook when sh is available', () => {
		const file = writeTempMessage('feat(ui): ✨ pass shell hook\n');
		expect(spawnSync('sh', [hook, file], { encoding: 'utf8', windowsHide: true }).status).toBe(0);
	});
});
