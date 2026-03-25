import React from "react";
import "react-responsive-modal/styles.css";
import { Modal } from "react-responsive-modal";
import "./Modal.css";

export default function ModalComponent({ open, onClose, children }) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      center
      classNames={{
        overlay: "modal-overlay",
        modal: "modal-card",
        closeButton: "modal-close-btn",
        closeIcon: "modal-close-icon",
      }}
    >
      <div>{children}</div>
    </Modal>
  );
}
