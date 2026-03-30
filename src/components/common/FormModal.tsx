// components/common/FormModal.tsx
interface Props {
  title: string;
  show: boolean;
  onClose: () => void;
  onSubmit: () => void;
  children: React.ReactNode;
}

export default function FormModal({
  title,
  show,
  onClose,
  onSubmit,
  children,
}: Props) {
  if (!show) return null;

  return (
    <div className="modal d-block bg-dark bg-opacity-50">
      <div className="modal-dialog">
        <div className="modal-content">

          <div className="modal-header">
            <h5>{title}</h5>
            <button className="btn-close" onClick={onClose}></button>
          </div>

          <div className="modal-body">{children}</div>

          <div className="modal-footer">
            <button className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button className="btn btn-primary" onClick={onSubmit}>
              Save
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}