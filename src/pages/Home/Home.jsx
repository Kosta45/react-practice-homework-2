import React from "react";

import ListCards from "../../components/ListCards/ListCards";

function Home(props) {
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
    <div className="wrapper-home">
      <main className="main-home">
        <ListCards
          dataCards={dataCards}
          onAddBasket={onAddBasket}
          onAddDesired={onAddDesired}
          onHandleModal={onHandleModal}
          onCloseModal={onCloseModal}
          isModalOpen={isModalOpen}
          selectedCard={selectedCard}
        />
      </main>
    </div>
  );
}

export default Home;
