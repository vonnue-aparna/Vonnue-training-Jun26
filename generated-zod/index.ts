import { z } from 'zod';
import type { Prisma } from '../generated/prisma/client';

/////////////////////////////////////////
// HELPER FUNCTIONS
/////////////////////////////////////////


/////////////////////////////////////////
// ENUMS
/////////////////////////////////////////

export const TransactionIsolationLevelSchema = z.enum(['ReadUncommitted','ReadCommitted','RepeatableRead','Serializable']);

export const UserScalarFieldEnumSchema = z.enum(['id','email','passwordHash','createdAt']);

export const StudentScalarFieldEnumSchema = z.enum(['id','firstName','lastName','email','dateOfBirth','enrollmentDate']);

export const CourseScalarFieldEnumSchema = z.enum(['id','title','code','capacity']);

export const EnrollmentScalarFieldEnumSchema = z.enum(['studentId','courseId']);

export const SortOrderSchema = z.enum(['asc','desc']);

export const QueryModeSchema = z.enum(['default','insensitive']);
/////////////////////////////////////////
// MODELS
/////////////////////////////////////////

/////////////////////////////////////////
// USER SCHEMA
/////////////////////////////////////////

export const UserSchema = z.object({
  id: z.string(),
  email: z.string(),
  passwordHash: z.string(),
  createdAt: z.coerce.date(),
})

export type User = z.infer<typeof UserSchema>

/////////////////////////////////////////
// STUDENT SCHEMA
/////////////////////////////////////////

export const StudentSchema = z.object({
  id: z.string(),
  firstName: z.string(),
  lastName: z.string(),
  email: z.string(),
  dateOfBirth: z.string(),
  enrollmentDate: z.coerce.date(),
})

export type Student = z.infer<typeof StudentSchema>

/////////////////////////////////////////
// COURSE SCHEMA
/////////////////////////////////////////

export const CourseSchema = z.object({
  id: z.string(),
  title: z.string(),
  code: z.string(),
  capacity: z.number().int(),
})

export type Course = z.infer<typeof CourseSchema>

/////////////////////////////////////////
// ENROLLMENT SCHEMA
/////////////////////////////////////////

export const EnrollmentSchema = z.object({
  studentId: z.string(),
  courseId: z.string(),
})

export type Enrollment = z.infer<typeof EnrollmentSchema>

/////////////////////////////////////////
// SELECT & INCLUDE
/////////////////////////////////////////

// USER
//------------------------------------------------------

export const UserSelectSchema: z.ZodType<Prisma.UserSelect> = z.object({
  id: z.boolean().optional(),
  email: z.boolean().optional(),
  passwordHash: z.boolean().optional(),
  createdAt: z.boolean().optional(),
}).strict()

// STUDENT
//------------------------------------------------------

export const StudentIncludeSchema: z.ZodType<Prisma.StudentInclude> = z.object({
  enrollments: z.union([z.boolean(),z.lazy(() => EnrollmentFindManyArgsSchema)]).optional(),
  _count: z.union([z.boolean(),z.lazy(() => StudentCountOutputTypeArgsSchema)]).optional(),
}).strict();

export const StudentArgsSchema: z.ZodType<Prisma.StudentDefaultArgs> = z.object({
  select: z.lazy(() => StudentSelectSchema).optional(),
  include: z.lazy(() => StudentIncludeSchema).optional(),
}).strict();

export const StudentCountOutputTypeArgsSchema: z.ZodType<Prisma.StudentCountOutputTypeDefaultArgs> = z.object({
  select: z.lazy(() => StudentCountOutputTypeSelectSchema).nullish(),
}).strict();

export const StudentCountOutputTypeSelectSchema: z.ZodType<Prisma.StudentCountOutputTypeSelect> = z.object({
  enrollments: z.boolean().optional(),
}).strict();

export const StudentSelectSchema: z.ZodType<Prisma.StudentSelect> = z.object({
  id: z.boolean().optional(),
  firstName: z.boolean().optional(),
  lastName: z.boolean().optional(),
  email: z.boolean().optional(),
  dateOfBirth: z.boolean().optional(),
  enrollmentDate: z.boolean().optional(),
  enrollments: z.union([z.boolean(),z.lazy(() => EnrollmentFindManyArgsSchema)]).optional(),
  _count: z.union([z.boolean(),z.lazy(() => StudentCountOutputTypeArgsSchema)]).optional(),
}).strict()

// COURSE
//------------------------------------------------------

export const CourseIncludeSchema: z.ZodType<Prisma.CourseInclude> = z.object({
  enrollments: z.union([z.boolean(),z.lazy(() => EnrollmentFindManyArgsSchema)]).optional(),
  _count: z.union([z.boolean(),z.lazy(() => CourseCountOutputTypeArgsSchema)]).optional(),
}).strict();

export const CourseArgsSchema: z.ZodType<Prisma.CourseDefaultArgs> = z.object({
  select: z.lazy(() => CourseSelectSchema).optional(),
  include: z.lazy(() => CourseIncludeSchema).optional(),
}).strict();

export const CourseCountOutputTypeArgsSchema: z.ZodType<Prisma.CourseCountOutputTypeDefaultArgs> = z.object({
  select: z.lazy(() => CourseCountOutputTypeSelectSchema).nullish(),
}).strict();

export const CourseCountOutputTypeSelectSchema: z.ZodType<Prisma.CourseCountOutputTypeSelect> = z.object({
  enrollments: z.boolean().optional(),
}).strict();

export const CourseSelectSchema: z.ZodType<Prisma.CourseSelect> = z.object({
  id: z.boolean().optional(),
  title: z.boolean().optional(),
  code: z.boolean().optional(),
  capacity: z.boolean().optional(),
  enrollments: z.union([z.boolean(),z.lazy(() => EnrollmentFindManyArgsSchema)]).optional(),
  _count: z.union([z.boolean(),z.lazy(() => CourseCountOutputTypeArgsSchema)]).optional(),
}).strict()

// ENROLLMENT
//------------------------------------------------------

export const EnrollmentIncludeSchema: z.ZodType<Prisma.EnrollmentInclude> = z.object({
  course: z.union([z.boolean(),z.lazy(() => CourseArgsSchema)]).optional(),
  student: z.union([z.boolean(),z.lazy(() => StudentArgsSchema)]).optional(),
}).strict();

export const EnrollmentArgsSchema: z.ZodType<Prisma.EnrollmentDefaultArgs> = z.object({
  select: z.lazy(() => EnrollmentSelectSchema).optional(),
  include: z.lazy(() => EnrollmentIncludeSchema).optional(),
}).strict();

export const EnrollmentSelectSchema: z.ZodType<Prisma.EnrollmentSelect> = z.object({
  studentId: z.boolean().optional(),
  courseId: z.boolean().optional(),
  course: z.union([z.boolean(),z.lazy(() => CourseArgsSchema)]).optional(),
  student: z.union([z.boolean(),z.lazy(() => StudentArgsSchema)]).optional(),
}).strict()


/////////////////////////////////////////
// INPUT TYPES
/////////////////////////////////////////

export const UserWhereInputSchema: z.ZodType<Prisma.UserWhereInput> = z.strictObject({
  AND: z.union([ z.lazy(() => UserWhereInputSchema), z.lazy(() => UserWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => UserWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => UserWhereInputSchema), z.lazy(() => UserWhereInputSchema).array() ]).optional(),
  id: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  email: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  passwordHash: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  createdAt: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
});

export const UserOrderByWithRelationInputSchema: z.ZodType<Prisma.UserOrderByWithRelationInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  email: z.lazy(() => SortOrderSchema).optional(),
  passwordHash: z.lazy(() => SortOrderSchema).optional(),
  createdAt: z.lazy(() => SortOrderSchema).optional(),
});

export const UserWhereUniqueInputSchema: z.ZodType<Prisma.UserWhereUniqueInput> = z.union([
  z.object({
    id: z.string(),
    email: z.string(),
  }),
  z.object({
    id: z.string(),
  }),
  z.object({
    email: z.string(),
  }),
])
.and(z.strictObject({
  id: z.string().optional(),
  email: z.string().optional(),
  AND: z.union([ z.lazy(() => UserWhereInputSchema), z.lazy(() => UserWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => UserWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => UserWhereInputSchema), z.lazy(() => UserWhereInputSchema).array() ]).optional(),
  passwordHash: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  createdAt: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
}));

export const UserOrderByWithAggregationInputSchema: z.ZodType<Prisma.UserOrderByWithAggregationInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  email: z.lazy(() => SortOrderSchema).optional(),
  passwordHash: z.lazy(() => SortOrderSchema).optional(),
  createdAt: z.lazy(() => SortOrderSchema).optional(),
  _count: z.lazy(() => UserCountOrderByAggregateInputSchema).optional(),
  _max: z.lazy(() => UserMaxOrderByAggregateInputSchema).optional(),
  _min: z.lazy(() => UserMinOrderByAggregateInputSchema).optional(),
});

export const UserScalarWhereWithAggregatesInputSchema: z.ZodType<Prisma.UserScalarWhereWithAggregatesInput> = z.strictObject({
  AND: z.union([ z.lazy(() => UserScalarWhereWithAggregatesInputSchema), z.lazy(() => UserScalarWhereWithAggregatesInputSchema).array() ]).optional(),
  OR: z.lazy(() => UserScalarWhereWithAggregatesInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => UserScalarWhereWithAggregatesInputSchema), z.lazy(() => UserScalarWhereWithAggregatesInputSchema).array() ]).optional(),
  id: z.union([ z.lazy(() => StringWithAggregatesFilterSchema), z.string() ]).optional(),
  email: z.union([ z.lazy(() => StringWithAggregatesFilterSchema), z.string() ]).optional(),
  passwordHash: z.union([ z.lazy(() => StringWithAggregatesFilterSchema), z.string() ]).optional(),
  createdAt: z.union([ z.lazy(() => DateTimeWithAggregatesFilterSchema), z.coerce.date() ]).optional(),
});

export const StudentWhereInputSchema: z.ZodType<Prisma.StudentWhereInput> = z.strictObject({
  AND: z.union([ z.lazy(() => StudentWhereInputSchema), z.lazy(() => StudentWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => StudentWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => StudentWhereInputSchema), z.lazy(() => StudentWhereInputSchema).array() ]).optional(),
  id: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  firstName: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  lastName: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  email: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  dateOfBirth: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  enrollmentDate: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  enrollments: z.lazy(() => EnrollmentListRelationFilterSchema).optional(),
});

export const StudentOrderByWithRelationInputSchema: z.ZodType<Prisma.StudentOrderByWithRelationInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  firstName: z.lazy(() => SortOrderSchema).optional(),
  lastName: z.lazy(() => SortOrderSchema).optional(),
  email: z.lazy(() => SortOrderSchema).optional(),
  dateOfBirth: z.lazy(() => SortOrderSchema).optional(),
  enrollmentDate: z.lazy(() => SortOrderSchema).optional(),
  enrollments: z.lazy(() => EnrollmentOrderByRelationAggregateInputSchema).optional(),
});

export const StudentWhereUniqueInputSchema: z.ZodType<Prisma.StudentWhereUniqueInput> = z.union([
  z.object({
    id: z.string(),
    email: z.string(),
  }),
  z.object({
    id: z.string(),
  }),
  z.object({
    email: z.string(),
  }),
])
.and(z.strictObject({
  id: z.string().optional(),
  email: z.string().optional(),
  AND: z.union([ z.lazy(() => StudentWhereInputSchema), z.lazy(() => StudentWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => StudentWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => StudentWhereInputSchema), z.lazy(() => StudentWhereInputSchema).array() ]).optional(),
  firstName: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  lastName: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  dateOfBirth: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  enrollmentDate: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  enrollments: z.lazy(() => EnrollmentListRelationFilterSchema).optional(),
}));

