import React, { useState, useEffect } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import { getProduct, createProduct, updateProduct, clearProduct } from '../../redux/actions/product';
import { setAlert } from '../../redux/actions/alert';

const AdminProductForm = ({
  getProduct,
  createProduct,
  updateProduct,
  clearProduct,
  setAlert,
  product: { product, loading }
}) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditMode = !!id;

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    stock: '',
    category: '',
    imageUrl: ''
  });

  const [categories, setCategories] = useState([
    { id: 1, name: 'Electronics' },
    { id: 2, name: 'Clothing' },
    { id: 3, name: 'Books' },
    { id: 4, name: 'Home & Kitchen' },
    { id: 5, name: 'Beauty & Personal Care' },
    { id: 6, name: 'Sports & Outdoors' }
  ]);

  useEffect(() => {
    if (isEditMode) {
      getProduct(id);
    } else {
      clearProduct();
    }

    return () => clearProduct();
  }, [getProduct, clearProduct, id, isEditMode]);

  useEffect(() => {
    if (!loading && product && isEditMode) {
      setFormData({
        title: product.title || '',
        description: product.description || '',
        price: product.price || '',
        stock: product.stock || '',
        category: product.category ? product.category.id : '',
        imageUrl: product.imageUrl || ''
      });
    }
  }, [product, loading, isEditMode]);

  const { title, description, price, stock, category, imageUrl } = formData;

  const onChange = e => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const onSubmit = e => {
    e.preventDefault();

    // Validate form
    if (!title || !description || !price || !stock || !category) {
      setAlert('Please fill in all required fields', 'danger');
      return;
    }

    const productData = {
      title,
      description,
      price: parseFloat(price),
      stock: parseInt(stock, 10),
      category: parseInt(category, 10),
      imageUrl
    };

    if (isEditMode) {
      updateProduct(id, productData);
      setAlert('Product updated successfully', 'success');
    } else {
      createProduct(productData);
      setAlert('Product created successfully', 'success');
    }

    navigate('/admin/products');
  };

  if (loading && isEditMode) {
    return (
      <div className="container mt-5 text-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>
          <i className={`fas ${isEditMode ? 'fa-edit' : 'fa-plus-circle'} me-2`}></i>
          {isEditMode ? 'Edit Product' : 'Add New Product'}
        </h2>
        <Link to="/admin/products" className="btn btn-outline-secondary">
          <i className="fas fa-arrow-left me-2"></i> Back to Products
        </Link>
      </div>

      <div className="card">
        <div className="card-body">
          <form onSubmit={onSubmit}>
            <div className="row">
              <div className="col-md-8">
                <div className="mb-3">
                  <label htmlFor="title" className="form-label">Product Title <span className="text-danger">*</span></label>
                  <input
                    type="text"
                    className="form-control"
                    id="title"
                    name="title"
                    value={title}
                    onChange={onChange}
                    placeholder="Enter product title"
                    required
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="description" className="form-label">Description <span className="text-danger">*</span></label>
                  <textarea
                    className="form-control"
                    id="description"
                    name="description"
                    value={description}
                    onChange={onChange}
                    rows="5"
                    placeholder="Enter product description"
                    required
                  ></textarea>
                </div>

                <div className="row">
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label htmlFor="price" className="form-label">Price ($) <span className="text-danger">*</span></label>
                      <input
                        type="number"
                        className="form-control"
                        id="price"
                        name="price"
                        value={price}
                        onChange={onChange}
                        placeholder="0.00"
                        step="0.01"
                        min="0"
                        required
                      />
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label htmlFor="stock" className="form-label">Stock Quantity <span className="text-danger">*</span></label>
                      <input
                        type="number"
                        className="form-control"
                        id="stock"
                        name="stock"
                        value={stock}
                        onChange={onChange}
                        placeholder="0"
                        min="0"
                        required
                      />
                    </div>
                  </div>
                </div>

                <div className="mb-3">
                  <label htmlFor="category" className="form-label">Category <span className="text-danger">*</span></label>
                  <select
                    className="form-select"
                    id="category"
                    name="category"
                    value={category}
                    onChange={onChange}
                    required
                  >
                    <option value="">Select a category</option>
                    {categories.map(cat => (
                      <option key={cat.id} value={cat.id}>{cat.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="col-md-4">
                <div className="mb-3">
                  <label htmlFor="imageUrl" className="form-label">Image URL</label>
                  <input
                    type="text"
                    className="form-control"
                    id="imageUrl"
                    name="imageUrl"
                    value={imageUrl}
                    onChange={onChange}
                    placeholder="https://example.com/image.jpg"
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Image Preview</label>
                  <div className="image-preview border rounded p-2 d-flex justify-content-center align-items-center" style={{ height: '200px' }}>
                    {imageUrl ? (
                      <img 
                        src={imageUrl} 
                        alt="Product preview" 
                        className="img-fluid" 
                        style={{ maxHeight: '180px' }} 
                      />
                    ) : (
                      <div className="text-center text-muted">
                        <i className="fas fa-image fa-3x mb-2"></i>
                        <p>No image preview available</p>
                      </div>
                    )}
                  </div>
                  <small className="text-muted">Enter a valid image URL to see a preview</small>
                </div>
              </div>
            </div>

            <div className="d-flex justify-content-end mt-4">
              <Link to="/admin/products" className="btn btn-outline-secondary me-2">
                Cancel
              </Link>
              <button type="submit" className="btn btn-primary">
                {isEditMode ? 'Update Product' : 'Create Product'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

AdminProductForm.propTypes = {
  getProduct: PropTypes.func.isRequired,
  createProduct: PropTypes.func.isRequired,
  updateProduct: PropTypes.func.isRequired,
  clearProduct: PropTypes.func.isRequired,
  setAlert: PropTypes.func.isRequired,
  product: PropTypes.object.isRequired
};

const mapStateToProps = state => ({
  product: state.product
});

export default connect(
  mapStateToProps,
  { getProduct, createProduct, updateProduct, clearProduct, setAlert }
)(AdminProductForm);