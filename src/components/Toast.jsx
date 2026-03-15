import { useToast } from "../context/ToastContext";

export default function Toast() {
  const { toast } = useToast();

  if (!toast) return null;

  const bg = toast.type === "success"
    ? "bg-green-500"
    : toast.type === "error"
    ? "bg-red-500"
    : "bg-primary-500";

  return (
    <div className={`fixed bottom-6 right-6 z-50 ${bg} text-white px-6 py-3 rounded-lg shadow-lg animate-fade-in`}>
      {toast.message}
    </div>
  );
}
