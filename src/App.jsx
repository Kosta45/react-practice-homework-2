import React, { useState, useEffect } from "react";
import { Routes, Route } from "react-router";

// pages
import Home from "./pages/Home/Home";
import Desired from "./pages/Desired/Desired";
import Basket from "./pages/Basket/Basket";

// layouts
import Header from "./layout/Header/Header";

//components
import BasketCount from "./components/BasketCount/BasketCount";
import DesiredCount from "./components/DesiredCount/DesiredCount";

import "./App.css";

function App() {
  const [productsData, setProductsData] = useState([]);
  const [desiredCards, setDesiredCards] = useState([]);
  const [addedCards, setAddedCards] = useState([]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCard, setSelectedCard] = useState(null);

  // Лог для понимания
  useEffect(() => {
    console.log("Basket", addedCards);
    localStorage.setItem("basket", JSON.stringify(addedCards));
  }, [addedCards]);

  // Лог для понимания что я добавил в желаемое
  useEffect(() => {
    console.log("Desired", desiredCards);
    localStorage.setItem("desiredList", JSON.stringify(desiredCards));
  }, [desiredCards]);

  useEffect(() => {
    fetch("/products/product.json")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch data");
        }

        return response.json();
      })
      .then((data) => {
        console.log(data);
        setProductsData(data);
      });
  }, []);

  // functions------------------------------------------------------------------------

  function addInBasket(card) {
    setAddedCards((prev) => [...prev, card]);
    setIsModalOpen(false);
  }

  function addDesiredCard(card) {
    const desiredCardExist = desiredCards.some((item) => card.id === item.id);

    setProductsData(
      productsData.map((item) =>
        item.id === card.id ? { ...item, isDesired: !item.isDesired } : item
      )
    );

    if (desiredCardExist) {
      setDesiredCards(desiredCards.filter((item) => item.id !== card.id));
    } else {
      setDesiredCards((prev) => [...prev, card]);
    }
  }

  function handleModal(item) {
    setIsModalOpen(!isModalOpen);
    setSelectedCard(item);
  }

  function closeModal() {
    setIsModalOpen(false);
  }

  return (
    <div className="wrapper">
      <Header>
        <DesiredCount count={desiredCards.length} />
        <BasketCount count={addedCards.length} />
      </Header>
      <Routes>
        <Route
          index
          element={
            <Home
              dataCards={productsData}
              onAddBasket={addInBasket}
              onAddDesired={addDesiredCard}
              onHandleModal={handleModal}
              onCloseModal={closeModal}
              isModalOpen={isModalOpen}
              selectedCard={selectedCard}
            />
          }
        />
        <Route path="desired" element={<Desired />} />
        <Route path="basket" element={<Basket />} />
      </Routes>
    </div>
  );
}

export default App;
