import prisma from "../lib/prisma.js";

export class ReportsRepository {
    async dataCertificate(user_id: string) {
        return prisma.$queryRaw`
            SELECT u.first_name, u.last_name, c.name AS course_name,
                i.name AS institution_name
            FROM "user" u
            JOIN user_course uc ON uc.user_id = u.id
            JOIN user_roles ur ON ur.user_id = u.id
            JOIN course c ON uc.course_id = c.id
            JOIN institutions i ON i.id = ur.institution_id
            WHERE u.id = ${user_id}
            AND EXISTS (
                SELECT 1
                FROM interactions inter
                WHERE inter.user_id = u.id
                AND inter.action = 'finish_course'
            )
        `;
    }
}