interface Props {
  title: string;
  onAdd?: () => void;
}

export default function PageHeader({ title, onAdd }: Props) {
  return (
    <div className="d-flex justify-content-between align-items-center mb-3">
      <h4>{title}</h4>

      {onAdd && (
        <button className="btn btn-primary" onClick={onAdd}>
          + Add
        </button>
      )}
    </div>
  );
}