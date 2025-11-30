import React, { useEffect } from "react";
import { Routes, Route, Link, useNavigate } from "react-router";

import { useDispatch, useSelector } from "react-redux";
import { actionFetchDataCards } from "./store/slices/dataProducts.slice";
import {
  selectorDesiredIds,
  selectorBasketIds,
  selectorBasketCards,
  selectorDesiredCards,
} from "./store/selectors";

import { ViewProvider } from "./contexts/ViewContext";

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

function App() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const desiredCardsIds = useSelector(selectorDesiredIds);
  const basketCardsIds = useSelector(selectorBasketIds);
  const basketCards = useSelector(selectorBasketCards);
  const desiredCards = useSelector(selectorDesiredCards);

  useEffect(() => {
    dispatch(actionFetchDataCards());
  }, []);

  useEffect(() => {
    localStorage.setItem("basketList", JSON.stringify(basketCards));
    localStorage.setItem("desiredList", JSON.stringify(desiredCards));
  }, [basketCards, desiredCards]);

  // navigation -------
  function goBackNavigate() {
    navigate(-1);
  }

  function goHomeNavigate() {
    navigate("/");
  }

  return (
    <div className="wrapper-container">
      <div className="content-container">
        <Header>
          <nav className="navigation">
            <GoBackNaviagte onClick={goBackNavigate} />
            <GoHomeNaviagte onClick={goHomeNavigate} />
          </nav>
          <div className="header-added-cards">
            <Link to="desired">
              <DesiredCount count={desiredCardsIds.length} />
            </Link>
            <Link to="basket">
              <BasketCount count={basketCardsIds.length} />
            </Link>
          </div>
        </Header>

        <ViewProvider>
          <Routes>
            <Route index element={<Home />} />
            <Route path="desired" element={<Desired />} />
            <Route path="basket" element={<Basket />} />
          </Routes>
        </ViewProvider>
      </div>
    </div>
  );
}

export default App;