export const StudentOrderByWithAggregationInputSchema: z.ZodType<Prisma.StudentOrderByWithAggregationInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  firstName: z.lazy(() => SortOrderSchema).optional(),
  lastName: z.lazy(() => SortOrderSchema).optional(),
  email: z.lazy(() => SortOrderSchema).optional(),
  dateOfBirth: z.lazy(() => SortOrderSchema).optional(),
  enrollmentDate: z.lazy(() => SortOrderSchema).optional(),
  _count: z.lazy(() => StudentCountOrderByAggregateInputSchema).optional(),
  _max: z.lazy(() => StudentMaxOrderByAggregateInputSchema).optional(),
  _min: z.lazy(() => StudentMinOrderByAggregateInputSchema).optional(),
});

export const StudentScalarWhereWithAggregatesInputSchema: z.ZodType<Prisma.StudentScalarWhereWithAggregatesInput> = z.strictObject({
  AND: z.union([ z.lazy(() => StudentScalarWhereWithAggregatesInputSchema), z.lazy(() => StudentScalarWhereWithAggregatesInputSchema).array() ]).optional(),
  OR: z.lazy(() => StudentScalarWhereWithAggregatesInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => StudentScalarWhereWithAggregatesInputSchema), z.lazy(() => StudentScalarWhereWithAggregatesInputSchema).array() ]).optional(),
  id: z.union([ z.lazy(() => StringWithAggregatesFilterSchema), z.string() ]).optional(),
  firstName: z.union([ z.lazy(() => StringWithAggregatesFilterSchema), z.string() ]).optional(),
  lastName: z.union([ z.lazy(() => StringWithAggregatesFilterSchema), z.string() ]).optional(),
  email: z.union([ z.lazy(() => StringWithAggregatesFilterSchema), z.string() ]).optional(),
  dateOfBirth: z.union([ z.lazy(() => StringWithAggregatesFilterSchema), z.string() ]).optional(),
  enrollmentDate: z.union([ z.lazy(() => DateTimeWithAggregatesFilterSchema), z.coerce.date() ]).optional(),
});

export const CourseWhereInputSchema: z.ZodType<Prisma.CourseWhereInput> = z.strictObject({
  AND: z.union([ z.lazy(() => CourseWhereInputSchema), z.lazy(() => CourseWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => CourseWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => CourseWhereInputSchema), z.lazy(() => CourseWhereInputSchema).array() ]).optional(),
  id: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  title: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  code: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  capacity: z.union([ z.lazy(() => IntFilterSchema), z.number() ]).optional(),
  enrollments: z.lazy(() => EnrollmentListRelationFilterSchema).optional(),
});

export const CourseOrderByWithRelationInputSchema: z.ZodType<Prisma.CourseOrderByWithRelationInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  title: z.lazy(() => SortOrderSchema).optional(),
  code: z.lazy(() => SortOrderSchema).optional(),
  capacity: z.lazy(() => SortOrderSchema).optional(),
  enrollments: z.lazy(() => EnrollmentOrderByRelationAggregateInputSchema).optional(),
});

export const CourseWhereUniqueInputSchema: z.ZodType<Prisma.CourseWhereUniqueInput> = z.union([
  z.object({
    id: z.string(),
    code: z.string(),
  }),
  z.object({
    id: z.string(),
  }),
  z.object({
    code: z.string(),
  }),
])
.and(z.strictObject({
  id: z.string().optional(),
  code: z.string().optional(),
  AND: z.union([ z.lazy(() => CourseWhereInputSchema), z.lazy(() => CourseWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => CourseWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => CourseWhereInputSchema), z.lazy(() => CourseWhereInputSchema).array() ]).optional(),
  title: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  capacity: z.union([ z.lazy(() => IntFilterSchema), z.number().int() ]).optional(),
  enrollments: z.lazy(() => EnrollmentListRelationFilterSchema).optional(),
}));

export const CourseOrderByWithAggregationInputSchema: z.ZodType<Prisma.CourseOrderByWithAggregationInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  title: z.lazy(() => SortOrderSchema).optional(),
  code: z.lazy(() => SortOrderSchema).optional(),
  capacity: z.lazy(() => SortOrderSchema).optional(),
  _count: z.lazy(() => CourseCountOrderByAggregateInputSchema).optional(),
  _avg: z.lazy(() => CourseAvgOrderByAggregateInputSchema).optional(),
  _max: z.lazy(() => CourseMaxOrderByAggregateInputSchema).optional(),
  _min: z.lazy(() => CourseMinOrderByAggregateInputSchema).optional(),
  _sum: z.lazy(() => CourseSumOrderByAggregateInputSchema).optional(),
});

export const CourseScalarWhereWithAggregatesInputSchema: z.ZodType<Prisma.CourseScalarWhereWithAggregatesInput> = z.strictObject({
  AND: z.union([ z.lazy(() => CourseScalarWhereWithAggregatesInputSchema), z.lazy(() => CourseScalarWhereWithAggregatesInputSchema).array() ]).optional(),
  OR: z.lazy(() => CourseScalarWhereWithAggregatesInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => CourseScalarWhereWithAggregatesInputSchema), z.lazy(() => CourseScalarWhereWithAggregatesInputSchema).array() ]).optional(),
  id: z.union([ z.lazy(() => StringWithAggregatesFilterSchema), z.string() ]).optional(),
  title: z.union([ z.lazy(() => StringWithAggregatesFilterSchema), z.string() ]).optional(),
  code: z.union([ z.lazy(() => StringWithAggregatesFilterSchema), z.string() ]).optional(),
  capacity: z.union([ z.lazy(() => IntWithAggregatesFilterSchema), z.number() ]).optional(),
});

export const EnrollmentWhereInputSchema: z.ZodType<Prisma.EnrollmentWhereInput> = z.strictObject({
  AND: z.union([ z.lazy(() => EnrollmentWhereInputSchema), z.lazy(() => EnrollmentWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => EnrollmentWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => EnrollmentWhereInputSchema), z.lazy(() => EnrollmentWhereInputSchema).array() ]).optional(),
  studentId: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  courseId: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  course: z.union([ z.lazy(() => CourseScalarRelationFilterSchema), z.lazy(() => CourseWhereInputSchema) ]).optional(),
  student: z.union([ z.lazy(() => StudentScalarRelationFilterSchema), z.lazy(() => StudentWhereInputSchema) ]).optional(),
});

export const EnrollmentOrderByWithRelationInputSchema: z.ZodType<Prisma.EnrollmentOrderByWithRelationInput> = z.strictObject({
  studentId: z.lazy(() => SortOrderSchema).optional(),
  courseId: z.lazy(() => SortOrderSchema).optional(),
  course: z.lazy(() => CourseOrderByWithRelationInputSchema).optional(),
  student: z.lazy(() => StudentOrderByWithRelationInputSchema).optional(),
});

export const EnrollmentWhereUniqueInputSchema: z.ZodType<Prisma.EnrollmentWhereUniqueInput> = z.object({
  studentId_courseId: z.lazy(() => EnrollmentStudentIdCourseIdCompoundUniqueInputSchema),
})
.and(z.strictObject({
  studentId_courseId: z.lazy(() => EnrollmentStudentIdCourseIdCompoundUniqueInputSchema).optional(),
  AND: z.union([ z.lazy(() => EnrollmentWhereInputSchema), z.lazy(() => EnrollmentWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => EnrollmentWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => EnrollmentWhereInputSchema), z.lazy(() => EnrollmentWhereInputSchema).array() ]).optional(),
  studentId: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  courseId: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  course: z.union([ z.lazy(() => CourseScalarRelationFilterSchema), z.lazy(() => CourseWhereInputSchema) ]).optional(),
  student: z.union([ z.lazy(() => StudentScalarRelationFilterSchema), z.lazy(() => StudentWhereInputSchema) ]).optional(),
}));

export const EnrollmentOrderByWithAggregationInputSchema: z.ZodType<Prisma.EnrollmentOrderByWithAggregationInput> = z.strictObject({
  studentId: z.lazy(() => SortOrderSchema).optional(),
  courseId: z.lazy(() => SortOrderSchema).optional(),
  _count: z.lazy(() => EnrollmentCountOrderByAggregateInputSchema).optional(),
  _max: z.lazy(() => EnrollmentMaxOrderByAggregateInputSchema).optional(),
  _min: z.lazy(() => EnrollmentMinOrderByAggregateInputSchema).optional(),
});

export const EnrollmentScalarWhereWithAggregatesInputSchema: z.ZodType<Prisma.EnrollmentScalarWhereWithAggregatesInput> = z.strictObject({
  AND: z.union([ z.lazy(() => EnrollmentScalarWhereWithAggregatesInputSchema), z.lazy(() => EnrollmentScalarWhereWithAggregatesInputSchema).array() ]).optional(),
  OR: z.lazy(() => EnrollmentScalarWhereWithAggregatesInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => EnrollmentScalarWhereWithAggregatesInputSchema), z.lazy(() => EnrollmentScalarWhereWithAggregatesInputSchema).array() ]).optional(),
  studentId: z.union([ z.lazy(() => StringWithAggregatesFilterSchema), z.string() ]).optional(),
  courseId: z.union([ z.lazy(() => StringWithAggregatesFilterSchema), z.string() ]).optional(),
});

export const UserCreateInputSchema: z.ZodType<Prisma.UserCreateInput> = z.strictObject({
  id: z.string(),
  email: z.string(),
  passwordHash: z.string(),
  createdAt: z.coerce.date().optional(),
});

export const UserUncheckedCreateInputSchema: z.ZodType<Prisma.UserUncheckedCreateInput> = z.strictObject({
  id: z.string(),
  email: z.string(),
  passwordHash: z.string(),
  createdAt: z.coerce.date().optional(),
});

export const UserUpdateInputSchema: z.ZodType<Prisma.UserUpdateInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  email: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  passwordHash: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
});

export const UserUncheckedUpdateInputSchema: z.ZodType<Prisma.UserUncheckedUpdateInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  email: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  passwordHash: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
});

export const UserCreateManyInputSchema: z.ZodType<Prisma.UserCreateManyInput> = z.strictObject({
  id: z.string(),
  email: z.string(),
  passwordHash: z.string(),
  createdAt: z.coerce.date().optional(),
});

export const UserUpdateManyMutationInputSchema: z.ZodType<Prisma.UserUpdateManyMutationInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  email: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  passwordHash: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
});

export const UserUncheckedUpdateManyInputSchema: z.ZodType<Prisma.UserUncheckedUpdateManyInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  email: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  passwordHash: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
});

export const StudentCreateInputSchema: z.ZodType<Prisma.StudentCreateInput> = z.strictObject({
  id: z.string(),
  firstName: z.string(),
  lastName: z.string(),
  email: z.string(),
  dateOfBirth: z.string(),
  enrollmentDate: z.coerce.date().optional(),
  enrollments: z.lazy(() => EnrollmentCreateNestedManyWithoutStudentInputSchema).optional(),
});

export const StudentUncheckedCreateInputSchema: z.ZodType<Prisma.StudentUncheckedCreateInput> = z.strictObject({
  id: z.string(),
  firstName: z.string(),
  lastName: z.string(),
  email: z.string(),
  dateOfBirth: z.string(),
  enrollmentDate: z.coerce.date().optional(),
  enrollments: z.lazy(() => EnrollmentUncheckedCreateNestedManyWithoutStudentInputSchema).optional(),
});

export const StudentUpdateInputSchema: z.ZodType<Prisma.StudentUpdateInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  firstName: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  lastName: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  email: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  dateOfBirth: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  enrollmentDate: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  enrollments: z.lazy(() => EnrollmentUpdateManyWithoutStudentNestedInputSchema).optional(),
});

export const StudentUncheckedUpdateInputSchema: z.ZodType<Prisma.StudentUncheckedUpdateInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  firstName: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  lastName: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  email: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  dateOfBirth: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  enrollmentDate: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  enrollments: z.lazy(() => EnrollmentUncheckedUpdateManyWithoutStudentNestedInputSchema).optional(),
});

export const StudentCreateManyInputSchema: z.ZodType<Prisma.StudentCreateManyInput> = z.strictObject({
  id: z.string(),
  firstName: z.string(),
  lastName: z.string(),
  email: z.string(),
  dateOfBirth: z.string(),
  enrollmentDate: z.coerce.date().optional(),
});

