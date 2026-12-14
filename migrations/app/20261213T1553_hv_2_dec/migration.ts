#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/0b08eb2d1267ca2e65b50c6eab210505433d1a329f023e6ea08e8579b2e88377/contract';
import startContract from '../../snapshots/0b08eb2d1267ca2e65b50c6eab210505433d1a329f023e6ea08e8579b2e88377/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/54349ddc79934760a49e5935f2440549094087e991c7361300271238309a9c63/contract';
import endContract from '../../snapshots/54349ddc79934760a49e5935f2440549094087e991c7361300271238309a9c63/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.addColumn({
        schema: 'public',
        table: 'Owner',
        column: col('gnid', 'text', { codecRef: { codecId: 'pg/text@1' } }),
      }),
      this.addUnique({
        schema: 'public',
        table: 'Owner',
        constraint: 'Owner_gnid_key',
        columns: ['gnid'],
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
