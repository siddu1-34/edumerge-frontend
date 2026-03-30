// components/common/InputField.tsx
interface Props {
  label: string;
  value?: string;
  onChange: (e: any) => void;
}

export default function InputField({ label, value, onChange }: Props) {
  return (
    <div className="mb-2">
      <label>{label}</label>
      <input className="form-control" value={value} onChange={onChange} />
    </div>
  );
}