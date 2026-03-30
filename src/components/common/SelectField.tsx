interface Props {
  label: string;
  options: any[];
  value: string;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  labelKey?: string;
  valueKey?: string;
}

export default function SelectField({
  label,
  options,
  value,
  onChange,
  labelKey = "name",   // 🔥 default label
  valueKey = "_id",    // 🔥 default value
}: Props) {
  return (
    <div className="mb-3">
      <label>{label}</label>
      <select className="form-control" value={value} onChange={onChange}>
        <option value="">Select {label}</option>

        {options.map((opt) => (
          <option key={opt[valueKey]} value={opt[valueKey]}>
            {opt[labelKey] || opt.quotaType} {/* fallback */}
          </option>
        ))}
      </select>
    </div>
  );
}