export const StudentUpdateManyMutationInputSchema: z.ZodType<Prisma.StudentUpdateManyMutationInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  firstName: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  lastName: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  email: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  dateOfBirth: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  enrollmentDate: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
});

export const StudentUncheckedUpdateManyInputSchema: z.ZodType<Prisma.StudentUncheckedUpdateManyInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  firstName: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  lastName: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  email: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  dateOfBirth: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  enrollmentDate: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
});

export const CourseCreateInputSchema: z.ZodType<Prisma.CourseCreateInput> = z.strictObject({
  id: z.string(),
  title: z.string(),
  code: z.string(),
  capacity: z.number().int(),
  enrollments: z.lazy(() => EnrollmentCreateNestedManyWithoutCourseInputSchema).optional(),
});

export const CourseUncheckedCreateInputSchema: z.ZodType<Prisma.CourseUncheckedCreateInput> = z.strictObject({
  id: z.string(),
  title: z.string(),
  code: z.string(),
  capacity: z.number().int(),
  enrollments: z.lazy(() => EnrollmentUncheckedCreateNestedManyWithoutCourseInputSchema).optional(),
});

export const CourseUpdateInputSchema: z.ZodType<Prisma.CourseUpdateInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  title: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  code: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  capacity: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  enrollments: z.lazy(() => EnrollmentUpdateManyWithoutCourseNestedInputSchema).optional(),
});

export const CourseUncheckedUpdateInputSchema: z.ZodType<Prisma.CourseUncheckedUpdateInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  title: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  code: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  capacity: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  enrollments: z.lazy(() => EnrollmentUncheckedUpdateManyWithoutCourseNestedInputSchema).optional(),
});

export const CourseCreateManyInputSchema: z.ZodType<Prisma.CourseCreateManyInput> = z.strictObject({
  id: z.string(),
  title: z.string(),
  code: z.string(),
  capacity: z.number().int(),
});

export const CourseUpdateManyMutationInputSchema: z.ZodType<Prisma.CourseUpdateManyMutationInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  title: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  code: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  capacity: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
});

export const CourseUncheckedUpdateManyInputSchema: z.ZodType<Prisma.CourseUncheckedUpdateManyInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  title: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  code: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  capacity: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
});

export const EnrollmentCreateInputSchema: z.ZodType<Prisma.EnrollmentCreateInput> = z.strictObject({
  course: z.lazy(() => CourseCreateNestedOneWithoutEnrollmentsInputSchema),
  student: z.lazy(() => StudentCreateNestedOneWithoutEnrollmentsInputSchema),
});

export const EnrollmentUncheckedCreateInputSchema: z.ZodType<Prisma.EnrollmentUncheckedCreateInput> = z.strictObject({
  studentId: z.string(),
  courseId: z.string(),
});

export const EnrollmentUpdateInputSchema: z.ZodType<Prisma.EnrollmentUpdateInput> = z.strictObject({
  course: z.lazy(() => CourseUpdateOneRequiredWithoutEnrollmentsNestedInputSchema).optional(),
  student: z.lazy(() => StudentUpdateOneRequiredWithoutEnrollmentsNestedInputSchema).optional(),
});

export const EnrollmentUncheckedUpdateInputSchema: z.ZodType<Prisma.EnrollmentUncheckedUpdateInput> = z.strictObject({
  studentId: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  courseId: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
});

export const EnrollmentCreateManyInputSchema: z.ZodType<Prisma.EnrollmentCreateManyInput> = z.strictObject({
  studentId: z.string(),
  courseId: z.string(),
});

export const EnrollmentUpdateManyMutationInputSchema: z.ZodType<Prisma.EnrollmentUpdateManyMutationInput> = z.strictObject({
});

export const EnrollmentUncheckedUpdateManyInputSchema: z.ZodType<Prisma.EnrollmentUncheckedUpdateManyInput> = z.strictObject({
  studentId: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  courseId: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
});

export const StringFilterSchema: z.ZodType<Prisma.StringFilter> = z.strictObject({
  equals: z.string().optional(),
  in: z.string().array().optional(),
  notIn: z.string().array().optional(),
  lt: z.string().optional(),
  lte: z.string().optional(),
  gt: z.string().optional(),
  gte: z.string().optional(),
  contains: z.string().optional(),
  startsWith: z.string().optional(),
  endsWith: z.string().optional(),
  mode: z.lazy(() => QueryModeSchema).optional(),
  not: z.union([ z.string(),z.lazy(() => NestedStringFilterSchema) ]).optional(),
});

export const DateTimeFilterSchema: z.ZodType<Prisma.DateTimeFilter> = z.strictObject({
  equals: z.coerce.date().optional(),
  in: z.coerce.date().array().optional(),
  notIn: z.coerce.date().array().optional(),
  lt: z.coerce.date().optional(),
  lte: z.coerce.date().optional(),
  gt: z.coerce.date().optional(),
  gte: z.coerce.date().optional(),
  not: z.union([ z.coerce.date(),z.lazy(() => NestedDateTimeFilterSchema) ]).optional(),
});

export const UserCountOrderByAggregateInputSchema: z.ZodType<Prisma.UserCountOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  email: z.lazy(() => SortOrderSchema).optional(),
  passwordHash: z.lazy(() => SortOrderSchema).optional(),
  createdAt: z.lazy(() => SortOrderSchema).optional(),
});

export const UserMaxOrderByAggregateInputSchema: z.ZodType<Prisma.UserMaxOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  email: z.lazy(() => SortOrderSchema).optional(),
  passwordHash: z.lazy(() => SortOrderSchema).optional(),
  createdAt: z.lazy(() => SortOrderSchema).optional(),
});

export const UserMinOrderByAggregateInputSchema: z.ZodType<Prisma.UserMinOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  email: z.lazy(() => SortOrderSchema).optional(),
  passwordHash: z.lazy(() => SortOrderSchema).optional(),
  createdAt: z.lazy(() => SortOrderSchema).optional(),
});

export const StringWithAggregatesFilterSchema: z.ZodType<Prisma.StringWithAggregatesFilter> = z.strictObject({
  equals: z.string().optional(),
  in: z.string().array().optional(),
  notIn: z.string().array().optional(),
  lt: z.string().optional(),
  lte: z.string().optional(),
  gt: z.string().optional(),
  gte: z.string().optional(),
  contains: z.string().optional(),
  startsWith: z.string().optional(),
  endsWith: z.string().optional(),
  mode: z.lazy(() => QueryModeSchema).optional(),
  not: z.union([ z.string(),z.lazy(() => NestedStringWithAggregatesFilterSchema) ]).optional(),
  _count: z.lazy(() => NestedIntFilterSchema).optional(),
  _min: z.lazy(() => NestedStringFilterSchema).optional(),
  _max: z.lazy(() => NestedStringFilterSchema).optional(),
});

export const DateTimeWithAggregatesFilterSchema: z.ZodType<Prisma.DateTimeWithAggregatesFilter> = z.strictObject({
  equals: z.coerce.date().optional(),
  in: z.coerce.date().array().optional(),
  notIn: z.coerce.date().array().optional(),
  lt: z.coerce.date().optional(),
  lte: z.coerce.date().optional(),
  gt: z.coerce.date().optional(),
  gte: z.coerce.date().optional(),
  not: z.union([ z.coerce.date(),z.lazy(() => NestedDateTimeWithAggregatesFilterSchema) ]).optional(),
  _count: z.lazy(() => NestedIntFilterSchema).optional(),
  _min: z.lazy(() => NestedDateTimeFilterSchema).optional(),
  _max: z.lazy(() => NestedDateTimeFilterSchema).optional(),
});

export const EnrollmentListRelationFilterSchema: z.ZodType<Prisma.EnrollmentListRelationFilter> = z.strictObject({
  every: z.lazy(() => EnrollmentWhereInputSchema).optional(),
  some: z.lazy(() => EnrollmentWhereInputSchema).optional(),
  none: z.lazy(() => EnrollmentWhereInputSchema).optional(),
});

export const EnrollmentOrderByRelationAggregateInputSchema: z.ZodType<Prisma.EnrollmentOrderByRelationAggregateInput> = z.strictObject({
  _count: z.lazy(() => SortOrderSchema).optional(),
});

export const StudentCountOrderByAggregateInputSchema: z.ZodType<Prisma.StudentCountOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  firstName: z.lazy(() => SortOrderSchema).optional(),
  lastName: z.lazy(() => SortOrderSchema).optional(),
  email: z.lazy(() => SortOrderSchema).optional(),
  dateOfBirth: z.lazy(() => SortOrderSchema).optional(),
  enrollmentDate: z.lazy(() => SortOrderSchema).optional(),
});

export const StudentMaxOrderByAggregateInputSchema: z.ZodType<Prisma.StudentMaxOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  firstName: z.lazy(() => SortOrderSchema).optional(),
  lastName: z.lazy(() => SortOrderSchema).optional(),
  email: z.lazy(() => SortOrderSchema).optional(),
  dateOfBirth: z.lazy(() => SortOrderSchema).optional(),
  enrollmentDate: z.lazy(() => SortOrderSchema).optional(),
});

export const StudentMinOrderByAggregateInputSchema: z.ZodType<Prisma.StudentMinOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  firstName: z.lazy(() => SortOrderSchema).optional(),
  lastName: z.lazy(() => SortOrderSchema).optional(),
  email: z.lazy(() => SortOrderSchema).optional(),
  dateOfBirth: z.lazy(() => SortOrderSchema).optional(),
  enrollmentDate: z.lazy(() => SortOrderSchema).optional(),
});

export const IntFilterSchema: z.ZodType<Prisma.IntFilter> = z.strictObject({
  equals: z.number().optional(),
  in: z.number().array().optional(),
  notIn: z.number().array().optional(),
  lt: z.number().optional(),
  lte: z.number().optional(),
  gt: z.number().optional(),
  gte: z.number().optional(),
  not: z.union([ z.number(),z.lazy(() => NestedIntFilterSchema) ]).optional(),
});

export const CourseCountOrderByAggregateInputSchema: z.ZodType<Prisma.CourseCountOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  title: z.lazy(() => SortOrderSchema).optional(),
  code: z.lazy(() => SortOrderSchema).optional(),
  capacity: z.lazy(() => SortOrderSchema).optional(),
});

export const CourseAvgOrderByAggregateInputSchema: z.ZodType<Prisma.CourseAvgOrderByAggregateInput> = z.strictObject({
  capacity: z.lazy(() => SortOrderSchema).optional(),
});

export const CourseMaxOrderByAggregateInputSchema: z.ZodType<Prisma.CourseMaxOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  title: z.lazy(() => SortOrderSchema).optional(),
  code: z.lazy(() => SortOrderSchema).optional(),
  capacity: z.lazy(() => SortOrderSchema).optional(),
});

export const CourseMinOrderByAggregateInputSchema: z.ZodType<Prisma.CourseMinOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  title: z.lazy(() => SortOrderSchema).optional(),
  code: z.lazy(() => SortOrderSchema).optional(),
  capacity: z.lazy(() => SortOrderSchema).optional(),
});

export const CourseSumOrderByAggregateInputSchema: z.ZodType<Prisma.CourseSumOrderByAggregateInput> = z.strictObject({
  capacity: z.lazy(() => SortOrderSchema).optional(),
});

export const IntWithAggregatesFilterSchema: z.ZodType<Prisma.IntWithAggregatesFilter> = z.strictObject({
  equals: z.number().optional(),
  in: z.number().array().optional(),
  notIn: z.number().array().optional(),
  lt: z.number().optional(),
  lte: z.number().optional(),
  gt: z.number().optional(),
  gte: z.number().optional(),
  not: z.union([ z.number(),z.lazy(() => NestedIntWithAggregatesFilterSchema) ]).optional(),
  _count: z.lazy(() => NestedIntFilterSchema).optional(),
  _avg: z.lazy(() => NestedFloatFilterSchema).optional(),
  _sum: z.lazy(() => NestedIntFilterSchema).optional(),
  _min: z.lazy(() => NestedIntFilterSchema).optional(),
  _max: z.lazy(() => NestedIntFilterSchema).optional(),
});

