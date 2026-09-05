import { Prisma } from "../../../generated/prisma/client.ts";
import { prisma } from "../../db/prisma.ts";

// type StudentFilters = {
//   sortField?: "firstName" | "lastName" | "enrollment_Date" | "date_of_birth";
//   sortDirection?: "asc" | "desc";
//   search?: string;
// };

type PaginationInput = {
  page: number;
  pageSize: number;
};

export class StudentRepository {
  async create(data: Prisma.StudentUncheckedCreateInput) {
    return prisma.student.create({
      data,
    });
  }
  async findById(id: string) {
    return prisma.student.findUnique({
      where: { id },
    });
  }
  async findMany(pagination: PaginationInput) {
    const [items, total] = await Promise.all([
      prisma.student.findMany({
        skip: (pagination.page - 1) * pagination.pageSize,
        take: pagination.pageSize,
      }),
      prisma.student.count(),
    ]);

    return { items, total };
  }
  async delete(id: string) {
    return prisma.student.delete({
      where: { id },
    });
  }
  async update(id: string, data: Prisma.StudentUncheckedUpdateInput) {
    return prisma.student.update({
      where: { id },
      data,
    });
  }
}
