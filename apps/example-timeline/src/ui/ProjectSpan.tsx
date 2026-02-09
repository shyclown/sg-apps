export const ProjectSpan = () => {
  return (
    <div
      style={{
        width: "100%",
        color: "white",
        display: "flex",
        flexDirection: "row",
        position: "relative",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 0,
          backgroundColor: "blue",
          border: "1px solid white",
          padding: 4,
          borderRadius: "4px",
          height: 12,
          marginLeft: "-4px",
        }}
      ></div>

      <div
        style={{
          position: "absolute",
          right: 0,
          backgroundColor: "blue",
          border: "1px solid white",
          padding: 4,
          borderRadius: "4px",
          height: 12,
          marginRight: "-4px",
        }}
      ></div>
    </div>
  );
};
