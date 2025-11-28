import React from "react";
import PropTypes from "prop-types";
import { useDispatch, useSelector } from "react-redux";

import { useFormik } from "formik";
import * as Yup from "yup";

import { setUserInfo } from "../../store/slices/userData.slice.js";
import { selectorUser } from "../../store/selectors.js";

import Button from "../Button/Button";
import "./UserCheckoutForm.scss";

function UserCheckoutForm(props) {
  const { scrollToBuy } = props;

  const dispatch = useDispatch();
  const user = useSelector(selectorUser);

  const formik = useFormik({
    initialValues: {
      firstName: user.firstName || "",
      lastName: user.lastName || "",
      age: user.age || "",
      address: user.address || "",
      phoneNumber: user.phoneNumber || "",
    },
    enableReinitialize: true,
    validationSchema: Yup.object({
      firstName: Yup.string()
        .required("Enter your name")
        .min(2, "Too short")
        .max(30, "Too long")
        .matches(/^[A-Za-zА-Яа-яЁёІіЇїЄє'-]+$/, "Only letters allowed"),
      lastName: Yup.string()
        .required("Enter your lastname")
        .min(2, "Too short")
        .max(30, "Too long")
        .matches(/^[A-Za-zА-Яа-яЁёІіЇїЄє'-]+$/, "Only letters allowed"),
      age: Yup.number()
        .required("Enter your age")
        .min(1, "Too young")
        .max(120, "Too old"),
      address: Yup.string().required("Enter your address"),
      phoneNumber: Yup.string()
        .required("Enter your phone number")
        .matches(/^\+?[0-9]{7,15}$/, "Invalid phone number"),
    }),

    onSubmit: (values) => {
      dispatch(setUserInfo(values));
      scrollToBuy();
    },
  });

  return (
    <div className="checkout-form-wrapper">
      <h4 className="checkout-form-title">Add personal information:</h4>
      <form onSubmit={formik.handleSubmit} className="checkout-form-basket">
        <div className="form-input-wrapper">
          <label>Name</label>
          <input
            name="firstName"
            type="text"
            value={formik.values.firstName}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
          />
          {formik.touched.firstName && formik.errors.firstName && (
            <p className="error-formik-message">{formik.errors.firstName}</p>
          )}
        </div>

        <div className="form-input-wrapper">
          <label>Last name</label>
          <input
            name="lastName"
            type="text"
            value={formik.values.lastName}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
          />
          {formik.touched.lastName && formik.errors.lastName && (
            <p className="error-formik-message">{formik.errors.lastName}</p>
          )}
        </div>

        <div className="form-input-wrapper">
          <label>Age</label>
          <input
            name="age"
            type="number"
            value={formik.values.age}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
          />
          {formik.touched.age && formik.errors.age && (
            <p className="error-formik-message">{formik.errors.age}</p>
          )}
        </div>

        <div className="form-input-wrapper">
          <label>Address</label>
          <input
            name="address"
            type="text"
            value={formik.values.address}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
          />
          {formik.touched.address && formik.errors.address && (
            <p className="error-formik-message">{formik.errors.address}</p>
          )}
        </div>

        <div className="form-input-wrapper">
          <label>Phone number</label>
          <input
            name="phoneNumber"
            type="number"
            value={formik.values.phoneNumber}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
          />
          {formik.touched.phoneNumber && formik.errors.phoneNumber && (
            <p className="error-formik-message">{formik.errors.phoneNumber}</p>
          )}
        </div>

        <Button type="submit" className="checkout-form-button">
          Add info
        </Button>
      </form>
    </div>
  );
}

UserCheckoutForm.propTypes = {
  scrollToBuy: PropTypes.func,
};

export default UserCheckoutForm;
