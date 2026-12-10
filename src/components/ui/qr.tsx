"use client";

import { QRCodeSVG } from "qrcode.react";
import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { cn } from "@/lib/cn";

export function QrCode({
  value,
  size = 112,
  className,
}: {
  value: string;
  size?: number;
  className?: string;
}) {
  return (
    <span className={cn("inline-block rounded-xl bg-white p-1", className)}>
      <QRCodeSVG
        value={value}
        size={size}
        bgColor="#FFFFFF"
        fgColor="#14221B"
        level="M"
        marginSize={1}
        title="QR code for the FocusFlow Google Play listing"
      />
    </span>
  );
}

export function QrDialog({ value }: { value: string }) {
  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>
        <button
          type="button"
          className="group flex items-center gap-3 rounded-2xl border border-card-border bg-white p-2.5 pr-4 text-left transition-colors hover:border-mint-border hover:bg-mint/40"
        >
          <QrCode value={value} size={68} />
          <span className="flex flex-col">
            <span className="text-[0.8125rem] font-semibold text-text-dark">
              Scan with your Android phone
            </span>
            <span className="mt-0.5 text-[0.6875rem] leading-snug text-text-muted">
              Tap to enlarge the QR code
            </span>
          </span>
        </button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-[rgba(20,34,27,0.4)] backdrop-blur-sm" />
        <Dialog.Content className="fixed left-1/2 top-1/2 z-50 w-[min(92vw,380px)] -translate-x-1/2 -translate-y-1/2 rounded-[26px] border border-card-border bg-white p-6 text-center shadow-soft focus:outline-none">
          <div className="flex items-start justify-between">
            <Dialog.Title className="type-card-title text-left text-text-dark">
              Open FocusFlow on Android
            </Dialog.Title>
            <Dialog.Close asChild>
              <button
                type="button"
                className="-mr-2 -mt-2 inline-flex h-10 w-10 items-center justify-center rounded-full text-text-muted transition-colors hover:bg-mint"
                aria-label="Close QR code"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </Dialog.Close>
          </div>
          <div className="mt-5 flex justify-center">
            <QrCode value={value} size={196} />
          </div>
          <Dialog.Description className="mt-4 text-[0.8125rem] leading-relaxed text-text-muted">
            Point your Android camera at the code. FocusFlow is available on Google Play
            only — there is no iOS version in v1.
          </Dialog.Description>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
