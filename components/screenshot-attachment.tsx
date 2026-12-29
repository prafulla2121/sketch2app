import Spinner from "@/components/spinner";
import { XIcon } from "lucide-react";

type ScreenshotAttachmentProps = {
  hidden: boolean;
  loading: boolean;
  onRemove: () => void;
  previewUrl?: string;
};

// The attached sketch, pinned to the drawing sheet.
export default function ScreenshotAttachment({
  hidden,
  loading,
  onRemove,
  previewUrl,
}: ScreenshotAttachmentProps) {
  if (!loading && !previewUrl) {
    return null;
  }

  return (
    <div
      data-testid="screenshot-attachment"
      className={`${hidden ? "invisible" : ""} relative`}
    >
      <div className="relative flex h-44 min-w-40 max-w-full items-center justify-center overflow-hidden border border-line/50 bg-white sm:h-56">
        {previewUrl && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            alt="Your attached sketch"
            src={previewUrl}
            data-testid="screenshot-preview"
            className={`h-full w-auto max-w-full object-contain transition-opacity ${loading ? "opacity-60" : "opacity-100"}`}
          />
        )}
        {loading && (
          <div
            data-testid="screenshot-upload-progress"
            className="absolute inset-0 flex items-center justify-center bg-white/60 text-[#103460]"
          >
            <Spinner className="size-5" />
          </div>
        )}
      </div>
      {previewUrl && (
        <button
          type="button"
          aria-label="Remove sketch"
          className="absolute -right-3 -top-3 z-10 flex size-7 items-center justify-center rounded-full border border-line bg-sheet text-ink hover:bg-pencil hover:text-pencil-ink"
          onClick={onRemove}
        >
          <XIcon className="size-4" aria-hidden />
        </button>
      )}
    </div>
  );
}
