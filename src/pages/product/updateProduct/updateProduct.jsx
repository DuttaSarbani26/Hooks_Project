import React, { useEffect, useState } from "react";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import AxiosInstance from "../../../../api/axios/axios";
import { endPoints } from "../../../../api/endPoints/endPoints";
import { useParams, useNavigate } from "react-router-dom";

const schema = yup.object().shape({
  title: yup.string().required("Title is required"),
  subtitle: yup.string().required("subtitle is required"),

  content: yup.string().required("content is required"),
});
export default function UpdateProduct() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [productValue, setProductsValue] = useState({});

  const [finish, setFinish] = useState(false);
  const {
    register,
    handleSubmit,
    setValue,
    clearErrors,
    watch,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });
  useEffect(() => {
    const fetchProductDetails = async () => {
      try {
        const response = await AxiosInstance.get(
          `${endPoints.product.details}/${id}`
        );
        setProductsValue(response.data.data);
        setValue("title", response.data.data.title);
        setValue("subtitle", response.data.data.subtitle);
        setValue("content", response.data.data.content);
      } catch (error) {}
    };

    fetchProductDetails();
    return () => {
      clearInterval(id); //unmounting
    };
  }, []);
  console.log("productValue", productValue);

  const handleClick = async (data) => {
    let updateData = {
      title: data.title,
      subtitle: data.subtitle,
      content: data.content,
    };

    try {
      const response = await AxiosInstance.put(
        `${endPoints.product.update}/${id}`,
        updateData
      );
      if (response.data.status === true) {
        alert(response.data.message);
        if (finish) {
          navigate("/product/list");
        } else {
          setValue("title", "");
          setValue("subtitle", "");
          setValue("content", "");
        }
      } else {
        alert(response.data.message);
      }
    } catch (error) {
      console.log("error");
    }
  };

  return (
  <div className="update-product-container">
  <form onSubmit={handleSubmit(handleClick)} className="product-form">
    

        <h2 className="card-title">Update Product</h2>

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

        <textarea placeholder="Enter your content" {...register("content")} />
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
   </div>
  );
}

