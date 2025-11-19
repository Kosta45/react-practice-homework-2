import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { selectorBasketCards } from "../../store/selectors";
import {
  selectorIsModalBasketOpen,
  selectorSelectedCard,
} from "../../store/selectors";

import {
  handleBasketModal,
  closeBasketModal,
} from "../../store/slices/uiSlice.slice";
import { removeFromBasketCards } from "../../store/slices/dataProducts.slice";

import Card from "../../components/Card/Card";
import ModalCard from "../../components/Card/ModalCard/ModalCard";

function Basket() {
  const dispatch = useDispatch();

  const basketCards = useSelector(selectorBasketCards);
  const isModalBasketOpen = useSelector(selectorIsModalBasketOpen);
  const selectedBasketCard = useSelector(selectorSelectedCard);

  function deletecCard(cardId) {
    dispatch(removeFromBasketCards(cardId));
    dispatch(closeBasketModal());
  }

  return (
    <div className="wrapper-basket">
      <main className="main-basket">
        {basketCards &&
          basketCards.map((product, index) => {
            return (
              <Card
                // isDesired={product.isDesired}
                // onDeleteBasketCard={() => onDeleteCard(product)}
                onHandleBasketModal={() => dispatch(handleBasketModal(product))}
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

        {isModalBasketOpen && (
          <ModalCard
            productName={selectedBasketCard.name}
            productAction="delete"
            onClose={() => dispatch(closeBasketModal())}
            handleFirstClick={() => deletecCard(selectedBasketCard.id)}
            handleSecondClick={() => dispatch(closeBasketModal())}
          />
        )}
      </main>
    </div>
  );
}

export default Basket;
