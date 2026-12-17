export const mainBox = {
    backgroundColor: "#3B4887",
    borderRadius: "15px",
    display: "flex",
    flexDirection: "row",
    position: "relative",
    alignItems: "center",
    cursor: "pointer",
}

export const titleDescriptionBox = {
    display: "flex",
    flexDirection: "column"
}

export const textLevel = {
    fontFamily: "-apple-system",
    color: "#ffff"
}

export const dividerLevel = {
    width: "150px",
    height: "2px",
    borderRadius: "10px",
    backgroundColor: "#d4d4d4"
}

export const openAndClose = {
    position: "absolute",
    top: "50%",
    transform: "translateY(-50%)",
    objectFit: "contain",
    "&:hover": {
        color: "#fff",
        cursor: "pointer"
    }
}

export const levelOpen = {
    height: "auto",
    backgroundColor: "#b3ddff",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    borderRadius: "20px",
    marginTop: "-80px",
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-end",
    padding: "40px",
    marginLeft: "20%",
}

export const itemBox = {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    transition: "transform 0.3s ease, box-shadow 0.3s ease",
    ":hover": {
        transform: "translateY(-5px)",
        cursor: "pointer"
    }
}

export const numberItem = {
    fontSize: "35px",
    fontWeight: "bold",
    position: "absolute",
    top: "40px",
    color: "#790000",
    textShadow: "2px 2px 4px rgba(0, 0, 0, 0.72)"
}

export const titleItem = {
    fontFamily: "-apple-system",
    fontSize: "15px",
    fontWeight: "bold",
    width: "150px"
}

export const trailBox = {
    position: "relative",
    zIndex: 0,
    width: "100%",
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-end"
}

export const trailSvg = {
    position: "absolute",
    inset: 0,
    width: "100%",
    height: "100%",
    zIndex: -1, // atrás dos ícones e títulos
    pointerEvents: "none",
    fill: "none",
    stroke: "#ffffff",
    strokeWidth: 5,
    strokeDasharray: "10 12",
    strokeLinecap: "round"
}
