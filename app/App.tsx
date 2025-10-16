"use client";

import { useCallback } from "react";
import { ChatKitPanel, type FactAction } from "@/components/ChatKitPanel";
import { useColorScheme } from "@/hooks/useColorScheme";

export default function App() {
  const { scheme, setScheme } = useColorScheme();

  const handleWidgetAction = useCallback(async (action: FactAction) => {
    if (process.env.NODE_ENV !== "production") {
      console.info("[ChatKitPanel] widget action", action);
    }
  }, []);

  const handleResponseEnd = useCallback(() => {
    if (process.env.NODE_ENV !== "production") {
      console.debug("[ChatKitPanel] response end");
    }
  }, []);

  // Cast ChatKitPanel to any to add workflowId prop (fixes TS error)
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const ChatKitPanelAny = ChatKitPanel as any;

  return (
    <main className="flex min-h-screen flex-col items-center justify-end bg-slate-100 dark:bg-slate-950">
      <div className="mx-auto w-full max-w-5xl">
        <div className="p-4 text-center">
          <h1 className="text-2xl font-bold mb-2">The Study Abroad Content Engine</h1>
          <p className="text-gray-600 dark:text-gray-300">Type a topic like UK visas 2026 for content and I will generate 3 engaging ideas.</p>
        </div>
        <ChatKitPanelAny
          workflowId="wf_68f1295474088190aa722f73dffb540d01c2ee220c438349"
          theme={scheme}
          onWidgetAction={handleWidgetAction}
          onResponseEnd={handleResponseEnd}
          onThemeRequest={setScheme}
        />
      </div>
    </main>
  );
}