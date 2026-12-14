import { useEffect } from "react";
import { Details } from "./components/Details";
import { EntryList } from "./components/EntryList";
import { PathBar } from "./components/PathBar";
import { StatusBar } from "./components/StatusBar";
import { useKeyboard } from "./hooks/useKeyboard";
import { useFileStore } from "./store";

function App() {
  const cwd = useFileStore((state) => state.cwd);
  const entries = useFileStore((state) => state.entries);
  const cursor = useFileStore((state) => state.cursor);
  const listOptions = useFileStore((state) => state.listOptions);
  const loading = useFileStore((state) => state.loading);
  const error = useFileStore((state) => state.error);
  const initialize = useFileStore((state) => state.initialize);
  const enter = useFileStore((state) => state.enter);
  const selectIndex = useFileStore((state) => state.selectIndex);
  useKeyboard();
  useEffect(() => { void initialize(); }, [initialize]);
  return <main className="h-screen w-screen bg-slate-900 text-slate-100 font-mono flex flex-col overflow-hidden">
    <div className="flex min-h-0 flex-1">
      <div className="flex min-w-0 flex-1 flex-col">
        <PathBar path={cwd} loading={loading} />
        <EntryList entries={entries} cursor={cursor} onSelect={selectIndex} onOpen={() => { void enter(); }} />
      </div>
      <Details />
    </div>
    <StatusBar count={entries.length} cursor={cursor} options={listOptions} error={error} />
  </main>;
}

export default App;
