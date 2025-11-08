import React, { useState, useEffect } from "react";
import { Routes, Route, Link, useNavigate } from "react-router";

// pages
import Home from "./pages/Home/Home";
import Desired from "./pages/Desired/Desired";
import Basket from "./pages/Basket/Basket";

// layouts
import Header from "./layout/Header/Header";

//components
import BasketCount from "./components/BasketCount/BasketCount";
import DesiredCount from "./components/DesiredCount/DesiredCount";
import GoBackNaviagte from "./components/GoBackNavigate/GoBackNavigate";
import GoHomeNaviagte from "./components/GoHomeNavigate/GoHomeNavigate";

//styles
import "./App.css";
import Button from "./components/Button/Button";

function App() {
  const [productsData, setProductsData] = useState([]);
  const [desiredCards, setDesiredCards] = useState([]);
  const [addedCards, setAddedCards] = useState([]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isModalBasketOpen, setIsModalBasketOpen] = useState(false);

  const [selectedCard, setSelectedCard] = useState(null);
  const [selectedBasketCard, setSelectedBasketCard] = useState(null);
  const [selectedCardIndex, setSelectedCardIndex] = useState(null);

  const navigate = useNavigate();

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

  function deleteDesiredCard(card) {
    setDesiredCards(desiredCards.filter((item) => item.id !== card.id));

    setProductsData(
      productsData.map((item) =>
        item.id === card.id ? { ...item, isDesired: false } : item
      )
    );
  }

  // function deleteBasketCard(card) {
  //   setAddedCards(addedCards.filter((item) => item.id !== card.id));
  //   setIsModalBasketOpen(false);
  // }

  function deleteBasketCard(indexCard) {
    setAddedCards((prev) => prev.filter((_, index) => index !== indexCard));
    setIsModalBasketOpen(false);
  }

  // Modal's functions ------------------------------------
  function handleModal(item) {
    setIsModalOpen(!isModalOpen);
    setSelectedCard(item);
  }

  function handleBasketModal(product, index) {
    setIsModalBasketOpen(!isModalBasketOpen);
    setSelectedBasketCard(product);
    setSelectedCardIndex(index);
  }

  function closeBasketModal() {
    setIsModalBasketOpen(false);
  }

  function closeModal() {
    setIsModalOpen(false);
  }

  // navigation -------
  function goBackNavigate() {
    navigate(-1);
  }

  function goHomeNavigate() {
    navigate("/");
  }

  return (
    <div className="wrapper">
      <Header>
        <nav className="navigation">
          <GoBackNaviagte onClick={goBackNavigate} />
          <GoHomeNaviagte onClick={goHomeNavigate} />
        </nav>
        <div className="header-added-cards">
          <Link to="desired">
            <DesiredCount count={desiredCards.length} />
          </Link>
          <Link to="basket">
            <BasketCount count={addedCards.length} />
          </Link>
        </div>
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
        <Route
          path="desired"
          element={
            <Desired
              desiredCards={desiredCards}
              onDeleteCard={deleteDesiredCard}
            />
          }
        />
        <Route
          path="basket"
          element={
            <Basket
              addedCards={addedCards}
              onDeleteCard={deleteBasketCard}
              selectedBasketCard={selectedBasketCard}
              selectedCardIndex={selectedCardIndex}
              isModalBasketOpen={isModalBasketOpen}
              onCloseModal={closeBasketModal}
              onHandleBasketModal={handleBasketModal}
            />
          }
        />
      </Routes>
    </div>
  );
}

export default App;
