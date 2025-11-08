import React from "react";
import Card from "../../components/Card/Card";

function Desired(props) {
  const { desiredCards, onDeleteCard } = props;

  return (
    <div className="wrapper-desired">
      <main className="main-desired">
        {desiredCards &&
          desiredCards.map((product) => {
            return (
              <Card
                isDesired={product.isDesired}
                onDeleteDesiredCard={() => onDeleteCard(product)}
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
      </main>
    </div>
  );
}

export default Desired;
