import { MigrationInterface, QueryRunner, Table } from 'typeorm';

export class CreateWorkTypes1700000000001 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createTable(
      new Table({
        name: 'work_types',
        columns: [
          {
            name: 'id',
            type: 'int',
            isPrimary: true,
            isGenerated: true,
            generationStrategy: 'increment',
          },
          {
            name: 'name',
            type: 'varchar',
            length: '255',
            isUnique: true,
          },
          {
            name: 'unit',
            type: 'varchar',
            length: '50',
            default: "'шт.'",
          },
        ],
      }),
      true
    );

    // Insert initial data
    await queryRunner.query(`
      INSERT INTO work_types (name, unit) VALUES
      ('Кладка перегородок', 'м²'),
      ('Монтаж опалубки', 'м²'),
      ('Бетонные работы', 'м³'),
      ('Арматурные работы', 'т'),
      ('Штукатурные работы', 'м²'),
      ('Малярные работы', 'м²'),
      ('Укладка плитки', 'м²'),
      ('Монтаж дверей', 'шт.'),
      ('Монтаж окон', 'шт.'),
      ('Электромонтажные работы', 'п.м.'),
      ('Сантехнические работы', 'компл.'),
      ('Отделочные работы', 'м²')
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropTable('work_types');
  }
}