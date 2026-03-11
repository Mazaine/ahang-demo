import Card from "./Card";
import "./ChainTree.css";

function renderNode(node) {
  return (
    <li key={node.id}>
      <div className="chain-tree__node">{node.label}</div>
      {node.children && node.children.length > 0 && (
        <ul>{node.children.map((child) => renderNode(child))}</ul>
      )}
    </li>
  );
}

export default function ChainTree({ tree }) {
  return (
    <Card title="Mozgósítási lánc">
      <div className="chain-tree">
        <ul>{tree.map((node) => renderNode(node))}</ul>
      </div>
    </Card>
  );
}
