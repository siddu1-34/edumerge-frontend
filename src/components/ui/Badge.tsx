interface Props {
  text: string;
  type?: "success" | "warning" | "info";
}

export default function Badge({ text, type = "info" }: Props) {
  return <span className={`badge bg-${type}`}>{text}</span>;
}