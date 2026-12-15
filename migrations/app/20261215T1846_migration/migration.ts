#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/680981e472a7d113f9dbedb161f4afd16070f4bced8ad108f2049375384b98a3/contract';
import endContract from '../../snapshots/680981e472a7d113f9dbedb161f4afd16070f4bced8ad108f2049375384b98a3/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/ea15cc4ac2e050a43b9c902de3326dcfbb65afd0e2d3aea216cf685657dae8dc/contract';
import startContract from '../../snapshots/ea15cc4ac2e050a43b9c902de3326dcfbb65afd0e2d3aea216cf685657dae8dc/contract.json' with { type: 'json' };
import { Migration, MigrationCLI } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.addUnique({
        schema: 'public',
        table: 'Vet',
        constraint: 'Vet_nid_key',
        columns: ['nid'],
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
