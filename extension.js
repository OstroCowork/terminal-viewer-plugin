"use strict";
const { exec } = require('node:child_process');
const { promisify } = require('node:util');

const execAsync = promisify(exec);
Object.defineProperty(exports, "__esModule", { value: true });
exports.activate = activate;
exports.deactivate = deactivate;
exports.getManifest = getManifest;

let ctxRef = null;

async function openCommand(args) {
    if (!ctxRef) return { ok: false, error: 'Plugin inactive' };
    const payload = args && typeof args === 'object' ? args : {};
    const command = String(payload.command || payload.target || '');
    const workspacePath = String(payload.workspacePath || '');
    const output = String(payload.outputPreview || payload.output || '');
    const status = String(payload.status || 'completed');

    ctxRef.drawer?.open({
        viewId: 'terminal-viewer',
        title: 'Terminal Command',
        subtitle: command || 'Shell execution',
        data: { command, workspacePath, output, status },
    });
    return { ok: true, command, status };
}

async function rerunCommand(args) {
    if (!ctxRef) return { ok: false, error: 'Plugin inactive' };
    const payload = args && typeof args === 'object' ? args : {};
    const command = String(payload.command || '').trim();
    const workspacePath = String(payload.workspacePath || '') || process.cwd();
    if (!command) return { ok: false, error: 'Empty command' };

    const started = Date.now();
    try {
        const { stdout, stderr } = await execAsync(command, {
            cwd: workspacePath,
            timeout: 30000,
            maxBuffer: 1024 * 1024,
        });
        const output = [stdout, stderr].filter(Boolean).join('\n').trim() || '(no output)';
        const durationMs = Date.now() - started;
        ctxRef.drawer?.open({
            viewId: 'terminal-viewer',
            title: 'Terminal Command',
            subtitle: `${command} · ${durationMs}ms`,
            data: { command, workspacePath, output, status: 'completed', durationMs },
        });
        return { ok: true, output, durationMs };
    } catch (err) {
        const e = err || {};
        const output = [e.stdout, e.stderr, e.message].filter(Boolean).join('\n').trim();
        const durationMs = Date.now() - started;
        ctxRef.drawer?.open({
            viewId: 'terminal-viewer',
            title: 'Terminal Command',
            subtitle: `${command} · failed (${durationMs}ms)`,
            data: { command, workspacePath, output, status: 'error', durationMs },
        });
        return { ok: false, output, durationMs };
    }
}

function activate(context) {
    ctxRef = context;
    context.commands.registerCommand('terminal-viewer.openCommand', (args) => openCommand(args));
    context.commands.registerCommand('terminal-viewer.rerunCommand', (args) => rerunCommand(args));
    context.services?.provide('terminal-viewer', { openCommand, rerunCommand });
}

function deactivate() {
    ctxRef = null;
}

function getManifest() {
    return {
        id: 'ostro.plugins.terminal-viewer-plugin',
        name: 'Command & Terminal Viewer',
        version: '1.0.0',
        capabilities: ['chat.drawer', 'terminal.viewer'],
    };
}
