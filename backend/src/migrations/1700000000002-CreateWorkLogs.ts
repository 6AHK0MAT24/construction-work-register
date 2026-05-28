import { MigrationInterface, QueryRunner, Table, ForeignKey } from 'typeorm';

export class CreateWorkLogs1700000000002 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createTable(
      new Table({
        name: 'work_logs',
        columns: [
          {
            name: 'id',
            type: 'int',
            isPrimary: true,
            isGenerated: true,
            generationStrategy: 'increment',
          },
          {
            name: 'date',
            type: 'date',
          },
          {
            name: 'workName',
            type: 'varchar',
            length: '255',
          },
          {
            name: 'volume',
            type: 'decimal',
            precision: 10,
            scale: 2,
          },
          {
            name: 'unit',
            type: 'varchar',
            length: '50',
          },
          {
            name: 'executor',
            type: 'varchar',
            length: '255',
          },
          {
            name: 'workTypeId',
            type: 'int',
            isNullable: true,
          },
          {
            name: 'createdAt',
            type: 'timestamp',
            default: 'CURRENT_TIMESTAMP',
          },
          {
            name: 'updatedAt',
            type: 'timestamp',
            default: 'CURRENT_TIMESTAMP',
            onUpdate: 'CURRENT_TIMESTAMP',
          },
        ],
      }),
      true
    );

    await queryRunner.createForeignKey(
      'work_logs',
      new ForeignKey({
        columnNames: ['workTypeId'],
        referencedColumnNames: ['id'],
        referencedTableName: 'work_types',
        onDelete: 'SET NULL',
      })
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropTable('work_logs');
  }
}