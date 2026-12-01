export default function EditorialHeading({
  text = '',
  italicWord = '',
  className = '',
  as: Tag = 'h2',
}) {
  if (!text) return null;

  if (italicWord && text.toLowerCase().includes(italicWord.toLowerCase())) {
    const idx = text.toLowerCase().indexOf(italicWord.toLowerCase());
    const before = text.slice(0, idx);
    const match = text.slice(idx, idx + italicWord.length);
    const after = text.slice(idx + italicWord.length);

    return (
      <Tag className={`font-heading tracking-tight leading-[1.02] ${className}`}>
        {before}
        <span className="font-accent italic font-normal">{match}</span>
        {after}
      </Tag>
    );
  }

  return (
    <Tag className={`font-heading tracking-tight leading-[1.02] ${className}`}>
      {text}
    </Tag>
  );
}
