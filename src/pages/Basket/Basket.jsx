import React from "react";
import Card from "../../components/Card/Card";
import ModalCard from "../../components/Card/ModalCard/ModalCard";

function Basket(props) {
  const {
    addedCards,
    onDeleteCard,
    selectedBasketCard,
    selectedCardIndex,
    isModalBasketOpen,
    onCloseModal,
    onHandleBasketModal,
  } = props;
  return (
    <div className="wrapper-basket">
      <main className="main-basket">
        {addedCards &&
          addedCards.map((product, index) => {
            return (
              <Card
                isDesired={product.isDesired}
                // onDeleteBasketCard={() => onDeleteCard(product)}
                onHandleBasketModal={() => onHandleBasketModal(product, index)}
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
            onClose={onCloseModal}
            handleFirstClick={() => onDeleteCard(selectedCardIndex)}
            handleSecondClick={onCloseModal}
          />
        )}
      </main>
    </div>
  );
}

export default Basket;
