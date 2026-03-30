import { Migration } from "@medusajs/framework/mikro-orm/migrations";

export class Migration20260323125552 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`alter table if exists "post" add column if not exists "status" text check ("status" in ('published', 'draft')) not null default 'draft';`);
  }

  override async down(): Promise<void> {
    this.addSql(`alter table if exists "post" drop column if exists "status";`);
  }

}
