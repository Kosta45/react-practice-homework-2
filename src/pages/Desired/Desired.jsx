import React from "react";
import Card from "../../components/Card/Card";

import { useSelector, useDispatch } from "react-redux";
import { selectorDesiredCards } from "../../store/selectors";
import { toggleDesiredCards } from "../../store/slices/dataProducts.slice";

function Desired() {
  const dispatch = useDispatch();

  const desiredCards = useSelector(selectorDesiredCards);

  return (
    <div className="wrapper-desired">
      <main className="main-desired">
        {desiredCards &&
          desiredCards.map((product) => {
            return (
              <Card
                isDesired={product.isDesired}
                onDeleteDesiredCard={() =>
                  dispatch(toggleDesiredCards(product.id))
                }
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
