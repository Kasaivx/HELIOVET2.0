#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/14e7b425bfe41f8f7960bda5f812ce2fef4f43687f70874b0641a3132a04b1a9/contract';
import startContract from '../../snapshots/14e7b425bfe41f8f7960bda5f812ce2fef4f43687f70874b0641a3132a04b1a9/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/fe18beead15f1d9457eb9519ab6477c5472d5abe20b40a66116cba9f4f9622a5/contract';
import endContract from '../../snapshots/fe18beead15f1d9457eb9519ab6477c5472d5abe20b40a66116cba9f4f9622a5/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, sql } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      ...this.renameColumn({
        schema: 'public',
        table: 'Patient',
        column: 'PetName',
        to: 'petName',
      }),
      this.dropDefault({ schema: 'public', table: 'Attachment', column: 'uploadedAt' }),
      this.dropDefault({ schema: 'public', table: 'MedicalRecord', column: 'createdAt' }),
      this.dropDefault({ schema: 'public', table: 'Patient', column: 'createdAt' }),
      this.dropCheckConstraint({
        schema: 'public',
        table: 'User',
        constraint: 'User_role_check_9bd23b2b',
      }),
      this.dropNotNull({ schema: 'public', table: 'Owner', column: 'nid' }),
      this.addColumnWithTemporaryDefault({
        schema: 'public',
        table: 'Vet',
        column: 'isSuper',
        type: 'bool',
        temporaryDefault: sql`false`,
      }),
      this.addCheckConstraint({
        schema: 'public',
        table: 'User',
        constraint: 'User_role_check_0748f6ed',
        expression: sql`"role" IN ('VET', 'OWNER')`,
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
