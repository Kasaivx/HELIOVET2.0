#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/54349ddc79934760a49e5935f2440549094087e991c7361300271238309a9c63/contract';
import startContract from '../../snapshots/54349ddc79934760a49e5935f2440549094087e991c7361300271238309a9c63/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/ea15cc4ac2e050a43b9c902de3326dcfbb65afd0e2d3aea216cf685657dae8dc/contract';
import endContract from '../../snapshots/ea15cc4ac2e050a43b9c902de3326dcfbb65afd0e2d3aea216cf685657dae8dc/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.addColumn({
        schema: 'public',
        table: 'Vet',
        column: col('nid', 'text', { codecRef: { codecId: 'pg/text@1' } }),
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
