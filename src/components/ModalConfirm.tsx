interface Props {
  show: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function ModalConfirm({ show, onConfirm, onCancel }: Props) {
  if (!show) return null;

  return (
    <div
      className="position-fixed top-0 start-0 w-100 h-100 bg-dark bg-opacity-50 d-flex align-items-center justify-content-center"
      style={{ zIndex: 1050 }}
    >
      <div className="bg-white p-4 rounded shadow" style={{ minWidth: 300 }}>
        <h5>آیا مطمئنی؟</h5>
        <p>تراکنش حذف خواهد شد.</p>
        <div className="d-flex justify-content-end gap-2 mt-3">
          <button className="btn btn-danger" onClick={onConfirm}>
            حذف
          </button>
          <button className="btn btn-secondary" onClick={onCancel}>
            انصراف
          </button>
        </div>
      </div>
    </div>
  );
}
