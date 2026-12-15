#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/680981e472a7d113f9dbedb161f4afd16070f4bced8ad108f2049375384b98a3/contract';
import endContract from '../../snapshots/680981e472a7d113f9dbedb161f4afd16070f4bced8ad108f2049375384b98a3/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/b22c064f21f6158a744df86bb95e1a952a70bce7c4f00fa78c7f7c25fa17d873/contract';
import startContract from '../../snapshots/b22c064f21f6158a744df86bb95e1a952a70bce7c4f00fa78c7f7c25fa17d873/contract.json' with { type: 'json' };
import { Migration, MigrationCLI } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [this.dropNotNull({ schema: 'public', table: 'Vet', column: 'nid' })];
  }
}

MigrationCLI.run(import.meta.url, M);
