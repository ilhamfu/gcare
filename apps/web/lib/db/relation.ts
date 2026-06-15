import { defineRelations } from "drizzle-orm";
import * as schema from "./schema";

export const relations = defineRelations(schema, (r) => ({
  userSchema: {
    sessions: r.many.sessionSchema(),
    educations: r.many.educationSchema(),
    initialStudy: r.many.initialStudySchema(),
  },
  sessionSchema: {
    user: r.one.userSchema({
      from: r.sessionSchema.user_id,
      to: r.userSchema.id,
    }),
  },

  initialStudySchema: {
    educator: r.one.userSchema({
      from: r.initialStudySchema.educator_id,
      to: r.userSchema.id,
      optional: false,
    }),
  },
  educationSchema: {
    educator: r.one.userSchema({
      from: r.educationSchema.educator_id,
      to: r.userSchema.id,
      optional: false,
    }),
    verification: r.one.educationVerificationSchema({
      from: r.educationSchema.id,
      to: r.educationVerificationSchema.education_id,
    }),
  },

  educationVerificationSchema: {
    education: r.one.educationSchema(),
  },
}));