export const CourseScalarRelationFilterSchema: z.ZodType<Prisma.CourseScalarRelationFilter> = z.strictObject({
  is: z.lazy(() => CourseWhereInputSchema).optional(),
  isNot: z.lazy(() => CourseWhereInputSchema).optional(),
});

export const StudentScalarRelationFilterSchema: z.ZodType<Prisma.StudentScalarRelationFilter> = z.strictObject({
  is: z.lazy(() => StudentWhereInputSchema).optional(),
  isNot: z.lazy(() => StudentWhereInputSchema).optional(),
});

export const EnrollmentStudentIdCourseIdCompoundUniqueInputSchema: z.ZodType<Prisma.EnrollmentStudentIdCourseIdCompoundUniqueInput> = z.strictObject({
  studentId: z.string(),
  courseId: z.string(),
});

export const EnrollmentCountOrderByAggregateInputSchema: z.ZodType<Prisma.EnrollmentCountOrderByAggregateInput> = z.strictObject({
  studentId: z.lazy(() => SortOrderSchema).optional(),
  courseId: z.lazy(() => SortOrderSchema).optional(),
});

export const EnrollmentMaxOrderByAggregateInputSchema: z.ZodType<Prisma.EnrollmentMaxOrderByAggregateInput> = z.strictObject({
  studentId: z.lazy(() => SortOrderSchema).optional(),
  courseId: z.lazy(() => SortOrderSchema).optional(),
});

export const EnrollmentMinOrderByAggregateInputSchema: z.ZodType<Prisma.EnrollmentMinOrderByAggregateInput> = z.strictObject({
  studentId: z.lazy(() => SortOrderSchema).optional(),
  courseId: z.lazy(() => SortOrderSchema).optional(),
});

export const StringFieldUpdateOperationsInputSchema: z.ZodType<Prisma.StringFieldUpdateOperationsInput> = z.strictObject({
  set: z.string().optional(),
});

export const DateTimeFieldUpdateOperationsInputSchema: z.ZodType<Prisma.DateTimeFieldUpdateOperationsInput> = z.strictObject({
  set: z.coerce.date().optional(),
});

export const EnrollmentCreateNestedManyWithoutStudentInputSchema: z.ZodType<Prisma.EnrollmentCreateNestedManyWithoutStudentInput> = z.strictObject({
  create: z.union([ z.lazy(() => EnrollmentCreateWithoutStudentInputSchema), z.lazy(() => EnrollmentCreateWithoutStudentInputSchema).array(), z.lazy(() => EnrollmentUncheckedCreateWithoutStudentInputSchema), z.lazy(() => EnrollmentUncheckedCreateWithoutStudentInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => EnrollmentCreateOrConnectWithoutStudentInputSchema), z.lazy(() => EnrollmentCreateOrConnectWithoutStudentInputSchema).array() ]).optional(),
  createMany: z.lazy(() => EnrollmentCreateManyStudentInputEnvelopeSchema).optional(),
  connect: z.union([ z.lazy(() => EnrollmentWhereUniqueInputSchema), z.lazy(() => EnrollmentWhereUniqueInputSchema).array() ]).optional(),
});

export const EnrollmentUncheckedCreateNestedManyWithoutStudentInputSchema: z.ZodType<Prisma.EnrollmentUncheckedCreateNestedManyWithoutStudentInput> = z.strictObject({
  create: z.union([ z.lazy(() => EnrollmentCreateWithoutStudentInputSchema), z.lazy(() => EnrollmentCreateWithoutStudentInputSchema).array(), z.lazy(() => EnrollmentUncheckedCreateWithoutStudentInputSchema), z.lazy(() => EnrollmentUncheckedCreateWithoutStudentInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => EnrollmentCreateOrConnectWithoutStudentInputSchema), z.lazy(() => EnrollmentCreateOrConnectWithoutStudentInputSchema).array() ]).optional(),
  createMany: z.lazy(() => EnrollmentCreateManyStudentInputEnvelopeSchema).optional(),
  connect: z.union([ z.lazy(() => EnrollmentWhereUniqueInputSchema), z.lazy(() => EnrollmentWhereUniqueInputSchema).array() ]).optional(),
});

export const EnrollmentUpdateManyWithoutStudentNestedInputSchema: z.ZodType<Prisma.EnrollmentUpdateManyWithoutStudentNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => EnrollmentCreateWithoutStudentInputSchema), z.lazy(() => EnrollmentCreateWithoutStudentInputSchema).array(), z.lazy(() => EnrollmentUncheckedCreateWithoutStudentInputSchema), z.lazy(() => EnrollmentUncheckedCreateWithoutStudentInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => EnrollmentCreateOrConnectWithoutStudentInputSchema), z.lazy(() => EnrollmentCreateOrConnectWithoutStudentInputSchema).array() ]).optional(),
  upsert: z.union([ z.lazy(() => EnrollmentUpsertWithWhereUniqueWithoutStudentInputSchema), z.lazy(() => EnrollmentUpsertWithWhereUniqueWithoutStudentInputSchema).array() ]).optional(),
  createMany: z.lazy(() => EnrollmentCreateManyStudentInputEnvelopeSchema).optional(),
  set: z.union([ z.lazy(() => EnrollmentWhereUniqueInputSchema), z.lazy(() => EnrollmentWhereUniqueInputSchema).array() ]).optional(),
  disconnect: z.union([ z.lazy(() => EnrollmentWhereUniqueInputSchema), z.lazy(() => EnrollmentWhereUniqueInputSchema).array() ]).optional(),
  delete: z.union([ z.lazy(() => EnrollmentWhereUniqueInputSchema), z.lazy(() => EnrollmentWhereUniqueInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => EnrollmentWhereUniqueInputSchema), z.lazy(() => EnrollmentWhereUniqueInputSchema).array() ]).optional(),
  update: z.union([ z.lazy(() => EnrollmentUpdateWithWhereUniqueWithoutStudentInputSchema), z.lazy(() => EnrollmentUpdateWithWhereUniqueWithoutStudentInputSchema).array() ]).optional(),
  updateMany: z.union([ z.lazy(() => EnrollmentUpdateManyWithWhereWithoutStudentInputSchema), z.lazy(() => EnrollmentUpdateManyWithWhereWithoutStudentInputSchema).array() ]).optional(),
  deleteMany: z.union([ z.lazy(() => EnrollmentScalarWhereInputSchema), z.lazy(() => EnrollmentScalarWhereInputSchema).array() ]).optional(),
});

export const EnrollmentUncheckedUpdateManyWithoutStudentNestedInputSchema: z.ZodType<Prisma.EnrollmentUncheckedUpdateManyWithoutStudentNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => EnrollmentCreateWithoutStudentInputSchema), z.lazy(() => EnrollmentCreateWithoutStudentInputSchema).array(), z.lazy(() => EnrollmentUncheckedCreateWithoutStudentInputSchema), z.lazy(() => EnrollmentUncheckedCreateWithoutStudentInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => EnrollmentCreateOrConnectWithoutStudentInputSchema), z.lazy(() => EnrollmentCreateOrConnectWithoutStudentInputSchema).array() ]).optional(),
  upsert: z.union([ z.lazy(() => EnrollmentUpsertWithWhereUniqueWithoutStudentInputSchema), z.lazy(() => EnrollmentUpsertWithWhereUniqueWithoutStudentInputSchema).array() ]).optional(),
  createMany: z.lazy(() => EnrollmentCreateManyStudentInputEnvelopeSchema).optional(),
  set: z.union([ z.lazy(() => EnrollmentWhereUniqueInputSchema), z.lazy(() => EnrollmentWhereUniqueInputSchema).array() ]).optional(),
  disconnect: z.union([ z.lazy(() => EnrollmentWhereUniqueInputSchema), z.lazy(() => EnrollmentWhereUniqueInputSchema).array() ]).optional(),
  delete: z.union([ z.lazy(() => EnrollmentWhereUniqueInputSchema), z.lazy(() => EnrollmentWhereUniqueInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => EnrollmentWhereUniqueInputSchema), z.lazy(() => EnrollmentWhereUniqueInputSchema).array() ]).optional(),
  update: z.union([ z.lazy(() => EnrollmentUpdateWithWhereUniqueWithoutStudentInputSchema), z.lazy(() => EnrollmentUpdateWithWhereUniqueWithoutStudentInputSchema).array() ]).optional(),
  updateMany: z.union([ z.lazy(() => EnrollmentUpdateManyWithWhereWithoutStudentInputSchema), z.lazy(() => EnrollmentUpdateManyWithWhereWithoutStudentInputSchema).array() ]).optional(),
  deleteMany: z.union([ z.lazy(() => EnrollmentScalarWhereInputSchema), z.lazy(() => EnrollmentScalarWhereInputSchema).array() ]).optional(),
});

export const EnrollmentCreateNestedManyWithoutCourseInputSchema: z.ZodType<Prisma.EnrollmentCreateNestedManyWithoutCourseInput> = z.strictObject({
  create: z.union([ z.lazy(() => EnrollmentCreateWithoutCourseInputSchema), z.lazy(() => EnrollmentCreateWithoutCourseInputSchema).array(), z.lazy(() => EnrollmentUncheckedCreateWithoutCourseInputSchema), z.lazy(() => EnrollmentUncheckedCreateWithoutCourseInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => EnrollmentCreateOrConnectWithoutCourseInputSchema), z.lazy(() => EnrollmentCreateOrConnectWithoutCourseInputSchema).array() ]).optional(),
  createMany: z.lazy(() => EnrollmentCreateManyCourseInputEnvelopeSchema).optional(),
  connect: z.union([ z.lazy(() => EnrollmentWhereUniqueInputSchema), z.lazy(() => EnrollmentWhereUniqueInputSchema).array() ]).optional(),
});

export const EnrollmentUncheckedCreateNestedManyWithoutCourseInputSchema: z.ZodType<Prisma.EnrollmentUncheckedCreateNestedManyWithoutCourseInput> = z.strictObject({
  create: z.union([ z.lazy(() => EnrollmentCreateWithoutCourseInputSchema), z.lazy(() => EnrollmentCreateWithoutCourseInputSchema).array(), z.lazy(() => EnrollmentUncheckedCreateWithoutCourseInputSchema), z.lazy(() => EnrollmentUncheckedCreateWithoutCourseInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => EnrollmentCreateOrConnectWithoutCourseInputSchema), z.lazy(() => EnrollmentCreateOrConnectWithoutCourseInputSchema).array() ]).optional(),
  createMany: z.lazy(() => EnrollmentCreateManyCourseInputEnvelopeSchema).optional(),
  connect: z.union([ z.lazy(() => EnrollmentWhereUniqueInputSchema), z.lazy(() => EnrollmentWhereUniqueInputSchema).array() ]).optional(),
});

export const IntFieldUpdateOperationsInputSchema: z.ZodType<Prisma.IntFieldUpdateOperationsInput> = z.strictObject({
  set: z.number().optional(),
  increment: z.number().optional(),
  decrement: z.number().optional(),
  multiply: z.number().optional(),
  divide: z.number().optional(),
});

