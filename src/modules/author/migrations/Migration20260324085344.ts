import { Migration } from "@medusajs/framework/mikro-orm/migrations";

export class Migration20260324085344 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`alter table if exists "author" drop constraint if exists "author_name_unique";`);
    this.addSql(`CREATE UNIQUE INDEX IF NOT EXISTS "IDX_author_name_unique" ON "author" ("name") WHERE deleted_at IS NULL;`);
  }

  override async down(): Promise<void> {
    this.addSql(`drop index if exists "IDX_author_name_unique";`);
  }

}
