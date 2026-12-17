import { Box } from "@mui/material";
import { ReactNode, useLayoutEffect, useRef, useState } from "react";

import { trailBox, trailSvg } from "./styles";

type Point = { x: number; y: number };

const WAVE_CURVE = 1.3; // quanto maior, mais arredondada a onda
const SIDE_CURVE = 110; // quanto a curva abre para o lado quando os itens estão alinhados
const SAME_COLUMN_DISTANCE = 60; // abaixo disso, os itens contam como alinhados

// Itens em lados opostos: onda arredondada de um até o outro.
function waveCurve(from: Point, to: Point) {
    const curve = (to.y - from.y) * WAVE_CURVE;

    return `C ${from.x} ${from.y + curve}, ${to.x} ${to.y - curve}, ${to.x} ${to.y}`;
}

// Itens na mesma coluna (telas menores): curva oval, alternando os lados.
function sideCurve(from: Point, to: Point, index: number) {
    const side = index % 2 === 0 ? -SIDE_CURVE : SIDE_CURVE;

    return `C ${from.x + side} ${from.y}, ${to.x + side} ${to.y}, ${to.x} ${to.y}`;
}

function buildPath(points: Point[]) {
    return points
        .map((point, index) => {
            if (index === 0) return `M ${point.x} ${point.y}`;

            const previous = points[index - 1];
            const sameColumn = Math.abs(point.x - previous.x) < SAME_COLUMN_DISTANCE;

            return sameColumn
                ? sideCurve(previous, point, index)
                : waveCurve(previous, point);
        })
        .join(" ");
}

// Desenha uma trilha entre os filhos marcados com "data-trail-point".
// A posição de cada um é medida na tela, então a trilha acompanha
// qualquer mudança de margem ou de quantidade de itens.
export default function StepTrail({ children }: { children: ReactNode }) {
    const boxRef = useRef<HTMLDivElement>(null);
    const [path, setPath] = useState("");

    useLayoutEffect(() => {
        const box = boxRef.current;
        if (!box) return;

        const updatePath = () => {
            const boxRect = box.getBoundingClientRect();

            // Centro de cada ícone, relativo ao container
            const points = Array.from(
                box.querySelectorAll("[data-trail-point]")
            ).map((element) => {
                const rect = element.getBoundingClientRect();

                return {
                    x: rect.left - boxRect.left + rect.width / 2,
                    y: rect.top - boxRect.top + rect.height / 2,
                };
            });

            setPath(points.length > 1 ? buildPath(points) : "");
        };

        updatePath();

        const observer = new ResizeObserver(updatePath);
        observer.observe(box);

        return () => observer.disconnect();
    }, [children]);

    return (
        <Box ref={boxRef} sx={trailBox}>
            <Box component="svg" aria-hidden sx={trailSvg}>
                <path d={path} />
            </Box>

            {children}
        </Box>
    );
}
