import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./productList.css";
import HandleDelete from "../../../../component/sweetAlert/sweetAlert";
import AxiosInstance from "../../../../api/axios/axios";
import { endPoints } from "../../../../api/endPoints/endPoints";

export default function ProductList() {
  const [product, setProduct] = useState([]);
  const [deleteId, setDeletedId] = useState(null);
  const [toggle, setToggle] = useState(false);
  console.log("deleteId", deleteId);

  useEffect(() => {
    const handleProduct = async () => {
      try {
        const response = await AxiosInstance.get(endPoints.product.list);
        console.log("FULL API RESPONSE:", response.data.data);
        if (response.data.status === true) {
          setProduct(response.data.data);
        } else {
          alert(response.data.message);
        }
      } catch (error) {
        console.log("error", error);
      }
    };
    handleProduct();
  }, []);

  const handleDelete = async () => {
    try {
      const response = await AxiosInstance.delete(
        `${endPoints.product.delete}/${deleteId}`
      );
      console.log("Delete response", response);
      const dataList = await AxiosInstance.get(endPoints.product.list);
      setProduct(dataList.data.data);
      setToggle(false);
    } catch (error) {
      console.log("error deleting", error);
    }
  };

  return (
    
      <div className="table-wrapper">
        <h1 className="table-heading">Product List...</h1>
        <table className="glass-table">
          <thead>
            <tr>
              <th>SL No.</th>
              <th>Title</th>
              <th>Subtitle</th>
              <th>Content</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {product.length === 0 ? (
              <tr>
                <td colSpan="5" className="no-data">
                  No products found
                </td>
              </tr>
            ) : (
              product.map((item, index) => (
                <tr key={item._id}>
                  <td>{index + 1}</td>
                  <td>{item.title}</td>
                  <td>{item.subtitle}</td>
                  <td>{item.content}</td>
                  <td>
                    <Link to={`/product/update/${item._id}`}>Update</Link>
                    <button
                      onClick={() => {
                        setDeletedId(item._id);
                        setToggle(true);
                      }}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
        {toggle && <HandleDelete handleDelete={handleDelete} />}
      </div>
    
  );
}
