import { LoadingOverlay } from "@/components/feedback/spinner";

/** Root loading UI shown during route segment loading. */
export default function Loading() {
  return (
    <div className="flex min-h-svh items-center justify-center">
      <LoadingOverlay label="Loading" />
    </div>
  );
}
