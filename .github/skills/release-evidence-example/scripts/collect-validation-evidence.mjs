import { mkdirSync, writeFileSync } from 'node:fs'
import { basename, dirname, isAbsolute, relative, resolve } from 'node:path'
import { spawnSync } from 'node:child_process'
import process from 'node:process'

const usage = `Usage:
  node collect-validation-evidence.mjs --output <repository-relative-path>

Runs these fixed package scripts:
  npm run test
  npm run lint
  npm run build

The JSON report records command names, durations, exit codes, and success
states. It does not capture command output or environment variables.`

function fail(message) {
  console.error(message)
  console.error(usage)
  process.exit(2)
}

function parseOutputArgument(args) {
  if (args.includes('--help')) {
    console.log(usage)
    process.exit(0)
  }

  if (args.length !== 2 || args[0] !== '--output' || !args[1]) {
    fail('A repository-relative --output path is required.')
  }

  return args[1]
}

function resolveRepositoryOutput(repositoryRoot, outputArgument) {
  if (isAbsolute(outputArgument)) {
    fail('The output path must be relative to the repository root.')
  }

  const outputPath = resolve(repositoryRoot, outputArgument)
  const repositoryRelativePath = relative(repositoryRoot, outputPath)

  if (
    repositoryRelativePath === '..' ||
    repositoryRelativePath.startsWith(`..${process.platform === 'win32' ? '\\' : '/'}`) ||
    isAbsolute(repositoryRelativePath)
  ) {
    fail('The output path must stay inside the repository.')
  }

  return { outputPath, repositoryRelativePath }
}

const repositoryRoot = process.cwd()
const outputArgument = parseOutputArgument(process.argv.slice(2))
const { outputPath, repositoryRelativePath } = resolveRepositoryOutput(
  repositoryRoot,
  outputArgument,
)
const npmCommand = process.platform === 'win32' ? 'npm.cmd' : 'npm'
const scriptNames = ['test', 'lint', 'build']
const checks = []

for (const scriptName of scriptNames) {
  const startedAt = new Date().toISOString()
  const startedAtMilliseconds = Date.now()
  const result = spawnSync(npmCommand, ['run', scriptName], {
    cwd: repositoryRoot,
    env: { ...process.env, CI: 'true' },
    stdio: 'inherit',
  })

  if (result.error) {
    console.error(`Failed to start npm run ${scriptName}: ${result.error.message}`)
  }

  checks.push({
    name: scriptName,
    command: `npm run ${scriptName}`,
    startedAt,
    durationMs: Date.now() - startedAtMilliseconds,
    exitCode: result.status,
    success: !result.error && result.status === 0,
    errorCode: result.error?.code ?? null,
  })
}

const evidence = {
  schemaVersion: 1,
  generatedAt: new Date().toISOString(),
  repository: basename(repositoryRoot),
  outputPath: repositoryRelativePath,
  success: checks.every((check) => check.success),
  checks,
}

mkdirSync(dirname(outputPath), { recursive: true })
writeFileSync(outputPath, `${JSON.stringify(evidence, null, 2)}\n`, 'utf8')
console.log(`Validation evidence written to ${repositoryRelativePath}`)

if (!evidence.success) {
  process.exitCode = 1
}
