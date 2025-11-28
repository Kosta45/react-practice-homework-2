import React from "react";
import PropTypes from "prop-types";

import Modal from "../Modal/Modal";
import ModalClose from "../Modal/ModalClose/ModalClose";
import ModalHeader from "../Modal/ModalHeader/ModalHeader";
import ModalBody from "../Modal/ModalBody/ModalBody";
import ModalWrapper from "../Modal/ModalWrapper/ModalWrapper";

function ModalSuccessPurchase(props) {
  const { onClose } = props;

  return (
    <ModalWrapper onClose={onClose}>
      <Modal>
        <ModalHeader>
          <ModalClose onClick={onClose} />
        </ModalHeader>

        <ModalBody>
          <h2>Thank you for the purchase!</h2>
        </ModalBody>
      </Modal>
    </ModalWrapper>
  );
}

ModalSuccessPurchase.propTypes = {
  onClose: PropTypes.func,
};

export default ModalSuccessPurchase;
