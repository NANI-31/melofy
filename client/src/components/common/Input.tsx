interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

const Input = ({ label, error, className = "", ...rest }: InputProps) => {
  return (
    <div className="space-y-1">
      {label && (
        <label className="text-xs font-medium text-gray-600">{label}</label>
      )}

      <input
        className={`w-full rounded border px-3 py-2 text-sm outline-none focus:border-primary ${className}`}
        {...rest}
      />

      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
};

export default Input;
