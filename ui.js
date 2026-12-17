"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// extensions/plugins/terminal-viewer-plugin/ui.tsx
var ui_exports = {};
__export(ui_exports, {
  default: () => TerminalViewerDrawer,
  slot: () => slot,
  viewId: () => viewId
});
module.exports = __toCommonJS(ui_exports);
var import_react = require("react");
var import_jsx_runtime = require("react/jsx-runtime");
var slot = "chat.drawer";
var viewId = "terminal-viewer";
function TerminalViewerDrawer({
  drawerData,
  executePluginCommand
}) {
  const [running, setRunning] = (0, import_react.useState)(false);
  const [copied, setCopied] = (0, import_react.useState)(false);
  if (!drawerData) return null;
  const handleRerun = async () => {
    if (!executePluginCommand || !drawerData.command) return;
    setRunning(true);
    try {
      await executePluginCommand("terminal-viewer.rerunCommand", {
        command: drawerData.command,
        workspacePath: drawerData.workspacePath
      });
    } finally {
      setRunning(false);
    }
  };
  const handleCopy = () => {
    if (drawerData.command && typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(drawerData.command);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    }
  };
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex h-full flex-col gap-3 text-xs text-slate-200", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "rounded-xl border border-[#2a2c36] bg-[#121318] p-3", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center justify-between gap-2", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "font-mono text-[11px] font-semibold text-sky-300", children: [
          "$ ",
          drawerData.command || "(command)"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "span",
          {
            className: `rounded px-2 py-0.5 text-[10px] font-semibold ${drawerData.status === "error" ? "bg-rose-500/20 text-rose-300" : "bg-emerald-500/20 text-emerald-300"}`,
            children: drawerData.status || "completed"
          }
        )
      ] }),
      drawerData.workspacePath && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "mt-1 truncate font-mono text-[10px] text-slate-500", children: [
        "cwd: ",
        drawerData.workspacePath
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-2", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "button",
        {
          type: "button",
          disabled: running || !executePluginCommand,
          onClick: () => void handleRerun(),
          className: "rounded-lg bg-sky-500/20 px-3 py-1.5 text-[11px] font-semibold text-sky-300 hover:bg-sky-500/30 disabled:opacity-40",
          children: running ? "Running..." : "Re-Run Command"
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "button",
        {
          type: "button",
          onClick: handleCopy,
          className: "rounded-lg border border-[#2f3240] bg-[#181920] px-3 py-1.5 text-[11px] text-slate-300 hover:text-white",
          children: copied ? "Copied" : "Copy Command"
        }
      )
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", { className: "flex-1 overflow-auto rounded-xl border border-[#2a2c36] bg-[#0e0f14] p-3 font-mono text-[11px] leading-relaxed text-slate-300 whitespace-pre-wrap", children: drawerData.output || "No captured stdout/stderr output." })
  ] });
}
