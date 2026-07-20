import type { Edge, Node } from "reactflow";
import { CATEGORY_CONFIG, CATEGORY_ORDER } from "./categories";
import type { TasteProfile } from "./types";

export type GraphNodeKind = "user" | "category" | "item" | "trait" | "recommendation";

export interface GraphNodeData {
  label: string;
  kind: GraphNodeKind;
}

const RADIUS_CATEGORY = 260;
const RADIUS_ITEM = 440;
const RADIUS_TRAIT = 150;
const MIN_NODE_DISTANCE = 110;
const COLLISION_ITERATIONS = 10;
const MIN_NODE_RADIUS = 36;
const NODE_RADIUS_PER_CHAR = 4;
const MAX_NODE_RADIUS = 90;

export function buildTasteGraph(profile: TasteProfile): {
  nodes: Node<GraphNodeData>[];
  edges: Edge[];
} {
  const nodes: Node<GraphNodeData>[] = [];
  const edges: Edge[] = [];

  nodes.push({
    id: "user",
    position: { x: 0, y: 0 },
    data: { label: "You", kind: "user" },
    type: "tasteNode",
  });

  const activeCategories = CATEGORY_ORDER.filter(
    (category) => profile.items[category].length > 0,
  );
  const categoryCount = Math.max(activeCategories.length, 1);

  activeCategories.forEach((category, categoryIndex) => {
    const angle = (2 * Math.PI * categoryIndex) / categoryCount;
    const categoryId = `category:${category}`;
    const cx = Math.cos(angle) * RADIUS_CATEGORY;
    const cy = Math.sin(angle) * RADIUS_CATEGORY;

    nodes.push({
      id: categoryId,
      position: { x: cx, y: cy },
      data: { label: CATEGORY_CONFIG[category].title, kind: "category" },
      type: "tasteNode",
    });
    edges.push({ id: `user-${categoryId}`, source: "user", target: categoryId });

    const items = profile.items[category];
    items.forEach((item, itemIndex) => {
      const spread = Math.PI / 4;
      const itemAngle = angle - spread / 2 + (spread * itemIndex) / Math.max(items.length - 1, 1);
      const itemId = `item:${category}:${item}`;
      nodes.push({
        id: itemId,
        position: {
          x: Math.cos(itemAngle) * RADIUS_ITEM,
          y: Math.sin(itemAngle) * RADIUS_ITEM,
        },
        data: { label: item, kind: "item" },
        type: "tasteNode",
      });
      edges.push({ id: `${categoryId}-${itemId}`, source: categoryId, target: itemId });
    });
  });

  if (profile.insights) {
    const traits = profile.insights.personality;
    traits.forEach((trait, traitIndex) => {
      const angle =
        Math.PI + (2 * Math.PI * traitIndex) / Math.max(traits.length, 1) / 2;
      const traitId = `trait:${trait}`;
      nodes.push({
        id: traitId,
        position: {
          x: Math.cos(angle) * RADIUS_TRAIT,
          y: Math.sin(angle) * RADIUS_TRAIT,
        },
        data: { label: trait, kind: "trait" },
        type: "tasteNode",
      });
      edges.push({ id: `user-${traitId}`, source: "user", target: traitId });
    });
  }

  resolveNodeCollisions(nodes, MIN_NODE_DISTANCE, COLLISION_ITERATIONS);

  return { nodes, edges };
}

function resolveNodeCollisions(
  nodes: Node<GraphNodeData>[],
  minDistance: number,
  iterations = 4,
) {
  const getNodeRadius = (node: Node<GraphNodeData>) => {
    const labelLength = node.data?.label?.length ?? 0;
    return Math.min(
      MAX_NODE_RADIUS,
      MIN_NODE_RADIUS + labelLength * NODE_RADIUS_PER_CHAR,
    );
  };

  const getTargetDistance = (nodeA: Node<GraphNodeData>, nodeB: Node<GraphNodeData>) => {
    const radiusA = getNodeRadius(nodeA);
    const radiusB = getNodeRadius(nodeB);
    return Math.max(minDistance, radiusA + radiusB + 12);
  };
  for (let i = 0; i < iterations; i += 1) {
    let moved = false;

    for (let a = 0; a < nodes.length; a += 1) {
      for (let b = a + 1; b < nodes.length; b += 1) {
        const nodeA = nodes[a];
        const nodeB = nodes[b];
        if (!nodeA || !nodeB || !nodeA.position || !nodeB.position) continue;

        const dx = nodeB.position.x - nodeA.position.x;
        const dy = nodeB.position.y - nodeA.position.y;
        let distance = Math.sqrt(dx * dx + dy * dy);

        if (distance === 0) {
          nodeB.position.x += 1;
          nodeB.position.y += 1;
          distance = Math.sqrt(2);
        }

        const requiredDistance = getTargetDistance(nodeA, nodeB);
        const overlap = requiredDistance - distance;
        if (overlap <= 0) continue;

        moved = true;
        const pushX = (dx / distance) * (overlap / 2);
        const pushY = (dy / distance) * (overlap / 2);

        if (nodeA.id === "user") {
          nodeB.position.x += pushX * 2;
          nodeB.position.y += pushY * 2;
        } else if (nodeB.id === "user") {
          nodeA.position.x -= pushX * 2;
          nodeA.position.y -= pushY * 2;
        } else {
          nodeA.position.x -= pushX;
          nodeA.position.y -= pushY;
          nodeB.position.x += pushX;
          nodeB.position.y += pushY;
        }
      }
    }

    if (!moved) break;
  }
}
