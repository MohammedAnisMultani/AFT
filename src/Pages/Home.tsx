import BestSellers from "../Component/BestSellers/BestSellers";
import type { NewItem } from "../Component/CartDrawer/useCart";
import Categories from "../Component/Categories/Categories";
import DealOfWeek from "../Component/DealOfWeek/DealofWeek";
import Hero from "../Component/Hero/Hero";

const deal: NewItem = { id: 100, name: 'Circular Saw 1400W (Deal)', price: 4999, art: 'saw' };

export default function Home({ onAdd }: { onAdd: (item: NewItem) => void }) {
  return (
    <>
      <Hero />
      <Categories />
      <BestSellers onAdd={onAdd} />
      <DealOfWeek onAdd={() => onAdd(deal)} />
    </>
  );
}