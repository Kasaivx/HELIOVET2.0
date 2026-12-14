#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/0b08eb2d1267ca2e65b50c6eab210505433d1a329f023e6ea08e8579b2e88377/contract';
import startContract from '../../snapshots/0b08eb2d1267ca2e65b50c6eab210505433d1a329f023e6ea08e8579b2e88377/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/fa089d334c0ae2aeddc1c8ec58e0f7ad4bba646e2dcb53cc79fd61564382e193/contract';
import endContract from '../../snapshots/fa089d334c0ae2aeddc1c8ec58e0f7ad4bba646e2dcb53cc79fd61564382e193/contract.json' with { type: 'json' };
import { Migration, MigrationCLI } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [this.dropNotNull({ schema: 'public', table: 'Patient', column: 'clinicId' })];
  }
}

MigrationCLI.run(import.meta.url, M);
