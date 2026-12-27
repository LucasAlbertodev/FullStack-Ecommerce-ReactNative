ALTER TABLE "orders" ALTER COLUMN "status" SET DATA TYPE "public"."order_status";--> statement-breakpoint
ALTER TABLE "orders" ALTER COLUMN "status" SET DEFAULT 'New';