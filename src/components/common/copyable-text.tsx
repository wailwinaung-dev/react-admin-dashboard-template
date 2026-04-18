import { Copy, CopyCheck } from "lucide-react";
import { useState } from "react";
interface CopyableTextProps {
  showText: string;
  realText: string;
}

export function CopyableText({ showText, realText }: CopyableTextProps) {
  const [copied, setCopied] = useState(false);
  const short = showText ?? realText;

  const handleCopy = async () => {
    await navigator.clipboard.writeText(realText);

    setCopied(true);

    setTimeout(() => {
      setCopied(false);
    }, 1500);
  };

  return (
    <div className="flex items-center gap-1.5">
      <span title={realText} className="cursor-pointer">
        {short}
      </span>

      {copied ? (
        <CopyCheck size={16} className="text-green-800" />
      ) : (
        <Copy
          size={16}
          className="cursor-pointer hover:text-primary transition"
          onClick={handleCopy}
        />
      )}
    </div>
  );
}
