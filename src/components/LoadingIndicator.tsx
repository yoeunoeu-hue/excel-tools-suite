
import { Loader2 } from 'lucide-react';

export function LoadingIndicator({ text = 'Loading...' }: { text?: string }) {
  return (
    <div className="flex items-center justify-center">
      <Loader2 className="animate-spin mr-2" />
      <span>{text}</span>
    </div>
  );
}
