import { findDataCourse } from "@/services/dataCourse";
import { useEffect, useState } from "react";

export function useDataCourse(course_id: string | undefined) {
    const [dataCourse, setDataCourse] = useState<any[]>([]);
    const [dataCourseError, setDataCourseError] = useState<string>("");
    const [dataCourseIsloading, setDataCourseIsloading] = useState<boolean>(false);

    useEffect(() => {
        if (!course_id) {
            setDataCourse([]);
            return;
        }

        async function getDataCourse() {
            try {
                setDataCourseIsloading(true);
                setDataCourseError("");

                const response = await findDataCourse(course_id);

                setDataCourse(response.dataCourse);
            } catch (err) {
                setDataCourseError(
                    err instanceof Error
                        ? err.message
                        : "Erro desconhecido ao buscar dados do curso."
                );
            } finally {
                setDataCourseIsloading(false);
            }
        }

        getDataCourse();
    }, [course_id]);

    const countStepsDataCourse = dataCourse.reduce((total, item) => {
        return total + (item.steps?.length ?? 0);
    }, 0);

    return {
        dataCourse,
        dataCourseError,
        dataCourseIsloading,
        countStepsDataCourse
    };
}