export const EnrollmentUpdateManyWithoutCourseNestedInputSchema: z.ZodType<Prisma.EnrollmentUpdateManyWithoutCourseNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => EnrollmentCreateWithoutCourseInputSchema), z.lazy(() => EnrollmentCreateWithoutCourseInputSchema).array(), z.lazy(() => EnrollmentUncheckedCreateWithoutCourseInputSchema), z.lazy(() => EnrollmentUncheckedCreateWithoutCourseInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => EnrollmentCreateOrConnectWithoutCourseInputSchema), z.lazy(() => EnrollmentCreateOrConnectWithoutCourseInputSchema).array() ]).optional(),
  upsert: z.union([ z.lazy(() => EnrollmentUpsertWithWhereUniqueWithoutCourseInputSchema), z.lazy(() => EnrollmentUpsertWithWhereUniqueWithoutCourseInputSchema).array() ]).optional(),
  createMany: z.lazy(() => EnrollmentCreateManyCourseInputEnvelopeSchema).optional(),
  set: z.union([ z.lazy(() => EnrollmentWhereUniqueInputSchema), z.lazy(() => EnrollmentWhereUniqueInputSchema).array() ]).optional(),
  disconnect: z.union([ z.lazy(() => EnrollmentWhereUniqueInputSchema), z.lazy(() => EnrollmentWhereUniqueInputSchema).array() ]).optional(),
  delete: z.union([ z.lazy(() => EnrollmentWhereUniqueInputSchema), z.lazy(() => EnrollmentWhereUniqueInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => EnrollmentWhereUniqueInputSchema), z.lazy(() => EnrollmentWhereUniqueInputSchema).array() ]).optional(),
  update: z.union([ z.lazy(() => EnrollmentUpdateWithWhereUniqueWithoutCourseInputSchema), z.lazy(() => EnrollmentUpdateWithWhereUniqueWithoutCourseInputSchema).array() ]).optional(),
  updateMany: z.union([ z.lazy(() => EnrollmentUpdateManyWithWhereWithoutCourseInputSchema), z.lazy(() => EnrollmentUpdateManyWithWhereWithoutCourseInputSchema).array() ]).optional(),
  deleteMany: z.union([ z.lazy(() => EnrollmentScalarWhereInputSchema), z.lazy(() => EnrollmentScalarWhereInputSchema).array() ]).optional(),
});

export const EnrollmentUncheckedUpdateManyWithoutCourseNestedInputSchema: z.ZodType<Prisma.EnrollmentUncheckedUpdateManyWithoutCourseNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => EnrollmentCreateWithoutCourseInputSchema), z.lazy(() => EnrollmentCreateWithoutCourseInputSchema).array(), z.lazy(() => EnrollmentUncheckedCreateWithoutCourseInputSchema), z.lazy(() => EnrollmentUncheckedCreateWithoutCourseInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => EnrollmentCreateOrConnectWithoutCourseInputSchema), z.lazy(() => EnrollmentCreateOrConnectWithoutCourseInputSchema).array() ]).optional(),
  upsert: z.union([ z.lazy(() => EnrollmentUpsertWithWhereUniqueWithoutCourseInputSchema), z.lazy(() => EnrollmentUpsertWithWhereUniqueWithoutCourseInputSchema).array() ]).optional(),
  createMany: z.lazy(() => EnrollmentCreateManyCourseInputEnvelopeSchema).optional(),
  set: z.union([ z.lazy(() => EnrollmentWhereUniqueInputSchema), z.lazy(() => EnrollmentWhereUniqueInputSchema).array() ]).optional(),
  disconnect: z.union([ z.lazy(() => EnrollmentWhereUniqueInputSchema), z.lazy(() => EnrollmentWhereUniqueInputSchema).array() ]).optional(),
  delete: z.union([ z.lazy(() => EnrollmentWhereUniqueInputSchema), z.lazy(() => EnrollmentWhereUniqueInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => EnrollmentWhereUniqueInputSchema), z.lazy(() => EnrollmentWhereUniqueInputSchema).array() ]).optional(),
  update: z.union([ z.lazy(() => EnrollmentUpdateWithWhereUniqueWithoutCourseInputSchema), z.lazy(() => EnrollmentUpdateWithWhereUniqueWithoutCourseInputSchema).array() ]).optional(),
  updateMany: z.union([ z.lazy(() => EnrollmentUpdateManyWithWhereWithoutCourseInputSchema), z.lazy(() => EnrollmentUpdateManyWithWhereWithoutCourseInputSchema).array() ]).optional(),
  deleteMany: z.union([ z.lazy(() => EnrollmentScalarWhereInputSchema), z.lazy(() => EnrollmentScalarWhereInputSchema).array() ]).optional(),
});

export const CourseCreateNestedOneWithoutEnrollmentsInputSchema: z.ZodType<Prisma.CourseCreateNestedOneWithoutEnrollmentsInput> = z.strictObject({
  create: z.union([ z.lazy(() => CourseCreateWithoutEnrollmentsInputSchema), z.lazy(() => CourseUncheckedCreateWithoutEnrollmentsInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => CourseCreateOrConnectWithoutEnrollmentsInputSchema).optional(),
  connect: z.lazy(() => CourseWhereUniqueInputSchema).optional(),
});

export const StudentCreateNestedOneWithoutEnrollmentsInputSchema: z.ZodType<Prisma.StudentCreateNestedOneWithoutEnrollmentsInput> = z.strictObject({
  create: z.union([ z.lazy(() => StudentCreateWithoutEnrollmentsInputSchema), z.lazy(() => StudentUncheckedCreateWithoutEnrollmentsInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => StudentCreateOrConnectWithoutEnrollmentsInputSchema).optional(),
  connect: z.lazy(() => StudentWhereUniqueInputSchema).optional(),
});

export const CourseUpdateOneRequiredWithoutEnrollmentsNestedInputSchema: z.ZodType<Prisma.CourseUpdateOneRequiredWithoutEnrollmentsNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => CourseCreateWithoutEnrollmentsInputSchema), z.lazy(() => CourseUncheckedCreateWithoutEnrollmentsInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => CourseCreateOrConnectWithoutEnrollmentsInputSchema).optional(),
  upsert: z.lazy(() => CourseUpsertWithoutEnrollmentsInputSchema).optional(),
  connect: z.lazy(() => CourseWhereUniqueInputSchema).optional(),
  update: z.union([ z.lazy(() => CourseUpdateToOneWithWhereWithoutEnrollmentsInputSchema), z.lazy(() => CourseUpdateWithoutEnrollmentsInputSchema), z.lazy(() => CourseUncheckedUpdateWithoutEnrollmentsInputSchema) ]).optional(),
});

export const StudentUpdateOneRequiredWithoutEnrollmentsNestedInputSchema: z.ZodType<Prisma.StudentUpdateOneRequiredWithoutEnrollmentsNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => StudentCreateWithoutEnrollmentsInputSchema), z.lazy(() => StudentUncheckedCreateWithoutEnrollmentsInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => StudentCreateOrConnectWithoutEnrollmentsInputSchema).optional(),
  upsert: z.lazy(() => StudentUpsertWithoutEnrollmentsInputSchema).optional(),
  connect: z.lazy(() => StudentWhereUniqueInputSchema).optional(),
  update: z.union([ z.lazy(() => StudentUpdateToOneWithWhereWithoutEnrollmentsInputSchema), z.lazy(() => StudentUpdateWithoutEnrollmentsInputSchema), z.lazy(() => StudentUncheckedUpdateWithoutEnrollmentsInputSchema) ]).optional(),
});

export const NestedStringFilterSchema: z.ZodType<Prisma.NestedStringFilter> = z.strictObject({
  equals: z.string().optional(),
  in: z.string().array().optional(),
  notIn: z.string().array().optional(),
  lt: z.string().optional(),
  lte: z.string().optional(),
  gt: z.string().optional(),
  gte: z.string().optional(),
  contains: z.string().optional(),
  startsWith: z.string().optional(),
  endsWith: z.string().optional(),
  not: z.union([ z.string(),z.lazy(() => NestedStringFilterSchema) ]).optional(),
});

export const NestedDateTimeFilterSchema: z.ZodType<Prisma.NestedDateTimeFilter> = z.strictObject({
  equals: z.coerce.date().optional(),
  in: z.coerce.date().array().optional(),
  notIn: z.coerce.date().array().optional(),
  lt: z.coerce.date().optional(),
  lte: z.coerce.date().optional(),
  gt: z.coerce.date().optional(),
  gte: z.coerce.date().optional(),
  not: z.union([ z.coerce.date(),z.lazy(() => NestedDateTimeFilterSchema) ]).optional(),
});

export const NestedStringWithAggregatesFilterSchema: z.ZodType<Prisma.NestedStringWithAggregatesFilter> = z.strictObject({
  equals: z.string().optional(),
  in: z.string().array().optional(),
  notIn: z.string().array().optional(),
  lt: z.string().optional(),
  lte: z.string().optional(),
  gt: z.string().optional(),
  gte: z.string().optional(),
  contains: z.string().optional(),
  startsWith: z.string().optional(),
  endsWith: z.string().optional(),
  not: z.union([ z.string(),z.lazy(() => NestedStringWithAggregatesFilterSchema) ]).optional(),
  _count: z.lazy(() => NestedIntFilterSchema).optional(),
  _min: z.lazy(() => NestedStringFilterSchema).optional(),
  _max: z.lazy(() => NestedStringFilterSchema).optional(),
});

export const NestedIntFilterSchema: z.ZodType<Prisma.NestedIntFilter> = z.strictObject({
  equals: z.number().optional(),
  in: z.number().array().optional(),
  notIn: z.number().array().optional(),
  lt: z.number().optional(),
  lte: z.number().optional(),
  gt: z.number().optional(),
  gte: z.number().optional(),
  not: z.union([ z.number(),z.lazy(() => NestedIntFilterSchema) ]).optional(),
});

export const NestedDateTimeWithAggregatesFilterSchema: z.ZodType<Prisma.NestedDateTimeWithAggregatesFilter> = z.strictObject({
  equals: z.coerce.date().optional(),
  in: z.coerce.date().array().optional(),
  notIn: z.coerce.date().array().optional(),
  lt: z.coerce.date().optional(),
  lte: z.coerce.date().optional(),
  gt: z.coerce.date().optional(),
  gte: z.coerce.date().optional(),
  not: z.union([ z.coerce.date(),z.lazy(() => NestedDateTimeWithAggregatesFilterSchema) ]).optional(),
  _count: z.lazy(() => NestedIntFilterSchema).optional(),
  _min: z.lazy(() => NestedDateTimeFilterSchema).optional(),
  _max: z.lazy(() => NestedDateTimeFilterSchema).optional(),
});

export const NestedIntWithAggregatesFilterSchema: z.ZodType<Prisma.NestedIntWithAggregatesFilter> = z.strictObject({
  equals: z.number().optional(),
  in: z.number().array().optional(),
  notIn: z.number().array().optional(),
  lt: z.number().optional(),
  lte: z.number().optional(),
  gt: z.number().optional(),
  gte: z.number().optional(),
  not: z.union([ z.number(),z.lazy(() => NestedIntWithAggregatesFilterSchema) ]).optional(),
  _count: z.lazy(() => NestedIntFilterSchema).optional(),
  _avg: z.lazy(() => NestedFloatFilterSchema).optional(),
  _sum: z.lazy(() => NestedIntFilterSchema).optional(),
  _min: z.lazy(() => NestedIntFilterSchema).optional(),
  _max: z.lazy(() => NestedIntFilterSchema).optional(),
});

export const NestedFloatFilterSchema: z.ZodType<Prisma.NestedFloatFilter> = z.strictObject({
  equals: z.number().optional(),
  in: z.number().array().optional(),
  notIn: z.number().array().optional(),
  lt: z.number().optional(),
  lte: z.number().optional(),
  gt: z.number().optional(),
  gte: z.number().optional(),
  not: z.union([ z.number(),z.lazy(() => NestedFloatFilterSchema) ]).optional(),
});

export const EnrollmentCreateWithoutStudentInputSchema: z.ZodType<Prisma.EnrollmentCreateWithoutStudentInput> = z.strictObject({
  course: z.lazy(() => CourseCreateNestedOneWithoutEnrollmentsInputSchema),
});

export const EnrollmentUncheckedCreateWithoutStudentInputSchema: z.ZodType<Prisma.EnrollmentUncheckedCreateWithoutStudentInput> = z.strictObject({
  courseId: z.string(),
});

export const EnrollmentCreateOrConnectWithoutStudentInputSchema: z.ZodType<Prisma.EnrollmentCreateOrConnectWithoutStudentInput> = z.strictObject({
  where: z.lazy(() => EnrollmentWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => EnrollmentCreateWithoutStudentInputSchema), z.lazy(() => EnrollmentUncheckedCreateWithoutStudentInputSchema) ]),
});

