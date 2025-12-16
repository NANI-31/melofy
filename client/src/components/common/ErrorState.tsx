interface ErrorStateProps {
  message?: string;
  onRetry?: () => void;
}

const ErrorState = ({ message, onRetry }: ErrorStateProps) => {
  return (
    <div className="text-center py-10 text-red-500">
      <p>{message || "Something went wrong"}</p>

      {onRetry && (
        <button onClick={onRetry} className="mt-3 text-sm underline">
          Retry
        </button>
      )}
    </div>
  );
};

export default ErrorState;
