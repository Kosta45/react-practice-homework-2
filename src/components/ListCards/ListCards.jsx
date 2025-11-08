import React from "react";

import Card from "../Card/Card";
import ModalCard from "../Card/ModalCard/ModalCard";

function ListCards(props) {
  const {
    dataCards,
    onAddBasket,
    onAddDesired,
    onHandleModal,
    onCloseModal,
    isModalOpen,
    selectedCard,
  } = props;

  return (
    <>
      <div className="wrapper-cards">
        {dataCards &&
          dataCards.map((product) => {
            return (
              <Card
                isDesired={product.isDesired}
                addDesiredCard={() => onAddDesired(product)}
                handleModal={() => onHandleModal(product)}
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
            onClose={onHandleModal}
            handleFirstClick={() => onAddBasket(selectedCard)}
            handleSecondClick={onCloseModal}
          />
        )}
      </div>
    </>
  );
}

export default ListCards;
