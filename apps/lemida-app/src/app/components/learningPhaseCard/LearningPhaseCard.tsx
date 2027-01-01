import { Box, Typography, Divider, useMediaQuery } from "@mui/material";
import Image from "next/image";
import ExpandCircleDownIcon from '@mui/icons-material/ExpandCircleDown';
import HighlightOffIcon from '@mui/icons-material/HighlightOff';
import { useRouter } from "next/navigation";

import theme from "@/theme";
import StepTrail from "./StepTrail";
import { 
    mainBox, 
    titleDescriptionBox, 
    textLevel, 
    dividerLevel, 
    openAndClose, 
    levelOpen, 
    itemBox, 
    numberItem, 
    titleItem 
} from "./styles";
import { useStepProgress } from "@/hooks/useStepProgress";
import { useModal } from "../modal";

type LearningPhaseCardProps = {
    activity: {
        id: number;
        title: string;
        phase: string;
        image: string;
        steps: {
            id: string;
            title: string;
            route: string;
            require_step?: string | null;
        }[];
    };
    activityOpen: boolean;
    onToggle: () => void;
    userId: string;
};

export default function LearningPhaseCard({
    activity,
    activityOpen,
    onToggle,
    userId,
}: LearningPhaseCardProps) {

    const CurrentIcon = activityOpen ? HighlightOffIcon : ExpandCircleDownIcon;

    const {
        allStepsProgress
    } = useStepProgress(undefined, userId);

    const { openModal } = useModal();

    const router = useRouter();

    const isMd = useMediaQuery(theme.breakpoints.up("md"));
    const isSm = useMediaQuery(theme.breakpoints.up("sm"));
    const isXs = useMediaQuery(theme.breakpoints.up("xs"));

    return (
        <Box
            sx={{
                width: "100%"
            }}
        >
            <Box
                onClick={onToggle}
                sx={{
                    ...mainBox,
                    width: isMd ? "60%" : "105%",
                    height: activityOpen ? "50px" : "155px",
                    marginLeft: isMd ? "20%" : "-2.5%"
                }}
            >
                {isMd && (
                    <Image
                        src={"/images/tentaculo_imagem_aprendizado1.png"}
                        alt="Imagem tentáculos de polvo"
                        width={300}
                        height={211}
                        style={{
                            position: "absolute",
                            left: 0,
                            top: activityOpen ? "300%" : "30%",
                            transform: 
                                activityOpen ? "translateY(-50%) rotate(90deg)" 
                                : "translateY(-50%)",
                            objectFit: "contain"
                        }}
                    />
                )}

                <Box
                    sx={{
                        ...titleDescriptionBox,
                        marginLeft: isMd ? "40%" : "25%",
                    }}
                >
                    {!activityOpen && (
                        <Typography
                            sx={{
                                ...textLevel,
                                fontSize: isMd ? "30px" : "50px",
                            }}
                        >
                            {activity.phase}
                        </Typography>
                    )}

                    {!activityOpen && (
                        <Divider
                            sx={dividerLevel}
                        />
                    )}

                    {isMd && (
                        <Typography
                            sx={{
                                ...textLevel,
                                fontSize: "30px",
                            }}
                        >
                            {activity.title}
                        </Typography>
                    )}
                </Box>

                <CurrentIcon
                    sx={{
                        ...openAndClose,
                        right: isMd ? "2%" : !isMd && activityOpen ? "46%" : "5%",
                    }}
                />
            </Box>

            {activityOpen && (
                <Box
                    sx={{
                        ...levelOpen,
                        width: isMd ? "60%" : "105%",
                        margin: isMd ? "10px 0 0 20%" : "10px 0 0 -2.5%",
                    }}
                >

                    <StepTrail>
                        {activity.steps.map((item, index) => {
                            const itemRequired =
                                !item.require_step ||
                                allStepsProgress.some(
                                    (stepProgress: any) => stepProgress.step_id === item.require_step
                                );

                            return (
                                <Box 
                                    key={index}
                                    sx={{
                                        ...itemBox,
                                        marginRight:
                                            index % 2 === 0 && isMd ? "3%"
                                            : isMd ? "40%"
                                            : isSm ? "30%"
                                            : isXs ? "10%"
                                            : undefined
                                    }}
                                >
                                    <Box
                                        data-trail-point
                                        sx={{
                                            position: "relative",
                                            display: "flex",
                                            flexDirection: "column",
                                            alignItems: "center",
                                            marginLeft: {
                                                xs: "15%",
                                                md: "0"
                                            }
                                        }}
                                        onClick={() => {
                                            if (!itemRequired) {
                                                openModal('Conclua o item disponível primeiro', 'info');
                                                return;
                                            };

                                            const route = item.is_finish_step
                                                ? `${item.route}&isFinishStep=true`
                                                : item.route;

                                            router.push(route);
                                        }}
                                    >
                                        <Typography
                                            sx={{
                                                ...numberItem,
                                                zIndex: 1,
                                                color: !itemRequired ? "#202020" : "#790000"
                                            }}
                                        >
                                            {index + 1}
                                        </Typography>
                                        
                                        <Image
                                            src={"/images/icone_mapa.png"}
                                            width={130}
                                            height={130}
                                            alt={`Ícone do ${item.title}`}
                                            style={{
                                                filter: itemRequired
                                                    ? "grayscale(0%)"
                                                    : "grayscale(100%)"
                                            }}
                                        />
                                    </Box>
                                    <Typography
                                        sx={titleItem}
                                    >
                                        {item.title}
                                    </Typography>
                                </Box>
                        )})}
                    </StepTrail>
                </Box>
            )}
        </Box>
    )
}