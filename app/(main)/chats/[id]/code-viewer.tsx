"use client";

import CloseIcon from "@/components/icons/close-icon";
import RefreshIcon from "@/components/icons/refresh";
import { DownloadIcon } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  extractAllCodeBlocks,
  generateIntelligentFilename,
  getFilesFromMessage,
  parseReplySegments,
  toTitleCase,
} from "@/lib/utils";
import { useState, useEffect } from "react";
import type { Chat, Message } from "./page";
import { Share } from "./share";
import { StickToBottom } from "use-stick-to-bottom";
import JSZip from "jszip";
import VersionHistory from "@/components/version-history";
import dynamic from "next/dynamic";

const CodeRunner = dynamic(() => import("@/components/code-runner"), {
  ssr: false,
});
const SyntaxHighlighter = dynamic(
  () => import("@/components/syntax-highlighter"),
  {
    ssr: false,
  },
);

export default function CodeViewer({
  chat,
  streamText,
  message,
  onMessageChange,
  activeTab,
  onTabChange,
  onClose,
  onRequestFix,
  onRestore,
  isFixPending,
  allowAutoFix,
}: {
  chat: Chat;
  streamText: string;
  message?: Message;
  onMessageChange: (v: Message) => void;
  activeTab: string;
  onTabChange: (v: "code" | "preview" | "history") => void;
  onClose: () => void;
  onRequestFix: (e: string) => void;
  onRestore: (
    message: Message | undefined,
    oldVersion: number,
    newVersion: number,
  ) => void;
  isFixPending?: boolean;
  allowAutoFix?: boolean;
}) {
  const streamAllFiles = extractAllCodeBlocks(streamText);

  // Extract the latest (possibly partial) code fence from the stream text
  function extractLatestStreamBlock(
    input: string,
  ): { code: string; language: string; path: string } | undefined {
    if (!input) return undefined;
    // Reuse the shared parser so the streaming view agrees with the stored
    // result (handles GLM's next-line `{path=...}` attribute, dedupe, etc.).
    const fileSegments = parseReplySegments(input).filter(
      (s): s is Extract<typeof s, { type: "file" }> => s.type === "file",
    );
    return fileSegments.at(-1);
  }

  const latestStreamBlock = extractLatestStreamBlock(streamText);

  // Merge stream files with latest partial if necessary
  let mergedStreamFiles = [...streamAllFiles];
  if (latestStreamBlock) {
    const existingIdx = mergedStreamFiles.findIndex(
      (f) => f.path === latestStreamBlock.path,
    );
    if (existingIdx !== -1) {
      mergedStreamFiles[existingIdx] = {
        code: latestStreamBlock.code,
        language: latestStreamBlock.language,
        path: latestStreamBlock.path,
        fullMatch: "",
      };
    } else {
      mergedStreamFiles.push({
        code: latestStreamBlock.code,
        language: latestStreamBlock.language,
        path: latestStreamBlock.path,
        fullMatch: "",
      });
    }
  }

  // Utility to merge base files with overlay files (overlay wins on conflicts)
  function mergeFiles(
    base: Array<{
      code: string;
      language: string;
      path: string;
      fullMatch: string;
    }>,
    overlay: Array<{
      code: string;
      language: string;
      path: string;
      fullMatch: string;
    }>,
  ) {
    const map = new Map<
      string,
      { code: string; language: string; path: string; fullMatch: string }
    >();
    base.forEach((f) => map.set(f.path, f));
    overlay.forEach((f) => map.set(f.path, f));
    return Array.from(map.values());
  }

  // Since each message now contains cumulative files, simplify the logic
  const assistantMessages = chat.messages.filter(
    (m) => m.role === "assistant" && getFilesFromMessage(m).length > 0,
  );

  // Effective files:
  // - While streaming: use the last message's cumulative files overlaid with streamed partials
  // - When displaying a message: use that message's cumulative files directly
  const files = streamText
    ? (() => {
        const lastMessage = assistantMessages.at(-1);
        const baseFiles = lastMessage ? getFilesFromMessage(lastMessage) : [];
        return mergeFiles(baseFiles, mergedStreamFiles);
      })()
    : message
      ? getFilesFromMessage(message)
      : [];

  // Prefer the latest streamed file while streaming; otherwise, App.tsx or first tsx
  const mainFile =
    latestStreamBlock && streamText
      ? files.find((f) => f.path === latestStreamBlock.path) || files.at(-1)
      : files.find((f) => f.path === "App.tsx") ||
        files.find((f) => f.path.endsWith(".tsx")) ||
        files[0];
  const language = mainFile ? mainFile.language : "";

  // Generate app title for display
  const generateAppTitle = (fileList: typeof files) => {
    if (fileList.length === 1) {
      return generateIntelligentFilename(fileList[0].code, fileList[0].language)
        .name;
    }

    // For multiple files, look for App.tsx or main component
    const appFile = fileList.find(
      (f) => f.path === "App.tsx" || f.path.endsWith("App.tsx"),
    );
    if (appFile) {
      const appMatch = appFile.code.match(
        /function\s+(\w+App|\w+Component|\w+)/,
      );
      if (appMatch) {
        return toTitleCase(appMatch[1].replace(/(App|Component)$/, ""));
      }
    }

    // Fallback: use the first file's name
    const firstFile = fileList[0];
    if (firstFile) {
      const name =
        firstFile.path
          .split("/")
          .pop()
          ?.replace(/\.\w+$/, "") || "App";
      return toTitleCase(name.replace(/(App|Component)$/, ""));
    }

    return "App";
  };

  const appTitle = generateAppTitle(files);

  const allAssistantMessages = assistantMessages.some(
    (m) => m.id === message?.id,
  )
    ? assistantMessages
    : message && getFilesFromMessage(message).length > 0
      ? [...assistantMessages, message]
      : assistantMessages;
  const reversedAllAssistantMessages = allAssistantMessages.slice().reverse();
  const currentVersionIndex =
    streamAllFiles.length > 0
      ? allAssistantMessages.length
      : message && allAssistantMessages.some((m) => m.id === message.id)
        ? allAssistantMessages.map((m) => m.id).indexOf(message.id)
        : allAssistantMessages.length - 1;
  const currentVersion =
    (chat.assistantMessagesCountBefore || 0) + currentVersionIndex;

  const [refresh, setRefresh] = useState(0);
  const disabledControls = !!streamText || files.length === 0;
  const selectValue = disabledControls
    ? undefined
    : (allAssistantMessages.length - 1 - currentVersionIndex).toString();

  const timeAgo = (date: Date) => {
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / (1000 * 60));
    if (diffMins < 60) return `${diffMins}m ago`;
    const diffHours = Math.floor(diffMins / 60);
    if (diffHours < 24) return `${diffHours}h ago`;
    const diffDays = Math.floor(diffHours / 24);
    return `${diffDays}d ago`;
  };

  const handleDownloadFiles = async () => {
    if (files.length === 0) return;

    const zip = new JSZip();

    // Add each file to the zip
    files.forEach((file) => {
      zip.file(file.path, file.code);
    });

    // Generate the zip file
    const content = await zip.generateAsync({ type: "blob" });

    // Generate app title for filename
    const appTitle = generateAppTitle(files);
    const filename = `${appTitle.replace(/[^a-zA-Z0-9]/g, "-")}-sketch2app.zip`;

    // Create a download link and trigger the download
    const url = URL.createObjectURL(content);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    toast({
      title: "Files downloaded!",
      description: `${files.length} files downloaded as ${filename}`,
      variant: "default",
    });
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  return (
    <>
      <div className="flex min-h-16 shrink-0 flex-wrap items-center justify-between gap-2 border-b border-line/30 px-3 py-2">
        <div className="inline-flex min-w-0 items-center gap-3">
          <button
            className="hidden size-8 items-center justify-center rounded-sm text-ink-soft hover:bg-paper hover:text-ink md:inline-flex"
            onClick={onClose}
            aria-label="Close the app panel"
          >
            <CloseIcon className="size-5" />
          </button>
          <span className="hidden truncate font-display text-xl font-semibold text-ink md:block">
            {appTitle}
          </span>
          {!disabledControls && (
            <Select
              value={selectValue}
              onValueChange={(value) => {
                if (value === null) return;
                onMessageChange(
                  reversedAllAssistantMessages[parseInt(value)],
                );
              }}
              disabled={disabledControls}
            >
              <SelectTrigger
                aria-label="Choose a version"
                className="h-8 w-[4.5rem] rounded-sm border-line/60 font-display text-base font-semibold text-ink"
              >
                <SelectValue>{`v${currentVersion + 1}`}</SelectValue>
              </SelectTrigger>
              <SelectContent>
                {reversedAllAssistantMessages.map((msg, i) => (
                  <SelectItem key={i} value={i.toString()}>
                    <span className="flex flex-col">
                      <span className="font-semibold">
                        v
                        {(chat.assistantMessagesCountBefore || 0) +
                          (allAssistantMessages.length - 1 - i) +
                          1}
                      </span>
                      <span className="text-xs text-ink-soft">
                        {timeAgo(msg.createdAt)}
                      </span>
                    </span>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
          {currentVersionIndex < allAssistantMessages.length - 1 && message && (
            <button
              onClick={() =>
                onRestore(
                  message,
                  currentVersion + 1,
                  (chat.assistantMessagesCountBefore || 0) +
                    allAssistantMessages.length +
                    1,
                )
              }
              className="bp-btn h-8"
            >
              Restore
            </button>
          )}
        </div>
        <div className="flex rounded-sm border border-line/60 p-0.5">
          <button
            onClick={() => onTabChange("code")}
            data-active={activeTab === "code" ? true : undefined}
            aria-pressed={activeTab === "code"}
            disabled={disabledControls}
            className="inline-flex h-7 items-center justify-center rounded-[2px] px-2.5 text-sm font-medium text-ink-soft transition-colors enabled:hover:text-ink disabled:cursor-not-allowed disabled:opacity-50 data-[active]:bg-ink data-[active]:!text-paper sm:px-3"
          >
            Code
          </button>
          <button
            onClick={() => onTabChange("preview")}
            data-active={activeTab === "preview" ? true : undefined}
            aria-pressed={activeTab === "preview"}
            disabled={disabledControls}
            className="inline-flex h-7 items-center justify-center rounded-[2px] px-2.5 text-sm font-medium text-ink-soft transition-colors enabled:hover:text-ink disabled:cursor-not-allowed disabled:opacity-50 data-[active]:bg-ink data-[active]:!text-paper sm:px-3"
          >
            Preview
          </button>
          <button
            onClick={() => onTabChange("history")}
            data-active={activeTab === "history" ? true : undefined}
            aria-pressed={activeTab === "history"}
            disabled={disabledControls}
            className="inline-flex h-7 items-center justify-center rounded-[2px] px-2.5 text-sm font-medium text-ink-soft transition-colors enabled:hover:text-ink disabled:cursor-not-allowed disabled:opacity-50 data-[active]:bg-ink data-[active]:!text-paper sm:px-3"
          >
            History
          </button>
        </div>
      </div>

      <div className="relative flex grow flex-col overflow-y-auto bg-sheet">
        <div
          className={
            activeTab === "code" ? "flex grow flex-col overflow-hidden" : "hidden"
          }
        >
          <StickToBottom
            className="relative grow overflow-hidden *:!h-[inherit]"
            resize="smooth"
            initial={false}
          >
            <StickToBottom.Content>
              <SyntaxHighlighter
                files={files.map((f) => ({
                  path: f.path,
                  content: f.code,
                  language: f.language,
                }))}
                activePath={
                  streamText
                    ? latestStreamBlock?.path || files.at(-1)?.path
                    : undefined
                }
                disableSelection={!!streamText}
                isStreaming={!!streamText}
              />
            </StickToBottom.Content>
          </StickToBottom>
        </div>
        {activeTab === "history" && !disabledControls && (
          <VersionHistory
            versions={allAssistantMessages.map((m, i) => ({
              id: m.id,
              number: (chat.assistantMessagesCountBefore || 0) + i + 1,
              createdAt: new Date(m.createdAt),
              files: getFilesFromMessage(m),
            }))}
            activeId={message?.id}
            onPreview={(id) => {
              const target = allAssistantMessages.find((m) => m.id === id);
              if (!target) return;
              onMessageChange(target);
              onTabChange("preview");
            }}
            onRestore={(id) => {
              const index = allAssistantMessages.findIndex((m) => m.id === id);
              if (index === -1) return;
              const countBefore = chat.assistantMessagesCountBefore || 0;
              onRestore(
                allAssistantMessages[index],
                countBefore + index + 1,
                countBefore + allAssistantMessages.length + 1,
              );
              onTabChange("preview");
            }}
          />
        )}
        {files.length > 0 && (
          // Mounted as soon as files exist — even while streaming on the Code
          // tab — so the preview pre-warms in the background (bundle, vendor
          // fetches, tailwind CSS) and is ready the moment the tab opens.
          // Auto-fix is disabled while streaming, so partial-bundle errors
          // in the hidden runner are harmless.
          <div
            className={
              // White behind the iframe: the generated app is the user's,
              // so it is never themed by the blueprint palette.
              activeTab === "preview"
                ? "flex h-full items-center justify-center bg-white"
                : "pointer-events-none absolute inset-0 flex h-full items-center justify-center bg-white opacity-0"
            }
            aria-hidden={activeTab !== "preview"}
          >
            <CodeRunner
              onRequestFix={onRequestFix}
              language={language}
              files={files.map((f) => ({ path: f.path, content: f.code }))}
              refreshNonce={refresh}
              previewDebounceMs={streamText ? 400 : 0}
              isFixPending={isFixPending}
              allowAutoFix={allowAutoFix}
              isActivePane={activeTab === "preview"}
            />
          </div>
        )}
      </div>

      <div className="flex items-center justify-between gap-2 border-t border-line/30 px-3 py-2.5">
        <div className="inline-flex items-center gap-2.5 text-sm">
          <Share
            message={
              disabledControls
                ? undefined
                : message && streamAllFiles.length === 0
                  ? message
                  : undefined
            }
          />
          <button
            className="bp-btn-ghost"
            onClick={() => setRefresh((r) => r + 1)}
            disabled={disabledControls}
          >
            <RefreshIcon className="size-3" />
            Refresh
          </button>
          <button
            className="bp-btn-ghost max-md:hidden"
            onClick={handleDownloadFiles}
            disabled={disabledControls}
            title="Download files"
          >
            <DownloadIcon className="size-3" />
            Download
          </button>
        </div>
        <div className="truncate text-xs text-ink-soft md:hidden">{chat.model}</div>
      </div>
    </>
  );
}
