import { MigrationInterface, QueryRunner } from "typeorm";

export class Initial1763513851393 implements MigrationInterface {
    name = 'Initial1763513851393'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "users" ("id" SERIAL NOT NULL, "username" character varying NOT NULL, "email" character varying NOT NULL, "password" character varying NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_a3ffb1c0c8416b9fc6f907b7433" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "products" ("id" SERIAL NOT NULL, "name" character varying NOT NULL, "description" character varying NOT NULL, "category" character varying NOT NULL, "price" numeric NOT NULL, "images" text NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_4c88e956195bba85977da21b8f4" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "orders" ("id" SERIAL NOT NULL, "items" text NOT NULL, "totalAmount" numeric NOT NULL, "status" character varying NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "user_id" integer, CONSTRAINT "PK_4c88e956195bba85977da21b8f5" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "reviews" ("id" SERIAL NOT NULL, "rating" integer NOT NULL, "comment" character varying NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "user_id" integer, "product_id" integer, CONSTRAINT "PK_4c88e956195bba85977da21b8f6" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "orders" ADD CONSTRAINT "FK_4c88e956195bba85977da21b8f7" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "reviews" ADD CONSTRAINT "FK_4c88e956195bba85977da21b8f8" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "reviews" ADD CONSTRAINT "FK_4c88e956195bba85977da21b8f9" FOREIGN KEY ("product_id") REFERENCES "products"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`CREATE INDEX "IDX_4c88e956195bba85977da21b8fa" ON "orders" ("user_id")`);
        await queryRunner.query(`CREATE INDEX "IDX_4c88e956195bba85977da21b8fb" ON "reviews" ("user_id")`);
        await queryRunner.query(`CREATE INDEX "IDX_4c88e956195bba85977da21b8fc" ON "reviews" ("product_id")`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP INDEX "public"."IDX_4c88e956195bba85977da21b8fc"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_4c88e956195bba85977da21b8fb"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_4c88e956195bba85977da21b8fa"`);
        await queryRunner.query(`ALTER TABLE "reviews" DROP CONSTRAINT "FK_4c88e956195bba85977da21b8f9"`);
        await queryRunner.query(`ALTER TABLE "reviews" DROP CONSTRAINT "FK_4c88e956195bba85977da21b8f8"`);
        await queryRunner.query(`ALTER TABLE "orders" DROP CONSTRAINT "FK_4c88e956195bba85977da21b8f7"`);
        await queryRunner.query(`DROP TABLE "reviews"`);
        await queryRunner.query(`DROP TABLE "orders"`);
        await queryRunner.query(`DROP TABLE "products"`);
        await queryRunner.query(`DROP TABLE "users"`);
    }

}