export const EnrollmentCreateManyStudentInputEnvelopeSchema: z.ZodType<Prisma.EnrollmentCreateManyStudentInputEnvelope> = z.strictObject({
  data: z.union([ z.lazy(() => EnrollmentCreateManyStudentInputSchema), z.lazy(() => EnrollmentCreateManyStudentInputSchema).array() ]),
  skipDuplicates: z.boolean().optional(),
});

export const EnrollmentUpsertWithWhereUniqueWithoutStudentInputSchema: z.ZodType<Prisma.EnrollmentUpsertWithWhereUniqueWithoutStudentInput> = z.strictObject({
  where: z.lazy(() => EnrollmentWhereUniqueInputSchema),
  update: z.union([ z.lazy(() => EnrollmentUpdateWithoutStudentInputSchema), z.lazy(() => EnrollmentUncheckedUpdateWithoutStudentInputSchema) ]),
  create: z.union([ z.lazy(() => EnrollmentCreateWithoutStudentInputSchema), z.lazy(() => EnrollmentUncheckedCreateWithoutStudentInputSchema) ]),
});

export const EnrollmentUpdateWithWhereUniqueWithoutStudentInputSchema: z.ZodType<Prisma.EnrollmentUpdateWithWhereUniqueWithoutStudentInput> = z.strictObject({
  where: z.lazy(() => EnrollmentWhereUniqueInputSchema),
  data: z.union([ z.lazy(() => EnrollmentUpdateWithoutStudentInputSchema), z.lazy(() => EnrollmentUncheckedUpdateWithoutStudentInputSchema) ]),
});

export const EnrollmentUpdateManyWithWhereWithoutStudentInputSchema: z.ZodType<Prisma.EnrollmentUpdateManyWithWhereWithoutStudentInput> = z.strictObject({
  where: z.lazy(() => EnrollmentScalarWhereInputSchema),
  data: z.union([ z.lazy(() => EnrollmentUpdateManyMutationInputSchema), z.lazy(() => EnrollmentUncheckedUpdateManyWithoutStudentInputSchema) ]),
});

export const EnrollmentScalarWhereInputSchema: z.ZodType<Prisma.EnrollmentScalarWhereInput> = z.strictObject({
  AND: z.union([ z.lazy(() => EnrollmentScalarWhereInputSchema), z.lazy(() => EnrollmentScalarWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => EnrollmentScalarWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => EnrollmentScalarWhereInputSchema), z.lazy(() => EnrollmentScalarWhereInputSchema).array() ]).optional(),
  studentId: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  courseId: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
});

export const EnrollmentCreateWithoutCourseInputSchema: z.ZodType<Prisma.EnrollmentCreateWithoutCourseInput> = z.strictObject({
  student: z.lazy(() => StudentCreateNestedOneWithoutEnrollmentsInputSchema),
});

export const EnrollmentUncheckedCreateWithoutCourseInputSchema: z.ZodType<Prisma.EnrollmentUncheckedCreateWithoutCourseInput> = z.strictObject({
  studentId: z.string(),
});

export const EnrollmentCreateOrConnectWithoutCourseInputSchema: z.ZodType<Prisma.EnrollmentCreateOrConnectWithoutCourseInput> = z.strictObject({
  where: z.lazy(() => EnrollmentWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => EnrollmentCreateWithoutCourseInputSchema), z.lazy(() => EnrollmentUncheckedCreateWithoutCourseInputSchema) ]),
});

export const EnrollmentCreateManyCourseInputEnvelopeSchema: z.ZodType<Prisma.EnrollmentCreateManyCourseInputEnvelope> = z.strictObject({
  data: z.union([ z.lazy(() => EnrollmentCreateManyCourseInputSchema), z.lazy(() => EnrollmentCreateManyCourseInputSchema).array() ]),
  skipDuplicates: z.boolean().optional(),
});

export const EnrollmentUpsertWithWhereUniqueWithoutCourseInputSchema: z.ZodType<Prisma.EnrollmentUpsertWithWhereUniqueWithoutCourseInput> = z.strictObject({
  where: z.lazy(() => EnrollmentWhereUniqueInputSchema),
  update: z.union([ z.lazy(() => EnrollmentUpdateWithoutCourseInputSchema), z.lazy(() => EnrollmentUncheckedUpdateWithoutCourseInputSchema) ]),
  create: z.union([ z.lazy(() => EnrollmentCreateWithoutCourseInputSchema), z.lazy(() => EnrollmentUncheckedCreateWithoutCourseInputSchema) ]),
});

export const EnrollmentUpdateWithWhereUniqueWithoutCourseInputSchema: z.ZodType<Prisma.EnrollmentUpdateWithWhereUniqueWithoutCourseInput> = z.strictObject({
  where: z.lazy(() => EnrollmentWhereUniqueInputSchema),
  data: z.union([ z.lazy(() => EnrollmentUpdateWithoutCourseInputSchema), z.lazy(() => EnrollmentUncheckedUpdateWithoutCourseInputSchema) ]),
});

export const EnrollmentUpdateManyWithWhereWithoutCourseInputSchema: z.ZodType<Prisma.EnrollmentUpdateManyWithWhereWithoutCourseInput> = z.strictObject({
  where: z.lazy(() => EnrollmentScalarWhereInputSchema),
  data: z.union([ z.lazy(() => EnrollmentUpdateManyMutationInputSchema), z.lazy(() => EnrollmentUncheckedUpdateManyWithoutCourseInputSchema) ]),
});

export const CourseCreateWithoutEnrollmentsInputSchema: z.ZodType<Prisma.CourseCreateWithoutEnrollmentsInput> = z.strictObject({
  id: z.string(),
  title: z.string(),
  code: z.string(),
  capacity: z.number().int(),
});

export const CourseUncheckedCreateWithoutEnrollmentsInputSchema: z.ZodType<Prisma.CourseUncheckedCreateWithoutEnrollmentsInput> = z.strictObject({
  id: z.string(),
  title: z.string(),
  code: z.string(),
  capacity: z.number().int(),
});

export const CourseCreateOrConnectWithoutEnrollmentsInputSchema: z.ZodType<Prisma.CourseCreateOrConnectWithoutEnrollmentsInput> = z.strictObject({
  where: z.lazy(() => CourseWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => CourseCreateWithoutEnrollmentsInputSchema), z.lazy(() => CourseUncheckedCreateWithoutEnrollmentsInputSchema) ]),
});

export const StudentCreateWithoutEnrollmentsInputSchema: z.ZodType<Prisma.StudentCreateWithoutEnrollmentsInput> = z.strictObject({
  id: z.string(),
  firstName: z.string(),
  lastName: z.string(),
  email: z.string(),
  dateOfBirth: z.string(),
  enrollmentDate: z.coerce.date().optional(),
});

export const StudentUncheckedCreateWithoutEnrollmentsInputSchema: z.ZodType<Prisma.StudentUncheckedCreateWithoutEnrollmentsInput> = z.strictObject({
  id: z.string(),
  firstName: z.string(),
  lastName: z.string(),
  email: z.string(),
  dateOfBirth: z.string(),
  enrollmentDate: z.coerce.date().optional(),
});

export const StudentCreateOrConnectWithoutEnrollmentsInputSchema: z.ZodType<Prisma.StudentCreateOrConnectWithoutEnrollmentsInput> = z.strictObject({
  where: z.lazy(() => StudentWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => StudentCreateWithoutEnrollmentsInputSchema), z.lazy(() => StudentUncheckedCreateWithoutEnrollmentsInputSchema) ]),
});

export const CourseUpsertWithoutEnrollmentsInputSchema: z.ZodType<Prisma.CourseUpsertWithoutEnrollmentsInput> = z.strictObject({
  update: z.union([ z.lazy(() => CourseUpdateWithoutEnrollmentsInputSchema), z.lazy(() => CourseUncheckedUpdateWithoutEnrollmentsInputSchema) ]),
  create: z.union([ z.lazy(() => CourseCreateWithoutEnrollmentsInputSchema), z.lazy(() => CourseUncheckedCreateWithoutEnrollmentsInputSchema) ]),
  where: z.lazy(() => CourseWhereInputSchema).optional(),
});

export const CourseUpdateToOneWithWhereWithoutEnrollmentsInputSchema: z.ZodType<Prisma.CourseUpdateToOneWithWhereWithoutEnrollmentsInput> = z.strictObject({
  where: z.lazy(() => CourseWhereInputSchema).optional(),
  data: z.union([ z.lazy(() => CourseUpdateWithoutEnrollmentsInputSchema), z.lazy(() => CourseUncheckedUpdateWithoutEnrollmentsInputSchema) ]),
});

export const CourseUpdateWithoutEnrollmentsInputSchema: z.ZodType<Prisma.CourseUpdateWithoutEnrollmentsInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  title: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  code: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  capacity: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
});

export const CourseUncheckedUpdateWithoutEnrollmentsInputSchema: z.ZodType<Prisma.CourseUncheckedUpdateWithoutEnrollmentsInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  title: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  code: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  capacity: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
});

export const StudentUpsertWithoutEnrollmentsInputSchema: z.ZodType<Prisma.StudentUpsertWithoutEnrollmentsInput> = z.strictObject({
  update: z.union([ z.lazy(() => StudentUpdateWithoutEnrollmentsInputSchema), z.lazy(() => StudentUncheckedUpdateWithoutEnrollmentsInputSchema) ]),
  create: z.union([ z.lazy(() => StudentCreateWithoutEnrollmentsInputSchema), z.lazy(() => StudentUncheckedCreateWithoutEnrollmentsInputSchema) ]),
  where: z.lazy(() => StudentWhereInputSchema).optional(),
});

export const StudentUpdateToOneWithWhereWithoutEnrollmentsInputSchema: z.ZodType<Prisma.StudentUpdateToOneWithWhereWithoutEnrollmentsInput> = z.strictObject({
  where: z.lazy(() => StudentWhereInputSchema).optional(),
  data: z.union([ z.lazy(() => StudentUpdateWithoutEnrollmentsInputSchema), z.lazy(() => StudentUncheckedUpdateWithoutEnrollmentsInputSchema) ]),
});

export const StudentUpdateWithoutEnrollmentsInputSchema: z.ZodType<Prisma.StudentUpdateWithoutEnrollmentsInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  firstName: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  lastName: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  email: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  dateOfBirth: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  enrollmentDate: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
});

export const StudentUncheckedUpdateWithoutEnrollmentsInputSchema: z.ZodType<Prisma.StudentUncheckedUpdateWithoutEnrollmentsInput> = z.strictObject({
  id: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  firstName: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  lastName: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  email: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  dateOfBirth: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  enrollmentDate: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
});

export const EnrollmentCreateManyStudentInputSchema: z.ZodType<Prisma.EnrollmentCreateManyStudentInput> = z.strictObject({
  courseId: z.string(),
});

export const EnrollmentUpdateWithoutStudentInputSchema: z.ZodType<Prisma.EnrollmentUpdateWithoutStudentInput> = z.strictObject({
  course: z.lazy(() => CourseUpdateOneRequiredWithoutEnrollmentsNestedInputSchema).optional(),
});

export const EnrollmentUncheckedUpdateWithoutStudentInputSchema: z.ZodType<Prisma.EnrollmentUncheckedUpdateWithoutStudentInput> = z.strictObject({
  courseId: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
});

export const EnrollmentUncheckedUpdateManyWithoutStudentInputSchema: z.ZodType<Prisma.EnrollmentUncheckedUpdateManyWithoutStudentInput> = z.strictObject({
  courseId: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
});

export const EnrollmentCreateManyCourseInputSchema: z.ZodType<Prisma.EnrollmentCreateManyCourseInput> = z.strictObject({
  studentId: z.string(),
});

export const EnrollmentUpdateWithoutCourseInputSchema: z.ZodType<Prisma.EnrollmentUpdateWithoutCourseInput> = z.strictObject({
  student: z.lazy(() => StudentUpdateOneRequiredWithoutEnrollmentsNestedInputSchema).optional(),
});

export const EnrollmentUncheckedUpdateWithoutCourseInputSchema: z.ZodType<Prisma.EnrollmentUncheckedUpdateWithoutCourseInput> = z.strictObject({
  studentId: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
});

