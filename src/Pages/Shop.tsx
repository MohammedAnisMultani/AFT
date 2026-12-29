import BestSellers from "../Component/BestSellers/BestSellers";
import type { NewItem } from "../Component/CartDrawer/useCart";

export default function Shop({ onAdd }: { onAdd: (item: NewItem) => void }) {
  return <BestSellers onAdd={onAdd} />;
}