import React from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  selectorDataCards,
  selectorIsModalOpen,
  selectorSelectedCard,
  selectorDesiredIds,
} from "../../store/selectors";

import Card from "../Card/Card";
import ModalCard from "../Card/ModalCard/ModalCard";

import {
  toggleDesiredCards,
  addToBasketCard,
} from "../../store/slices/dataProducts.slice";

import {
  closeCardModal,
  handleCardModal,
} from "../../store/slices/uiSlice.slice";

function ListCards() {
  const dispatch = useDispatch();

  const dataCards = useSelector(selectorDataCards);
  const desiredCardsIds = useSelector(selectorDesiredIds);

  const isModalOpen = useSelector(selectorIsModalOpen);
  const selectedCard = useSelector(selectorSelectedCard);

  function addToBasket(card) {
    dispatch(addToBasketCard(card));
    dispatch(closeCardModal());
  }

  return (
    <>
      <div className="wrapper-cards">
        {dataCards &&
          dataCards.map((product) => {
            return (
              <Card
                isDesired={desiredCardsIds.includes(product.id)}
                addDesiredCard={() => dispatch(toggleDesiredCards(product.id))}
                handleModal={() => dispatch(handleCardModal(product))}
                key={product.id}
                id={product.id}
                name={product.name}
                price={product.price}
                image={product.image}
                article={product.article}
                color={product.color}
              />
            );
          })}

        {isModalOpen && (
          <ModalCard
            productName={selectedCard.name}
            productAction="add"
            onClose={() => dispatch(closeCardModal())}
            handleFirstClick={() => addToBasket(selectedCard.id)}
            handleSecondClick={() => dispatch(closeCardModal())}
          />
        )}
      </div>
    </>
  );
}

export default ListCards;