export const EnrollmentUncheckedUpdateManyWithoutCourseInputSchema: z.ZodType<Prisma.EnrollmentUncheckedUpdateManyWithoutCourseInput> = z.strictObject({
  studentId: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
});

/////////////////////////////////////////
// ARGS
/////////////////////////////////////////

export const UserFindFirstArgsSchema: z.ZodType<Prisma.UserFindFirstArgs> = z.object({
  select: UserSelectSchema.optional(),
  where: UserWhereInputSchema.optional(), 
  orderBy: z.union([ UserOrderByWithRelationInputSchema.array(), UserOrderByWithRelationInputSchema ]).optional(),
  cursor: UserWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([ UserScalarFieldEnumSchema, UserScalarFieldEnumSchema.array() ]).optional(),
}).strict();

export const UserFindFirstOrThrowArgsSchema: z.ZodType<Prisma.UserFindFirstOrThrowArgs> = z.object({
  select: UserSelectSchema.optional(),
  where: UserWhereInputSchema.optional(), 
  orderBy: z.union([ UserOrderByWithRelationInputSchema.array(), UserOrderByWithRelationInputSchema ]).optional(),
  cursor: UserWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([ UserScalarFieldEnumSchema, UserScalarFieldEnumSchema.array() ]).optional(),
}).strict();

export const UserFindManyArgsSchema: z.ZodType<Prisma.UserFindManyArgs> = z.object({
  select: UserSelectSchema.optional(),
  where: UserWhereInputSchema.optional(), 
  orderBy: z.union([ UserOrderByWithRelationInputSchema.array(), UserOrderByWithRelationInputSchema ]).optional(),
  cursor: UserWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([ UserScalarFieldEnumSchema, UserScalarFieldEnumSchema.array() ]).optional(),
}).strict();

export const UserAggregateArgsSchema: z.ZodType<Prisma.UserAggregateArgs> = z.object({
  where: UserWhereInputSchema.optional(), 
  orderBy: z.union([ UserOrderByWithRelationInputSchema.array(), UserOrderByWithRelationInputSchema ]).optional(),
  cursor: UserWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
}).strict();

export const UserGroupByArgsSchema: z.ZodType<Prisma.UserGroupByArgs> = z.object({
  where: UserWhereInputSchema.optional(), 
  orderBy: z.union([ UserOrderByWithAggregationInputSchema.array(), UserOrderByWithAggregationInputSchema ]).optional(),
  by: UserScalarFieldEnumSchema.array(), 
  having: UserScalarWhereWithAggregatesInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
}).strict();

export const UserFindUniqueArgsSchema: z.ZodType<Prisma.UserFindUniqueArgs> = z.object({
  select: UserSelectSchema.optional(),
  where: UserWhereUniqueInputSchema, 
}).strict();

export const UserFindUniqueOrThrowArgsSchema: z.ZodType<Prisma.UserFindUniqueOrThrowArgs> = z.object({
  select: UserSelectSchema.optional(),
  where: UserWhereUniqueInputSchema, 
}).strict();

export const StudentFindFirstArgsSchema: z.ZodType<Prisma.StudentFindFirstArgs> = z.object({
  select: StudentSelectSchema.optional(),
  include: StudentIncludeSchema.optional(),
  where: StudentWhereInputSchema.optional(), 
  orderBy: z.union([ StudentOrderByWithRelationInputSchema.array(), StudentOrderByWithRelationInputSchema ]).optional(),
  cursor: StudentWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([ StudentScalarFieldEnumSchema, StudentScalarFieldEnumSchema.array() ]).optional(),
}).strict();

export const StudentFindFirstOrThrowArgsSchema: z.ZodType<Prisma.StudentFindFirstOrThrowArgs> = z.object({
  select: StudentSelectSchema.optional(),
  include: StudentIncludeSchema.optional(),
  where: StudentWhereInputSchema.optional(), 
  orderBy: z.union([ StudentOrderByWithRelationInputSchema.array(), StudentOrderByWithRelationInputSchema ]).optional(),
  cursor: StudentWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([ StudentScalarFieldEnumSchema, StudentScalarFieldEnumSchema.array() ]).optional(),
}).strict();

export const StudentFindManyArgsSchema: z.ZodType<Prisma.StudentFindManyArgs> = z.object({
  select: StudentSelectSchema.optional(),
  include: StudentIncludeSchema.optional(),
  where: StudentWhereInputSchema.optional(), 
  orderBy: z.union([ StudentOrderByWithRelationInputSchema.array(), StudentOrderByWithRelationInputSchema ]).optional(),
  cursor: StudentWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([ StudentScalarFieldEnumSchema, StudentScalarFieldEnumSchema.array() ]).optional(),
}).strict();

export const StudentAggregateArgsSchema: z.ZodType<Prisma.StudentAggregateArgs> = z.object({
  where: StudentWhereInputSchema.optional(), 
  orderBy: z.union([ StudentOrderByWithRelationInputSchema.array(), StudentOrderByWithRelationInputSchema ]).optional(),
  cursor: StudentWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
}).strict();

export const StudentGroupByArgsSchema: z.ZodType<Prisma.StudentGroupByArgs> = z.object({
  where: StudentWhereInputSchema.optional(), 
  orderBy: z.union([ StudentOrderByWithAggregationInputSchema.array(), StudentOrderByWithAggregationInputSchema ]).optional(),
  by: StudentScalarFieldEnumSchema.array(), 
  having: StudentScalarWhereWithAggregatesInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
}).strict();

export const StudentFindUniqueArgsSchema: z.ZodType<Prisma.StudentFindUniqueArgs> = z.object({
  select: StudentSelectSchema.optional(),
  include: StudentIncludeSchema.optional(),
  where: StudentWhereUniqueInputSchema, 
}).strict();

export const StudentFindUniqueOrThrowArgsSchema: z.ZodType<Prisma.StudentFindUniqueOrThrowArgs> = z.object({
  select: StudentSelectSchema.optional(),
  include: StudentIncludeSchema.optional(),
  where: StudentWhereUniqueInputSchema, 
}).strict();

export const CourseFindFirstArgsSchema: z.ZodType<Prisma.CourseFindFirstArgs> = z.object({
  select: CourseSelectSchema.optional(),
  include: CourseIncludeSchema.optional(),
  where: CourseWhereInputSchema.optional(), 
  orderBy: z.union([ CourseOrderByWithRelationInputSchema.array(), CourseOrderByWithRelationInputSchema ]).optional(),
  cursor: CourseWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([ CourseScalarFieldEnumSchema, CourseScalarFieldEnumSchema.array() ]).optional(),
}).strict();

export const CourseFindFirstOrThrowArgsSchema: z.ZodType<Prisma.CourseFindFirstOrThrowArgs> = z.object({
  select: CourseSelectSchema.optional(),
  include: CourseIncludeSchema.optional(),
  where: CourseWhereInputSchema.optional(), 
  orderBy: z.union([ CourseOrderByWithRelationInputSchema.array(), CourseOrderByWithRelationInputSchema ]).optional(),
  cursor: CourseWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([ CourseScalarFieldEnumSchema, CourseScalarFieldEnumSchema.array() ]).optional(),
}).strict();

export const CourseFindManyArgsSchema: z.ZodType<Prisma.CourseFindManyArgs> = z.object({
  select: CourseSelectSchema.optional(),
  include: CourseIncludeSchema.optional(),
  where: CourseWhereInputSchema.optional(), 
  orderBy: z.union([ CourseOrderByWithRelationInputSchema.array(), CourseOrderByWithRelationInputSchema ]).optional(),
  cursor: CourseWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([ CourseScalarFieldEnumSchema, CourseScalarFieldEnumSchema.array() ]).optional(),
}).strict();

export const CourseAggregateArgsSchema: z.ZodType<Prisma.CourseAggregateArgs> = z.object({
  where: CourseWhereInputSchema.optional(), 
  orderBy: z.union([ CourseOrderByWithRelationInputSchema.array(), CourseOrderByWithRelationInputSchema ]).optional(),
  cursor: CourseWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
}).strict();

export const CourseGroupByArgsSchema: z.ZodType<Prisma.CourseGroupByArgs> = z.object({
  where: CourseWhereInputSchema.optional(), 
  orderBy: z.union([ CourseOrderByWithAggregationInputSchema.array(), CourseOrderByWithAggregationInputSchema ]).optional(),
  by: CourseScalarFieldEnumSchema.array(), 
  having: CourseScalarWhereWithAggregatesInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
}).strict();

export const CourseFindUniqueArgsSchema: z.ZodType<Prisma.CourseFindUniqueArgs> = z.object({
  select: CourseSelectSchema.optional(),
  include: CourseIncludeSchema.optional(),
  where: CourseWhereUniqueInputSchema, 
}).strict();

export const CourseFindUniqueOrThrowArgsSchema: z.ZodType<Prisma.CourseFindUniqueOrThrowArgs> = z.object({
  select: CourseSelectSchema.optional(),
  include: CourseIncludeSchema.optional(),
  where: CourseWhereUniqueInputSchema, 
}).strict();

export const EnrollmentFindFirstArgsSchema: z.ZodType<Prisma.EnrollmentFindFirstArgs> = z.object({
  select: EnrollmentSelectSchema.optional(),
  include: EnrollmentIncludeSchema.optional(),
  where: EnrollmentWhereInputSchema.optional(), 
  orderBy: z.union([ EnrollmentOrderByWithRelationInputSchema.array(), EnrollmentOrderByWithRelationInputSchema ]).optional(),
  cursor: EnrollmentWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([ EnrollmentScalarFieldEnumSchema, EnrollmentScalarFieldEnumSchema.array() ]).optional(),
}).strict();

export const EnrollmentFindFirstOrThrowArgsSchema: z.ZodType<Prisma.EnrollmentFindFirstOrThrowArgs> = z.object({
  select: EnrollmentSelectSchema.optional(),
  include: EnrollmentIncludeSchema.optional(),
  where: EnrollmentWhereInputSchema.optional(), 
  orderBy: z.union([ EnrollmentOrderByWithRelationInputSchema.array(), EnrollmentOrderByWithRelationInputSchema ]).optional(),
  cursor: EnrollmentWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([ EnrollmentScalarFieldEnumSchema, EnrollmentScalarFieldEnumSchema.array() ]).optional(),
}).strict();

export const EnrollmentFindManyArgsSchema: z.ZodType<Prisma.EnrollmentFindManyArgs> = z.object({
  select: EnrollmentSelectSchema.optional(),
  include: EnrollmentIncludeSchema.optional(),
  where: EnrollmentWhereInputSchema.optional(), 
  orderBy: z.union([ EnrollmentOrderByWithRelationInputSchema.array(), EnrollmentOrderByWithRelationInputSchema ]).optional(),
  cursor: EnrollmentWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([ EnrollmentScalarFieldEnumSchema, EnrollmentScalarFieldEnumSchema.array() ]).optional(),
}).strict();

export const EnrollmentAggregateArgsSchema: z.ZodType<Prisma.EnrollmentAggregateArgs> = z.object({
  where: EnrollmentWhereInputSchema.optional(), 
  orderBy: z.union([ EnrollmentOrderByWithRelationInputSchema.array(), EnrollmentOrderByWithRelationInputSchema ]).optional(),
  cursor: EnrollmentWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
}).strict();

export const EnrollmentGroupByArgsSchema: z.ZodType<Prisma.EnrollmentGroupByArgs> = z.object({
  where: EnrollmentWhereInputSchema.optional(), 
  orderBy: z.union([ EnrollmentOrderByWithAggregationInputSchema.array(), EnrollmentOrderByWithAggregationInputSchema ]).optional(),
  by: EnrollmentScalarFieldEnumSchema.array(), 
  having: EnrollmentScalarWhereWithAggregatesInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
}).strict();

export const EnrollmentFindUniqueArgsSchema: z.ZodType<Prisma.EnrollmentFindUniqueArgs> = z.object({
  select: EnrollmentSelectSchema.optional(),
  include: EnrollmentIncludeSchema.optional(),
  where: EnrollmentWhereUniqueInputSchema, 
}).strict();

