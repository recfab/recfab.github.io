import { useState } from "react";

interface DFHToolProps {}

type HierarchyDepth = "year" | "month" | "day";

interface JournalConfigProps {}
function JournalConfig({}: JournalConfigProps) {
  let [depth, setDepth] = useState<HierarchyDepth>("month");
  return (
    <div className="journal-config">
      <label>Depth:</label>
      <label>
        <input
          type="radio"
          name="depth"
          value="year"
          checked={depth === "year"}
        />
        year
      </label>
      <label>
        <input
          type="radio"
          name="depth"
          value="month"
          checked={depth === "month"}
        />
        month
      </label>
      <label>
        <input
          type="radio"
          name="depth"
          value="day"
          checked={depth === "day"}
        />
        day
      </label>
    </div>
  );
}

export default function DateFolderHierarchyTool({}: DFHToolProps) {
  return (
    <div>
      <JournalConfig />
    </div>
  );
}
