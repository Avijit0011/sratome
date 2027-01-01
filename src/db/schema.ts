import {relations} from 'drizzle-orm';
import {integer, pgTable, serial, text, timestamp} from 'drizzle-orm/pg-core';

export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  uid: text('uid').notNull().unique(),
  email: text('email').notNull(),
  role: text('role').notNull().default('member'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const inquiries = pgTable('inquiries', {
  id: serial('id').primaryKey(),
  referenceId: text('reference_id').notNull().unique(),
  fullName: text('full_name').notNull(),
  businessName: text('business_name').notNull(),
  email: text('email').notNull(),
  country: text('country').notNull(),
  phone: text('phone').notNull().default(''),
  service: text('service').notNull(),
  budget: text('budget').notNull(),
  description: text('description').notNull(),
  status: text('status').notNull().default('new'),
  notes: text('notes').notNull().default(''),
  handledByUserId: integer('handled_by_user_id').references(() => users.id, {
    onDelete: 'set null',
  }),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const agencyStats = pgTable('agency_stats', {
  id: integer('id').primaryKey(),
  clientsCount: integer('clients_count').notNull().default(12),
  revenueLakhs: text('revenue_lakhs').notNull().default('2.5'),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const usersRelations = relations(users, ({many}) => ({
  handledInquiries: many(inquiries),
}));

export const inquiriesRelations = relations(inquiries, ({one}) => ({
  handler: one(users, {
    fields: [inquiries.handledByUserId],
    references: [users.id],
  }),
}));

export type UserRow = typeof users.$inferSelect;
export type InquiryRow = typeof inquiries.$inferSelect;
export type AgencyStatsRow = typeof agencyStats.$inferSelect;
