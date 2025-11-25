import { useState } from "react";
import "./App.css";
import GroceryList from "./components/GroceryList";
import "bootstrap/dist/css/bootstrap.min.css";
import GroceryNav from "./components/GroceryNav";
import GroceryFooter from "./components/GroceryFooter";
import GroceryForm from "./components/GroceryForm";

function App() {
  const [groceriesItems, setGroceriesItems] = useState([]);
  const [groceryInput, setGroceryInput] = useState("");

  function handleOnChange(e) {
    setGroceryInput(e.target.value);
  }

  function handleOnSubmit(e) {
    e.preventDefault();
    if (!groceryInput.trim()) return;

    const newGrocery = {
      id: Date.now(),
      text: groceryInput,
      bought: false,
    };

    setGroceriesItems([newGrocery, ...groceriesItems]);
    setGroceryInput("");
  }

  function toggleBought(id) {
    const updatedItems = groceriesItems.map((item) => {
      if (item.id === id) {
        return { ...item, bought: !item.bought };
      } else {
        return item;
      }
    });
    setGroceriesItems(updatedItems);
  }

  function handleRemoveItem(id) {
    const updatedItems = groceriesItems.filter((item) => item.id !== id);
    setGroceriesItems(updatedItems);
  }

  const totalItems = groceriesItems.length;
  const totalBought = groceriesItems.filter(item => item.bought).length

  return (
    <div className="containter pt-2">
      <GroceryNav />
      <GroceryForm
        handleOnChange={handleOnChange}
        handleOnSubmit={handleOnSubmit}
        item={groceryInput}
      />
      <GroceryList
        items={groceriesItems}
        handleOnToggle={toggleBought}
        handleRemoveItem={handleRemoveItem}
      />
      <GroceryFooter totalBought={totalBought} totalItems={totalItems}/>
    </div>
  );
}

export default App;
