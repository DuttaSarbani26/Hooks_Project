import React, { useState } from "react";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useForm } from "react-hook-form";
import { endPoints } from "../../../../api/endPoints/endPoints";
import axios from "axios";
import { AxiosInstance } from "../../../../api/axios/axios";
import { useNavigate } from "react-router-dom";
import "./createProduct.css";

const schema = yup.object().shape({
  title: yup.string().required("Title is required"),
  subtitle: yup.string().required("Subtitle is required"),
  content: yup.string().required("Content is required"),
});

export default function CreateProduct() {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    setValue,
    clearErrors,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = async (data) => {
    const createProducts = {
      title: data.title,
      subtitle: data.subtitle,
      content: data.content,
    };
    try {
      const response = await AxiosInstance.post(
        endPoints.product.create,
        createProducts
      );

      console.log(response);

      if (response.data.status === true) {
        alert(response.data.message);
      } else {
        alert(response.data.message);
      }
    } catch {
      console.log("error");
    }
  };

  return (

      <form onSubmit={handleSubmit(onSubmit)} className="product-form">
        <h2 className="card-title">Create Product</h2>
        <input
          type="text"
          placeholder="Enter your title"
          {...register("title")}
        />
        {errors.title && <span className="error">{errors.title.message}</span>}

        <input
          type="text"
          placeholder="Enter your subtitle"
          {...register("subtitle")}
        />
        {errors.subtitle && (
          <span className="error">{errors.subtitle.message}</span>
        )}

        <input
          type="text"
          placeholder="Enter your content"
          {...register("content")}
        />
        {errors.content && (
          <span className="error">{errors.content.message}</span>
        )}

        <button type="submit" className="submit-btn">
          Submit
        </button>

        <button
          type="button"
          className="view-btn"
          onClick={() => navigate("/product/productList")}
        >
          View Products
        </button>
      </form>
    
  );
}
