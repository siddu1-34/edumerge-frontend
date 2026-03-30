interface Props {
  label: string;
  onClick?: () => void;
  type?: "primary" | "danger" | "success";
}

export default function Button({ label, onClick, type = "primary" }: Props) {
  return (
    <button className={`btn btn-${type}`} onClick={onClick}>
      {label}
    </button>
  );
}