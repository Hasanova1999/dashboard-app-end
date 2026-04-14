interface ErrorMessageProps {
  message: string;
  onRetry?: () => void;
}

function ErrorMessage({ message, onRetry }: ErrorMessageProps) {
  return (
    <div className="error-container">
      <span className="error-icon">⚠️</span>
      <p className="error-text">{message}</p>
      {onRetry && (
        <button onClick={onRetry} className="retry-btn">
          🔄 Yenidən cəhd et
        </button>
      )}
    </div>
  );
}

export default ErrorMessage;
