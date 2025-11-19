import React, { useState } from "react";
import { useLocation } from "react-router";

import PropTypes from "prop-types";
import Button from "../Button/Button";

import "./Card.scss";

function Card(props) {
  const {
    id,
    name,
    price,
    image,
    article,
    color,
    handleModal,
    addDesiredCard,
    onDeleteDesiredCard,
    onHandleBasketModal,
    isDesired,
  } = props;

  const [isButtonHover, setIsButtonHover] = useState(false);

  const location = useLocation();

  const isHomePage = location.pathname === "/";
  const isDesiredPage = location.pathname === "/desired";
  const isBasketPage = location.pathname === "/basket";

  return (
    <article className="product-card" id={id}>
      <figure className="product-card-image">
        <img src={image} alt={name} width="282" height="370" />
        <figcaption>{name}</figcaption>
      </figure>

      <div className="product-card-info">
        <div className="product-card-desc">
          <h2 className="product-card-name">{name}</h2>
          <p className="product-card-color">Color: {color}</p>
          <p className="product-card-article">Article: {article}</p>
        </div>

        {isDesiredPage && (
          <div className="card-buttons-desired">
            <span className="product-card-buttons">Price: {price}$</span>
            <Button type="button" onClick={onDeleteDesiredCard}>
              <img width="18" height="18" src="../icons/delete.svg" alt="" />
            </Button>
          </div>
        )}

        {isBasketPage && (
          <div className="card-buttons-basket">
            <span className="product-card-buttons">Price: {price}$</span>
            <Button type="button" onClick={onHandleBasketModal}>
              <img width="18" height="18" src="../icons/delete.svg" alt="" />
            </Button>
          </div>
        )}

        {isHomePage && (
          <div className="product-card-buttons">
            <Button
              type="button"
              className="product-button-desired"
              onClick={addDesiredCard}
            >
              <img
                src={
                  isDesired
                    ? "/icons/desired-yellow.svg"
                    : "/icons/desired-star.svg"
                }
                alt=""
                width="40"
                height="25"
                className="product-card-disired "
              />
            </Button>
            <Button
              type="button"
              classNames="product-card-basket"
              onMouseEnter={() => setIsButtonHover(true)}
              onMouseLeave={() => setIsButtonHover(false)}
              onClick={handleModal}
            >
              <span
                className="product-card-price"
                style={{
                  opacity: isButtonHover ? 0 : 1,
                }}
              >
                {price}$
              </span>
              <img
                className="product-card-icon"
                src="/icons/basket-icon.svg"
                alt="Корзина"
                style={{
                  width: "30px",
                  height: "30px",
                  opacity: isButtonHover ? 1 : 0,
                }}
              />
            </Button>
          </div>
        )}
      </div>
    </article>
  );
}

Card.propTypes = {
  id: PropTypes.number,
  name: PropTypes.string,
  price: PropTypes.number,
  image: PropTypes.string,
  article: PropTypes.string,
  color: PropTypes.string,
  handleModal: PropTypes.func,
  addDesiredCard: PropTypes.func,
  isDesired: PropTypes.bool,
};

export default Card;
