import React, { useState, useRef } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import "./sample.css";

const ProductForm = () => {
  const [formData, setFormData] = useState({
    productName: "",
    mrpPrice: "",
    sellingPrice: "",
    image: null,
  });

  const [imagePreview, setImagePreview] = useState(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");

  const fileInputRef = useRef(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleImageChange = (file) => {
    if (file && file.type.startsWith("image/")) {
      setFormData((prev) => ({ ...prev, image: file }));
      const reader = new FileReader();
      reader.onloadend = () => setImagePreview(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    handleImageChange(e.dataTransfer.files[0]);
  };

  const removeImage = () => {
    setFormData((prev) => ({ ...prev, image: null }));
    setImagePreview(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  // ✅ MAKE ASYNC
  const handleSubmit = async (e) => {
    e.preventDefault();

    let newErrors = {};
    if (!formData.productName)
      newErrors.productName = "Product name is required";
    if (!formData.mrpPrice)
      newErrors.mrpPrice = "MRP price is required";
    if (!formData.sellingPrice)
      newErrors.sellingPrice = "Selling price is required";
    if (!formData.image)
      newErrors.image = "Product image is required";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);
    setSuccess("");

    try {
      // ✅ USE FormData
      const data = new FormData();
      data.append("productName", formData.productName);
      data.append("mrpPrice", formData.mrpPrice);
      data.append("sellingPrice", formData.sellingPrice);
      data.append("image", formData.image);

      // ⏳ optional delay (UX)
      await new Promise((res) => setTimeout(res, 2000));

      await axios.post("http://localhost:3001/Createproducts", data, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setSuccess("✅ Product added successfully!");

      setFormData({
        productName: "",
        mrpPrice: "",
        sellingPrice: "",
        image: null,
      });

      setImagePreview(null);
      setErrors({});
    } catch (err) {
      console.error(err);
      setErrors({ api: "Failed to add product. Try again." });
    } finally {
      setLoading(false);
      setTimeout(() => setSuccess(""), 3000);
    }
  };

  const mrp = parseFloat(formData.mrpPrice) || 0;
  const selling = parseFloat(formData.sellingPrice) || 0;
  const discount =
    mrp > 0 && selling > 0 && selling < mrp
      ? Math.round(((mrp - selling) / mrp) * 100)
      : 0;

  return (
    <div className="product-form-wrapper py-4 py-md-5">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-md-10 col-lg-6 col-xl-5">

            <div className="card card-dark p-4">

              {success && (
                <div className="alert alert-success text-center mb-3">
                  {success}
                </div>
              )}

              {errors.api && (
                <div className="alert alert-danger text-center mb-3">
                  {errors.api}
                </div>
              )}

              <h2 className="text-center fw-bold mb-4">
                Add New Product
              </h2>

              <form onSubmit={handleSubmit}>
                {/* Product Name */}
                <div className="mb-3">
                  <label className="form-label form-label-dark">
                    Product Name *
                  </label>
                  <input
                    type="text"
                    name="productName"
                    value={formData.productName}
                    onChange={handleInputChange}
                    className="form-control form-control-dark"
                  />
                  {errors.productName && (
                    <small className="text-danger">
                      {errors.productName}
                    </small>
                  )}
                </div>

                {/* Prices */}
                <div className="row g-3 mb-3">
                  <div className="col-sm-6">
                    <label className="form-label form-label-dark">
                      MRP Price *
                    </label>
                    <input
                      type="number"
                      name="mrpPrice"
                      value={formData.mrpPrice}
                      onChange={handleInputChange}
                      className="form-control form-control-dark"
                    />
                    {errors.mrpPrice && (
                      <small className="text-danger">
                        {errors.mrpPrice}
                      </small>
                    )}
                  </div>

                  <div className="col-sm-6">
                    <label className="form-label form-label-dark">
                      Selling Price *
                    </label>
                    <input
                      type="number"
                      name="sellingPrice"
                      value={formData.sellingPrice}
                      onChange={handleInputChange}
                      className="form-control form-control-dark"
                    />
                    {errors.sellingPrice && (
                      <small className="text-danger">
                        {errors.sellingPrice}
                      </small>
                    )}
                  </div>
                </div>

                {/* Discount */}
                {mrp > 0 && selling > 0 && (
                  <div className="price-preview p-3 mb-3">
                    ₹{selling.toFixed(2)}
                    {discount > 0 && (
                      <span className="ms-2 badge badge-success-dark">
                        {discount}% OFF
                      </span>
                    )}
                  </div>
                )}

                {/* Image */}
                <div className="mb-4">
                  <label className="form-label form-label-dark">
                    Product Image *
                  </label>

                  <div
                    className={`upload-area p-4 text-center ${
                      isDragOver ? "dragover" : ""
                    }`}
                    onDrop={handleDrop}
                    onDragOver={(e) => {
                      e.preventDefault();
                      setIsDragOver(true);
                    }}
                    onDragLeave={() => setIsDragOver(false)}
                    onClick={() => fileInputRef.current?.click()}
                  >
                    {imagePreview ? (
                      <img
                        src={imagePreview}
                        alt="Preview"
                        className="img-fluid rounded"
                        style={{ maxHeight: "150px" }}
                      />
                    ) : (
                      <p className="text-muted-dark mb-0">
                        Drag & drop image or click
                      </p>
                    )}
                  </div>

                  {errors.image && (
                    <small className="text-danger">
                      {errors.image}
                    </small>
                  )}

                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={(e) =>
                      handleImageChange(e.target.files?.[0] || null)
                    }
                    className="d-none"
                  />
                </div>

                <button
                  type="submit"
                  className="btn btn-accent w-100 py-2"
                  disabled={loading}
                >
                  {loading ? "Adding Product..." : "Add Product"}
                </button>
              </form>

            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductForm;
