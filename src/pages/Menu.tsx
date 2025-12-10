import MenuItem from "../components/MenuItem";
import withQuantity from "../components/withQuantity";
import { MENU_ITEMS } from "../data/menu-items";

const QuantifiedMenuItem = withQuantity(MenuItem);

const Menu = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 pb-12">
      <h2 className="pageTitle">
        Pick what you crave
      </h2>
      <ul className="grid grid-cols-1 gap-6">
        {MENU_ITEMS.map((item) => {
          return <QuantifiedMenuItem key={item.id} item={item} />;
        })}
      </ul>
    </div>
  );
};

export default Menu;