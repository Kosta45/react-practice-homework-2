import React, { useContext } from "react";
import { ViewContext } from "../../contexts/ViewContext";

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

  const { viewType, toggleView } = useContext(ViewContext);

  function addToBasket(card) {
    dispatch(addToBasketCard(card));
    dispatch(closeCardModal());
  }

  return (
    <>
      <button onClick={toggleView} style={{ marginBottom: "1rem" }}>
        {viewType === "cards" ? "Show table" : "Show cards"}
      </button>

      <div className="wrapper-cards">
        {viewType === "cards" ? (
          dataCards.map((product) => (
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
          ))
        ) : (
          <table>
            <thead>
              <tr>
                <th>Image</th>
                <th>Name</th>
                <th>Price</th>
                <th>Article</th>
                <th>Color</th>
              </tr>
            </thead>
            <tbody>
              {dataCards.map((product) => (
                <tr key={product.id}>
                  <td>
                    <img src={product.image} alt={product.name} width={50} />
                  </td>
                  <td>{product.name}</td>
                  <td>{product.price}</td>
                  <td>{product.article}</td>
                  <td>{product.color}</td>
                  <td>
                    <button
                      onClick={() => dispatch(toggleDesiredCards(product.id))}
                    >
                      {desiredCardsIds.includes(product.id)
                        ? "Delete from desired"
                        : "Add to desired"}
                    </button>
                  </td>
                  <td>
                    <button onClick={() => dispatch(handleCardModal(product))}>
                      Add to the basket
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {isModalOpen && selectedCard && (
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
