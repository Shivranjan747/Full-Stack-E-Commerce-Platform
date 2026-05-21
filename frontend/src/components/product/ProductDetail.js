import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import { getProduct, clearProduct } from '../../redux/actions/product';
import { addToCart } from '../../redux/actions/cart';
import { setAlert } from '../../redux/actions/alert';

const ProductDetail = ({
  getProduct,
  clearProduct,
  addToCart,
  setAlert,
  product: { product, loading }
}) => {
  const { id } = useParams();
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    getProduct(id);

    // Cleanup on component unmount
    return () => clearProduct();
  }, [getProduct, clearProduct, id]);

  const handleQuantityChange = (e) => {
    const value = parseInt(e.target.value);
    if (value > 0 && value <= (product?.stock || 1)) {
      setQuantity(value);
    }
  };

  const handleAddToCart = () => {
    if (product && product.stock >= quantity) {
      addToCart(product.id, quantity)
        .then(() => {
          setAlert(`${quantity} ${quantity === 1 ? 'item' : 'items'} added to cart`, 'success');
        })
        .catch(err => {
          setAlert(err.response?.data?.message || 'Failed to add product to cart', 'danger');
        });
    } else {
      setAlert('Not enough stock available', 'danger');
    }
  };

  if (loading || !product) {
    return (
      <div className="container mt-5 text-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="container mt-5">
      <nav aria-label="breadcrumb">
        <ol className="breadcrumb">
          <li className="breadcrumb-item"><Link to="/">Home</Link></li>
          <li className="breadcrumb-item">
            <Link to={`/?category=${product.category}`}>{product.category}</Link>
          </li>
          <li className="breadcrumb-item active" aria-current="page">{product.title}</li>
        </ol>
      </nav>

      <div className="row">
        <div className="col-md-5 mb-4">
          <div className="product-detail-image-container">
            <img
              src={product.imageUrl || 'https://via.placeholder.com/500'}
              alt={product.title}
              className="img-fluid rounded product-detail-image"
            />
          </div>
        </div>

        <div className="col-md-7">
          <h2 className="mb-3">{product.title}</h2>
          
          <div className="mb-3">
            <span className="badge bg-secondary me-2">{product.category}</span>
            <span className={`badge ${product.stock > 0 ? 'bg-success' : 'bg-danger'}`}>
              {product.stock > 0 ? 'In Stock' : 'Out of Stock'}
            </span>
          </div>
          
          <h3 className="text-primary mb-4">${product.price.toFixed(2)}</h3>
          
          <div className="mb-4">
            <p>{product.description}</p>
          </div>
          
          {product.stock > 0 ? (
            <div className="mb-4">
              <p className="mb-1">Available: {product.stock} items</p>
              <div className="d-flex align-items-center">
                <div className="input-group me-3" style={{ width: '150px' }}>
                  <button
                    className="btn btn-outline-secondary"
                    type="button"
                    onClick={() => quantity > 1 && setQuantity(quantity - 1)}
                  >
                    <i className="fas fa-minus"></i>
                  </button>
                  <input
                    type="number"
                    className="form-control text-center"
                    value={quantity}
                    onChange={handleQuantityChange}
                    min="1"
                    max={product.stock}
                  />
                  <button
                    className="btn btn-outline-secondary"
                    type="button"
                    onClick={() => quantity < product.stock && setQuantity(quantity + 1)}
                  >
                    <i className="fas fa-plus"></i>
                  </button>
                </div>
                
                <button
                  className="btn btn-primary btn-lg"
                  onClick={handleAddToCart}
                >
                  <i className="fas fa-cart-plus me-2"></i>
                  Add to Cart
                </button>
              </div>
            </div>
          ) : (
            <div className="alert alert-danger">
              This product is currently out of stock.
            </div>
          )}
          
          <div className="mt-4">
            <h4>Shipping Information</h4>
            <ul className="list-unstyled">
              <li><i className="fas fa-truck me-2"></i> Free shipping on orders over $50</li>
              <li><i className="fas fa-undo me-2"></i> 30-day return policy</li>
              <li><i className="fas fa-shield-alt me-2"></i> 1-year warranty</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="row mt-5">
        <div className="col-12">
          <h3 className="mb-4">Product Details</h3>
          <div className="card">
            <div className="card-body">
              <div className="row">
                <div className="col-md-6">
                  <h5>Specifications</h5>
                  <table className="table">
                    <tbody>
                      <tr>
                        <td>Category</td>
                        <td>{product.category}</td>
                      </tr>
                      <tr>
                        <td>Stock</td>
                        <td>{product.stock}</td>
                      </tr>
                      <tr>
                        <td>Product ID</td>
                        <td>{product.id}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div className="col-md-6">
                  <h5>Additional Information</h5>
                  <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam
                    auctor, nisl eget ultricies tincidunt, nisl nisl aliquam nisl, eget
                    aliquam nisl nisl eget nisl.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

ProductDetail.propTypes = {
  getProduct: PropTypes.func.isRequired,
  clearProduct: PropTypes.func.isRequired,
  addToCart: PropTypes.func.isRequired,
  setAlert: PropTypes.func.isRequired,
  product: PropTypes.object.isRequired
};

const mapStateToProps = state => ({
  product: state.product
});

export default connect(mapStateToProps, {
  getProduct,
  clearProduct,
  addToCart,
  setAlert
})(ProductDetail);