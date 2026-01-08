import React, { useState } from "react";

export default function App() {

  const [product, setProduct] = useState({
    name: "",
    mrp: "",
    image: null
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "image") {
      setProduct({ ...product, image: files[0] });
    } else {
      setProduct({ ...product, [name]: value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Product Name:", product.name);
    console.log("MRP:", product.mrp);
    console.log("Image:", product.image);

    alert("Product Added Successfully");
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-5">
          <div className="card shadow">
            <div className="card-body">
              <h3 className="text-center mb-4">Add Product</h3>

              <form onSubmit={handleSubmit}>

                {/* Product Name */}
                <div className="mb-3">
                  <label className="form-label">Product Name</label>
                  <input
                    type="text"
                    name="name"
                    className="form-control"
                    placeholder="Enter product name"
                    value={product.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                {/* MRP */}
                <div className="mb-3">
                  <label className="form-label">MRP Price</label>
                  <input
                    type="number"
                    name="mrp"
                    className="form-control"
                    placeholder="Enter MRP"
                    value={product.mrp}
                    onChange={handleChange}
                    required
                  />
                </div>

                {/* Image */}
                <div className="mb-3">
                  <label className="form-label">Product Image</label>
                  <input
                    type="file"
                    name="image"
                    className="form-control"
                    accept="image/*"
                    onChange={handleChange}
                    required
                  />
                </div>

                <button className="btn btn-primary w-100">
                  Add Product
                </button>

              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
