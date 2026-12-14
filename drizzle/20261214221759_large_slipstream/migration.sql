ALTER TABLE "users" RENAME TO "barbershops";--> statement-breakpoint
ALTER TABLE "appointments" RENAME COLUMN "user_id" TO "barbershop_id";--> statement-breakpoint
ALTER TABLE "haircuts" RENAME COLUMN "user_id" TO "barbershop_id";--> statement-breakpoint
ALTER TABLE "subscriptions" RENAME COLUMN "user_id" TO "barbershop_id";--> statement-breakpoint
ALTER TABLE "barbershops" RENAME CONSTRAINT "users_email_key" TO "barbershops_email_key";--> statement-breakpoint
ALTER TABLE "subscriptions" RENAME CONSTRAINT "subscriptions_user_id_key" TO "subscriptions_barbershop_id_key";