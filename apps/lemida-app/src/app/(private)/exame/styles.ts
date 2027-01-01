export const mainBox = {
    bgcolor: "#ecececc5",
    borderRadius: "10px",
    padding: "30px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "50px",
};

export const tabsStyle = {
    width: "100%",
    "& .MuiTabs-indicator": {
        backgroundColor: "#003097",
    },
};

export const tabStyle = {
    color: "#5d82b3",
    "&.Mui-selected": {
        color: "#020066",
    },
};

export const questionBox = {
    width: {
        xs: "100%",
        md: "60%",
    },
    display: "flex",
    flexDirection: "column",
    gap: "25px",
    color: "#020066",
};

export const questionTitle = {
    fontSize: {
        xs: "27px",
        md: "40px",
    },
    fontWeight: "bold",
};

export const radioStyle = {
    color: "#5d82b3",
    "&.Mui-checked": {
        color: "#003097",
    },
};

export const navigationBox = {
    display: "flex",
    justifyContent: "space-between",
    gap: "20px",
};

export const navigationButton = {
    backgroundColor: "#003097",
    color: "#fff",
    "&:hover": {
        backgroundColor: "#020066",
    },
};
