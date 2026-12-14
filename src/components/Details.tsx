
import { Fragment, useEffect } from "react";
import { useFileStore } from "../store";
import type { EntryInfo } from "../types";

export function Details() {
  const entry = useFileStore((state) => state.entries[state.cursor]);
  const info = useFileStore((state) => state.info);
  const inspectEntry = useFileStore((state) => state.inspectEntry);

  useEffect(() => inspectEntry(entry), [entry, inspectEntry]);

  return (
    <aside aria-label="Entry details" className="w-[clamp(10rem,36vw,21rem)] shrink-0 overflow-y-auto border-l border-slate-700 px-4 py-3 text-xs">
      {entry ? (
        <>
          <h2 className="break-all text-sm text-emerald-400">{entry.name}</h2>
          <p className="mt-1 break-all text-slate-400">{entry.path}</p>
          {info && info.path === entry.path && <Metadata info={info} />}
        </>
      ) : <p className="text-slate-400">No entry selected</p>}
    </aside>
  );
}

function Metadata({ info }: { info: EntryInfo }) {
  const isDirectory = info.kind === "directory";
  const size = info.size >= 1024
    ? `${info.sizeHuman} (${info.size.toLocaleString()} B)`
    : info.sizeHuman;
  const fields: [string, string | number][] = [
    ["Kind", info.kind],
    ["Size", isDirectory ? "—  (press u to measure)" : size],
    ["Mode", `${info.modeString}  0${info.mode.toString(8).padStart(3, "0")}`],
    ["Owner", formatIdentity(info.owner, info.uid)],
    ["Group", formatIdentity(info.group, info.gid)],
    ["Modified", formatTimestamp(info.modifiedMs)],
    ["Accessed", formatTimestamp(info.accessedMs)],
    ["Created", formatTimestamp(info.createdMs)],
    ["Inode", info.inode],
    ["Hard links", info.nlink],
    ["Hidden", info.isHidden ? "Yes" : "No"],
    ["MIME type", info.mimeType ?? "—"],
  ];
  if (isDirectory) fields.push(["Children", info.childCount ?? "—"]);
  if (info.isSymlink) {
    fields.push(
      ["Link target", info.symlinkTarget ?? "—"],
      ["Resolved", info.isBrokenSymlink ? "Broken link" : info.symlinkResolved ?? "—"],
    );
  }

  return (
    <dl className="mt-4 grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-2">
      {fields.map(([label, value]) => (
        <Fragment key={label}>
          <dt className="text-slate-400">{label}</dt>
          <dd className="min-w-0 [overflow-wrap:anywhere]">{value}</dd>
        </Fragment>
      ))}
    </dl>
  );
}

function formatIdentity(name: string, id: number) {
  return name === String(id) ? name : `${name} (${id})`;
}

function formatTimestamp(time: number | null) {
  return time === null ? "—" : new Date(time).toLocaleString("sv-SE");
}
