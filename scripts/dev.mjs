import 'dotenv/config';
import { existsSync, readFileSync, writeFileSync } from 'fs';
import { spawn } from 'child_process';
import path from 'path';

const root = process.cwd();
const schemaPath = path.join(root, 'prisma', 'schema.prisma');
const sqliteSchema = path.join(root, 'prisma', 'schema.sqlite.prisma');
const postgresSchema = path.join(root, 'prisma', 'schema.postgres.prisma');

const databaseUrl = process.env.DATABASE_URL ?? 'file:./dev.db';
const useSqlite = databaseUrl.startsWith('file:');
const sourceSchema = useSqlite ? sqliteSchema : postgresSchema;

if (existsSync(sourceSchema)) {
  writeFileSync(schemaPath, readFileSync(sourceSchema));
}

function run(cmd, args) {
  return new Promise((resolve, reject) => {
    const child = spawn(cmd, args, { stdio: 'inherit', env: process.env });
    child.on('exit', (code) => {
      if (code === 0) resolve();
      else reject(new Error(`${cmd} ${args.join(' ')} failed`));
    });
  });
}

async function main() {
  await run('npx', ['prisma', 'generate']);
  if (useSqlite) {
    const dbPath = databaseUrl.replace('file:', '');
    if (dbPath && !existsSync(path.join(root, dbPath))) {
      await run('npx', ['prisma', 'db', 'push']);
      await run('npx', ['prisma', 'db', 'seed']);
    }
  }

  await run('next', ['dev']);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
