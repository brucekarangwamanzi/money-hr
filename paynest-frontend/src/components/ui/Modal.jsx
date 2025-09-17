export default function Modal({ open, onClose, title, children, footer }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 bg-black/30 flex items-center justify-center p-4">
      <div className="bg-white rounded w-full max-w-lg overflow-hidden">
        <div className="px-6 py-4 border-b font-semibold">{title}</div>
        <div className="px-6 py-4">{children}</div>
        <div className="px-6 py-4 border-t flex justify-end gap-2">{footer}</div>
      </div>
      <button className="absolute inset-0" onClick={onClose} aria-label="Close" />
    </div>
  );
}
