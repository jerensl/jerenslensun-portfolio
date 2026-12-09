#!/usr/bin/env node
import { spawn } from 'node:child_process'
import { readdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const packageRoot = dirname(dirname(fileURLToPath(import.meta.url)))
const distDir = join(packageRoot, 'dist')

function collectTestFiles(directory) {
    let entries
    try {
        entries = readdirSync(directory, { withFileTypes: true })
    } catch (error) {
        if (error.code === 'ENOENT') return []
        throw error
    }

    const files = []
    for (const entry of entries) {
        const entryPath = join(directory, entry.name)
        if (entry.isDirectory()) {
            files.push(...collectTestFiles(entryPath))
        } else if (entry.isFile() && entry.name.endsWith('.test.js')) {
            files.push(entryPath)
        }
    }
    return files
}

const testFiles = collectTestFiles(distDir).sort()

if (testFiles.length === 0) {
    console.error('No compiled test files found under dist. Run the build first.')
    process.exit(1)
}

const child = spawn(process.execPath, ['--test', ...testFiles], {
    stdio: 'inherit'
})

child.on('exit', (code) => {
    process.exit(code ?? 1)
})
