import type { Access, CollectionConfig, FieldAccess } from 'payload'
import { questions } from '../lib/onboarding'

const ownAccount: Access = ({ req }) =>
  req.user?.collection === 'users' ? { id: { equals: req.user.id } } : false

const ownPreferences: FieldAccess = ({ req }) => req.user?.collection === 'users'

export const Users: CollectionConfig = {
  slug: 'users',
  admin: { hidden: true, useAsTitle: 'email' },
  auth: { tokenExpiration: 604800, maxLoginAttempts: 5, useSessions: true },
  access: {
    admin: () => false,
    create: ({ req }) => req.context.reviveSignup === true,
    read: ownAccount,
    update: ownAccount,
    delete: () => false,
  },
  fields: [
    { name: 'firstName', type: 'text', required: true, maxLength: 60 },
    {
      name: 'preferences',
      type: 'group',
      access: { create: () => false, update: ownPreferences },
      fields: questions.map(({ key, options }) => ({
        name: key,
        type: 'select',
        options: options.map(({ value, label }) => ({ value, label })),
      })),
    },
  ],
}
