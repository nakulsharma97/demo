import { Loader2 } from "lucide-react";
import { type JSX } from "react";

function LoadingSpinner(): JSX.Element {
  return (
    <div className={`flex grow flex-col items-center justify-center gap-3`} role="status" aria-live="polite" aria-busy="true">
      <Loader2 className={`animate-spin text-dark/80`} size={64} />
      <span className={`text-sm font-medium text-dark/70`}>Loading content</span>
    </div>
  );
}

export default LoadingSpinner;
