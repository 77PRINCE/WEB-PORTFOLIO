export function DividerBlock({ style }: { style: "line" | "space" }) {
  if (style === "space") {
    return <div style={{ height: "24px" }} aria-hidden="true" />;
  }
  return (
    <hr
      style={{
        border: 0,
        borderTop: "1px solid var(--c-border)",
        margin: 0,
      }}
    />
  );
}
