import { Migration } from "@medusajs/framework/mikro-orm/migrations";

export class Migration20260325132523 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`alter table if exists "author" drop constraint if exists "author_email_unique";`);
    this.addSql(`alter table if exists "author" add column if not exists "email" text not null;`);
    this.addSql(`CREATE UNIQUE INDEX IF NOT EXISTS "IDX_author_email_unique" ON "author" ("email") WHERE deleted_at IS NULL;`);
  }

  override async down(): Promise<void> {
    this.addSql(`drop index if exists "IDX_author_email_unique";`);
    this.addSql(`alter table if exists "author" drop column if exists "email";`);
  }

}