export const EnrollmentFindUniqueOrThrowArgsSchema: z.ZodType<Prisma.EnrollmentFindUniqueOrThrowArgs> = z.object({
  select: EnrollmentSelectSchema.optional(),
  include: EnrollmentIncludeSchema.optional(),
  where: EnrollmentWhereUniqueInputSchema, 
}).strict();

export const UserCreateArgsSchema: z.ZodType<Prisma.UserCreateArgs> = z.object({
  select: UserSelectSchema.optional(),
  data: z.union([ UserCreateInputSchema, UserUncheckedCreateInputSchema ]),
}).strict();

export const UserUpsertArgsSchema: z.ZodType<Prisma.UserUpsertArgs> = z.object({
  select: UserSelectSchema.optional(),
  where: UserWhereUniqueInputSchema, 
  create: z.union([ UserCreateInputSchema, UserUncheckedCreateInputSchema ]),
  update: z.union([ UserUpdateInputSchema, UserUncheckedUpdateInputSchema ]),
}).strict();

export const UserCreateManyArgsSchema: z.ZodType<Prisma.UserCreateManyArgs> = z.object({
  data: z.union([ UserCreateManyInputSchema, UserCreateManyInputSchema.array() ]),
  skipDuplicates: z.boolean().optional(),
}).strict();

export const UserCreateManyAndReturnArgsSchema: z.ZodType<Prisma.UserCreateManyAndReturnArgs> = z.object({
  data: z.union([ UserCreateManyInputSchema, UserCreateManyInputSchema.array() ]),
  skipDuplicates: z.boolean().optional(),
}).strict();

export const UserDeleteArgsSchema: z.ZodType<Prisma.UserDeleteArgs> = z.object({
  select: UserSelectSchema.optional(),
  where: UserWhereUniqueInputSchema, 
}).strict();

export const UserUpdateArgsSchema: z.ZodType<Prisma.UserUpdateArgs> = z.object({
  select: UserSelectSchema.optional(),
  data: z.union([ UserUpdateInputSchema, UserUncheckedUpdateInputSchema ]),
  where: UserWhereUniqueInputSchema, 
}).strict();

export const UserUpdateManyArgsSchema: z.ZodType<Prisma.UserUpdateManyArgs> = z.object({
  data: z.union([ UserUpdateManyMutationInputSchema, UserUncheckedUpdateManyInputSchema ]),
  where: UserWhereInputSchema.optional(), 
  limit: z.number().optional(),
}).strict();

export const UserUpdateManyAndReturnArgsSchema: z.ZodType<Prisma.UserUpdateManyAndReturnArgs> = z.object({
  data: z.union([ UserUpdateManyMutationInputSchema, UserUncheckedUpdateManyInputSchema ]),
  where: UserWhereInputSchema.optional(), 
  limit: z.number().optional(),
}).strict();

export const UserDeleteManyArgsSchema: z.ZodType<Prisma.UserDeleteManyArgs> = z.object({
  where: UserWhereInputSchema.optional(), 
  limit: z.number().optional(),
}).strict();

export const StudentCreateArgsSchema: z.ZodType<Prisma.StudentCreateArgs> = z.object({
  select: StudentSelectSchema.optional(),
  include: StudentIncludeSchema.optional(),
  data: z.union([ StudentCreateInputSchema, StudentUncheckedCreateInputSchema ]),
}).strict();

export const StudentUpsertArgsSchema: z.ZodType<Prisma.StudentUpsertArgs> = z.object({
  select: StudentSelectSchema.optional(),
  include: StudentIncludeSchema.optional(),
  where: StudentWhereUniqueInputSchema, 
  create: z.union([ StudentCreateInputSchema, StudentUncheckedCreateInputSchema ]),
  update: z.union([ StudentUpdateInputSchema, StudentUncheckedUpdateInputSchema ]),
}).strict();

export const StudentCreateManyArgsSchema: z.ZodType<Prisma.StudentCreateManyArgs> = z.object({
  data: z.union([ StudentCreateManyInputSchema, StudentCreateManyInputSchema.array() ]),
  skipDuplicates: z.boolean().optional(),
}).strict();

export const StudentCreateManyAndReturnArgsSchema: z.ZodType<Prisma.StudentCreateManyAndReturnArgs> = z.object({
  data: z.union([ StudentCreateManyInputSchema, StudentCreateManyInputSchema.array() ]),
  skipDuplicates: z.boolean().optional(),
}).strict();

export const StudentDeleteArgsSchema: z.ZodType<Prisma.StudentDeleteArgs> = z.object({
  select: StudentSelectSchema.optional(),
  include: StudentIncludeSchema.optional(),
  where: StudentWhereUniqueInputSchema, 
}).strict();

export const StudentUpdateArgsSchema: z.ZodType<Prisma.StudentUpdateArgs> = z.object({
  select: StudentSelectSchema.optional(),
  include: StudentIncludeSchema.optional(),
  data: z.union([ StudentUpdateInputSchema, StudentUncheckedUpdateInputSchema ]),
  where: StudentWhereUniqueInputSchema, 
}).strict();

export const StudentUpdateManyArgsSchema: z.ZodType<Prisma.StudentUpdateManyArgs> = z.object({
  data: z.union([ StudentUpdateManyMutationInputSchema, StudentUncheckedUpdateManyInputSchema ]),
  where: StudentWhereInputSchema.optional(), 
  limit: z.number().optional(),
}).strict();

export const StudentUpdateManyAndReturnArgsSchema: z.ZodType<Prisma.StudentUpdateManyAndReturnArgs> = z.object({
  data: z.union([ StudentUpdateManyMutationInputSchema, StudentUncheckedUpdateManyInputSchema ]),
  where: StudentWhereInputSchema.optional(), 
  limit: z.number().optional(),
}).strict();

export const StudentDeleteManyArgsSchema: z.ZodType<Prisma.StudentDeleteManyArgs> = z.object({
  where: StudentWhereInputSchema.optional(), 
  limit: z.number().optional(),
}).strict();

export const CourseCreateArgsSchema: z.ZodType<Prisma.CourseCreateArgs> = z.object({
  select: CourseSelectSchema.optional(),
  include: CourseIncludeSchema.optional(),
  data: z.union([ CourseCreateInputSchema, CourseUncheckedCreateInputSchema ]),
}).strict();

export const CourseUpsertArgsSchema: z.ZodType<Prisma.CourseUpsertArgs> = z.object({
  select: CourseSelectSchema.optional(),
  include: CourseIncludeSchema.optional(),
  where: CourseWhereUniqueInputSchema, 
  create: z.union([ CourseCreateInputSchema, CourseUncheckedCreateInputSchema ]),
  update: z.union([ CourseUpdateInputSchema, CourseUncheckedUpdateInputSchema ]),
}).strict();

export const CourseCreateManyArgsSchema: z.ZodType<Prisma.CourseCreateManyArgs> = z.object({
  data: z.union([ CourseCreateManyInputSchema, CourseCreateManyInputSchema.array() ]),
  skipDuplicates: z.boolean().optional(),
}).strict();

export const CourseCreateManyAndReturnArgsSchema: z.ZodType<Prisma.CourseCreateManyAndReturnArgs> = z.object({
  data: z.union([ CourseCreateManyInputSchema, CourseCreateManyInputSchema.array() ]),
  skipDuplicates: z.boolean().optional(),
}).strict();

export const CourseDeleteArgsSchema: z.ZodType<Prisma.CourseDeleteArgs> = z.object({
  select: CourseSelectSchema.optional(),
  include: CourseIncludeSchema.optional(),
  where: CourseWhereUniqueInputSchema, 
}).strict();

export const CourseUpdateArgsSchema: z.ZodType<Prisma.CourseUpdateArgs> = z.object({
  select: CourseSelectSchema.optional(),
  include: CourseIncludeSchema.optional(),
  data: z.union([ CourseUpdateInputSchema, CourseUncheckedUpdateInputSchema ]),
  where: CourseWhereUniqueInputSchema, 
}).strict();

export const CourseUpdateManyArgsSchema: z.ZodType<Prisma.CourseUpdateManyArgs> = z.object({
  data: z.union([ CourseUpdateManyMutationInputSchema, CourseUncheckedUpdateManyInputSchema ]),
  where: CourseWhereInputSchema.optional(), 
  limit: z.number().optional(),
}).strict();

export const CourseUpdateManyAndReturnArgsSchema: z.ZodType<Prisma.CourseUpdateManyAndReturnArgs> = z.object({
  data: z.union([ CourseUpdateManyMutationInputSchema, CourseUncheckedUpdateManyInputSchema ]),
  where: CourseWhereInputSchema.optional(), 
  limit: z.number().optional(),
}).strict();

export const CourseDeleteManyArgsSchema: z.ZodType<Prisma.CourseDeleteManyArgs> = z.object({
  where: CourseWhereInputSchema.optional(), 
  limit: z.number().optional(),
}).strict();

export const EnrollmentCreateArgsSchema: z.ZodType<Prisma.EnrollmentCreateArgs> = z.object({
  select: EnrollmentSelectSchema.optional(),
  include: EnrollmentIncludeSchema.optional(),
  data: z.union([ EnrollmentCreateInputSchema, EnrollmentUncheckedCreateInputSchema ]),
}).strict();

export const EnrollmentUpsertArgsSchema: z.ZodType<Prisma.EnrollmentUpsertArgs> = z.object({
  select: EnrollmentSelectSchema.optional(),
  include: EnrollmentIncludeSchema.optional(),
  where: EnrollmentWhereUniqueInputSchema, 
  create: z.union([ EnrollmentCreateInputSchema, EnrollmentUncheckedCreateInputSchema ]),
  update: z.union([ EnrollmentUpdateInputSchema, EnrollmentUncheckedUpdateInputSchema ]),
}).strict();

export const EnrollmentCreateManyArgsSchema: z.ZodType<Prisma.EnrollmentCreateManyArgs> = z.object({
  data: z.union([ EnrollmentCreateManyInputSchema, EnrollmentCreateManyInputSchema.array() ]),
  skipDuplicates: z.boolean().optional(),
}).strict();

export const EnrollmentCreateManyAndReturnArgsSchema: z.ZodType<Prisma.EnrollmentCreateManyAndReturnArgs> = z.object({
  data: z.union([ EnrollmentCreateManyInputSchema, EnrollmentCreateManyInputSchema.array() ]),
  skipDuplicates: z.boolean().optional(),
}).strict();

export const EnrollmentDeleteArgsSchema: z.ZodType<Prisma.EnrollmentDeleteArgs> = z.object({
  select: EnrollmentSelectSchema.optional(),
  include: EnrollmentIncludeSchema.optional(),
  where: EnrollmentWhereUniqueInputSchema, 
}).strict();

export const EnrollmentUpdateArgsSchema: z.ZodType<Prisma.EnrollmentUpdateArgs> = z.object({
  select: EnrollmentSelectSchema.optional(),
  include: EnrollmentIncludeSchema.optional(),
  data: z.union([ EnrollmentUpdateInputSchema, EnrollmentUncheckedUpdateInputSchema ]),
  where: EnrollmentWhereUniqueInputSchema, 
}).strict();

export const EnrollmentUpdateManyArgsSchema: z.ZodType<Prisma.EnrollmentUpdateManyArgs> = z.object({
  data: z.union([ EnrollmentUpdateManyMutationInputSchema, EnrollmentUncheckedUpdateManyInputSchema ]),
  where: EnrollmentWhereInputSchema.optional(), 
  limit: z.number().optional(),
}).strict();

export const EnrollmentUpdateManyAndReturnArgsSchema: z.ZodType<Prisma.EnrollmentUpdateManyAndReturnArgs> = z.object({
  data: z.union([ EnrollmentUpdateManyMutationInputSchema, EnrollmentUncheckedUpdateManyInputSchema ]),
  where: EnrollmentWhereInputSchema.optional(), 
  limit: z.number().optional(),
}).strict();

export const EnrollmentDeleteManyArgsSchema: z.ZodType<Prisma.EnrollmentDeleteManyArgs> = z.object({
  where: EnrollmentWhereInputSchema.optional(), 
  limit: z.number().optional(),
}).strict();