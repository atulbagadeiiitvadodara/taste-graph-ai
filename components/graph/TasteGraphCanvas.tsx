"use client";

import { useMemo } from "react";
import ReactFlow, {
  Background,
  Controls,
  Handle,
  Position,
  type NodeProps,
} from "reactflow";
import "reactflow/dist/style.css";
import { buildTasteGraph, type GraphNodeData } from "@/lib/graph-builder";
import type { TasteProfile } from "@/lib/types";
import { cn } from "@/lib/utils";

const KIND_STYLES: Record<GraphNodeData["kind"], string> = {
  user: "bg-[var(--color-brand)]/15 text-[var(--color-brand)] border-[var(--color-brand)]/30 font-medium",
  category: "bg-[var(--color-accent-bg)] text-[var(--color-accent-text)] border-transparent",
  item: "bg-[var(--color-surface-2)] text-[var(--color-text-secondary)] border-transparent text-xs",
  trait: "bg-[var(--color-purple-bg)] text-[var(--color-purple-text)] border-transparent",
  recommendation: "bg-[var(--color-teal-bg)] text-[var(--color-teal-text)] border-transparent",
};

function TasteNode({ data }: NodeProps<GraphNodeData>) {
  return (
    <div
      className={cn(
        "rounded-full border px-3 py-1.5 text-[13px] shadow-none",
        KIND_STYLES[data.kind],
      )}
    >
      <Handle
        type="target"
        position={Position.Top}
        style={{ visibility: "hidden", pointerEvents: "none" }}
      />
      {data.label}
      <Handle
        type="source"
        position={Position.Bottom}
        style={{ visibility: "hidden", pointerEvents: "none" }}
      />
    </div>
  );
}

const nodeTypes = { tasteNode: TasteNode };

export function TasteGraphCanvas({ profile }: { profile: TasteProfile }) {
  const { nodes, edges } = useMemo(() => buildTasteGraph(profile), [profile]);

  return (
    <div className="h-[420px] w-full overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface-1)]">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        fitView
        proOptions={{ hideAttribution: true }}
        edgesFocusable={false}
        nodesConnectable={false}
        elementsSelectable={false}
      >
        <Background gap={24} color="var(--color-border)" />
        <Controls showInteractive={false} />
      </ReactFlow>
    </div>
  );
}