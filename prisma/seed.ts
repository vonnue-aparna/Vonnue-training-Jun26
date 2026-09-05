import { studentCreateInput } from "../generated/prisma/models";
import { prisma } from "../lib/prisma";

async function main() {
    const students: studentCreateInput[] = [
        {
            first_name: "student",
            last_name: "1",
            email: "student1@mail.com",
            dob: "2004-05-20",
        },
    ];

    await prisma.student.createMany({
        data: students,
    });
}

main()
    .catch((e) => {
        console.log(e);
    })
    .finally(() => {
        prisma.$disconnect();
    });
