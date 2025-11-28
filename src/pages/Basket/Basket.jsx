import React, { useState, useEffect, useRef } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  selectorBasketCards,
  selectorIsModalBasketOpen,
  selectorSelectedCard,
  selectorIsUserComplete,
  selectorUser,
} from "../../store/selectors";

import {
  handleBasketModal,
  closeBasketModal,
} from "../../store/slices/uiSlice.slice";
import {
  removeFromBasketCards,
  cleanBasket,
} from "../../store/slices/dataProducts.slice";

import UserCheckoutForm from "../../components/UserCheckoutForm/UserCheckoutForm";
import Card from "../../components/Card/Card";
import ModalCard from "../../components/Card/ModalCard/ModalCard";
import ModalSuccessPurchase from "../../components/ModalSuccessPurchase/ModalSuccessPurchase";
import Button from "../../components/Button/Button";

import "./Basket.scss";

function Basket() {
  const dispatch = useDispatch();

  const basketCards = useSelector(selectorBasketCards);
  const isModalBasketOpen = useSelector(selectorIsModalBasketOpen);
  const selectedBasketCard = useSelector(selectorSelectedCard);
  const isUserComplete = useSelector(selectorIsUserComplete);
  const user = useSelector(selectorUser);

  const [isBasketEmpty, setIsBasketEmpty] = useState(true);
  const [isWarningBasketEmpty, setIsWarningBasketEmpty] = useState(false);
  const [isPurchaseDone, setIsPurchaseDone] = useState(false);

  const buttonBuy = useRef(null);
  const basketEmptyWarning = useRef(null);

  const totalSumBasket = basketCards.reduce((acc, card) => acc + card.price, 0);

  function handleDeletecCard(cardId) {
    dispatch(removeFromBasketCards(cardId));
    dispatch(closeBasketModal());
  }

  function handleBuyProducts() {
    if (totalSumBasket === 0) {
      setIsWarningBasketEmpty(true);
      setTimeout(() => {
        setIsWarningBasketEmpty(false);
      }, 400);
    } else {
      setIsPurchaseDone(true);
      dispatch(cleanBasket());
      localStorage.removeItem("basketList");
      console.log("Basket cleared");
      console.log("User info:", user);
    }
  }

  function handleModalPurchase() {
    setIsPurchaseDone(false);
  }

  function scrollToButton() {
    if (buttonBuy.current) {
      buttonBuy.current.scrollIntoView({ behavior: "smooth" });
    }
  }

  useEffect(() => {
    setIsBasketEmpty(basketCards.length === 0);
  }, [basketCards]);

  return (
    <div className="wrapper-basket">
      <main className="main-basket">
        <div className="wrapper-basket-cards">
          {basketCards &&
            basketCards.map((product, index) => {
              return (
                <Card
                  onHandleBasketModal={() =>
                    dispatch(handleBasketModal(product))
                  }
                  on
                  key={index}
                  id={product.id}
                  name={product.name}
                  price={product.price}
                  image={product.image}
                  article={product.article}
                  color={product.color}
                />
              );
            })}
        </div>

        {isBasketEmpty && (
          <div
            className={
              isWarningBasketEmpty
                ? "empty-basket-warning empty-basket-wrapper"
                : "empty-basket-wrapper"
            }
            ref={basketEmptyWarning}
          >
            <h4 className="empty-basket-title">Basket is empty</h4>
            <img
              src="./icons/empty-basket.png"
              alt="Empty Basket Icon"
              width="150px"
              height="150px"
            />
          </div>
        )}

        {isModalBasketOpen && (
          <ModalCard
            productName={selectedBasketCard.name}
            productAction="delete"
            onClose={() => dispatch(closeBasketModal())}
            handleFirstClick={() => handleDeletecCard(selectedBasketCard.id)}
            handleSecondClick={() => dispatch(closeBasketModal())}
          />
        )}

        {isPurchaseDone && (
          <ModalSuccessPurchase onClose={handleModalPurchase} />
        )}
      </main>

      <aside className="aside-basket">
        <UserCheckoutForm scrollToBuy={scrollToButton} />
        <div className="purchase-basket">
          <p className="purchase-total-basket">Total sum: {totalSumBasket}$</p>
          {!isUserComplete && (
            <span className="warning-basket">Fill out the form to buy:</span>
          )}
          <Button
            className="purchase-button-basket"
            type="button"
            disabled={isUserComplete ? false : true}
            onClick={() => handleBuyProducts()}
            ref={buttonBuy}
          >
            Buy
          </Button>
        </div>
      </aside>
    </div>
  );
}

export default Basket;
