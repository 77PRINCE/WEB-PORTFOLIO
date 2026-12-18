export function RichTextBlock({ heading, paragraphs }: { heading: string; paragraphs: string[] }) {
  return (
    <div className="unveil" style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
      <h2 className="t-headline">{heading}</h2>
      {paragraphs.map((p, idx) => (
        <p key={idx} className="t-body" style={{ margin: 0 }}>
          {p}
        </p>
      ))}
    </div>
  );
}
