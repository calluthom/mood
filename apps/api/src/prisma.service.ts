import { Injectable } from '@nestjs/common';
import { PrismaClient } from '@repo/database';
import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3';
import { env } from 'prisma/config';

@Injectable()
export class PrismaService extends PrismaClient {
  constructor() {
    const adapter = new PrismaBetterSqlite3({ url: env('DATABASE_URL') });
    super({ adapter });
  }
}
