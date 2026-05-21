import React, { useEffect, useState } from 'react';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { getProducts } from '../../redux/actions/product';
import ProductCard from './ProductCard';

const Home = ({ getProducts, product: { products = [], loading, pagination = { totalPages: 0, currentPage: 0 } } }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const queryParams = new URLSearchParams(location.search);
  
  const [filters, setFilters] = useState({
    category: queryParams.get('category') || '',
    minPrice: queryParams.get('minPrice') || '',
    maxPrice: queryParams.get('maxPrice') || '',
    page: parseInt(queryParams.get('page')) || 0,
    sort: queryParams.get('sort') || 'id,asc'
  });

  useEffect(() => {
    // Update filters when URL changes
    const category = queryParams.get('category') || '';
    const minPrice = queryParams.get('minPrice') || '';
    const maxPrice = queryParams.get('maxPrice') || '';
    const page = parseInt(queryParams.get('page')) || 0;
    const sort = queryParams.get('sort') || 'id,asc';
    
    setFilters({ category, minPrice, maxPrice, page, sort });
    
    // Fetch products with current filters
    getProducts(page, 8, category, minPrice, maxPrice, sort);
  }, [location.search, getProducts]);

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters({ ...filters, [name]: value, page: 0 }); // Reset to first page when filter changes
  };

  const applyFilters = () => {
    const params = new URLSearchParams();
    if (filters.category) params.set('category', filters.category);
    if (filters.minPrice) params.set('minPrice', filters.minPrice);
    if (filters.maxPrice) params.set('maxPrice', filters.maxPrice);
    if (filters.sort) params.set('sort', filters.sort);
    navigate(`/?${params.toString()}`);
  };

  const clearFilters = () => {
    setFilters({
      category: '',
      minPrice: '',
      maxPrice: '',
      page: 0,
      sort: 'id,asc'
    });
    navigate('/');
  };

  const handlePageChange = (newPage) => {
    const params = new URLSearchParams(location.search);
    params.set('page', newPage);
    navigate(`/?${params.toString()}`);
  };

  const handleSortChange = (e) => {
    const value = e.target.value;
    setFilters({ ...filters, sort: value, page: 0 });
    
    const params = new URLSearchParams(location.search);
    params.set('sort', value);
    params.set('page', 0);
    navigate(`/?${params.toString()}`);
  };

  return (
    <div className="container mt-4">
      {/* Hero Banner */}
      <div className="hero-banner p-5 mb-4 bg-primary text-white rounded">
        <div className="container-fluid py-5">
          <h1 className="display-5 fw-bold">Welcome to Our E-Commerce Store</h1>
          <p className="col-md-8 fs-4">Find the best products at the best prices. Shop now and enjoy free shipping on all orders!</p>
          <button className="btn btn-light btn-lg">Shop Now</button>
        </div>
      </div>

      <div className="row">
        {/* Filters Sidebar */}
        <div className="col-md-3 mb-4">
          <div className="card">
            <div className="card-header bg-primary text-white">
              <h5 className="mb-0">Filters</h5>
            </div>
            <div className="card-body">
              <div className="mb-3">
                <label htmlFor="category" className="form-label">Category</label>
                <select
                  className="form-select"
                  id="category"
                  name="category"
                  value={filters.category}
                  onChange={handleFilterChange}
                >
                  <option value="">All Categories</option>
                  <option value="Electronics">Electronics</option>
                  <option value="Clothing">Clothing</option>
                  <option value="Books">Books</option>
                  <option value="Home">Home & Kitchen</option>
                  <option value="Beauty">Beauty & Personal Care</option>
                </select>
              </div>
              
              <div className="mb-3">
                <label htmlFor="minPrice" className="form-label">Min Price</label>
                <input
                  type="number"
                  className="form-control"
                  id="minPrice"
                  name="minPrice"
                  value={filters.minPrice}
                  onChange={handleFilterChange}
                  min="0"
                  placeholder="Min Price"
                />
              </div>
              
              <div className="mb-3">
                <label htmlFor="maxPrice" className="form-label">Max Price</label>
                <input
                  type="number"
                  className="form-control"
                  id="maxPrice"
                  name="maxPrice"
                  value={filters.maxPrice}
                  onChange={handleFilterChange}
                  min="0"
                  placeholder="Max Price"
                />
              </div>
              
              <div className="d-grid gap-2">
                <button
                  className="btn btn-primary"
                  onClick={applyFilters}
                >
                  Apply Filters
                </button>
                <button
                  className="btn btn-outline-secondary"
                  onClick={clearFilters}
                >
                  Clear Filters
                </button>
              </div>
            </div>
          </div>
        </div>
        
        {/* Products Grid */}
        <div className="col-md-9">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h2>{filters.category || 'All Products'}</h2>
            <div className="d-flex align-items-center">
              <label htmlFor="sort" className="me-2">Sort by:</label>
              <select
                className="form-select"
                id="sort"
                value={filters.sort}
                onChange={handleSortChange}
              >
                <option value="id,asc">Default</option>
                <option value="price,asc">Price: Low to High</option>
                <option value="price,desc">Price: High to Low</option>
                <option value="title,asc">Name: A to Z</option>
                <option value="title,desc">Name: Z to A</option>
              </select>
            </div>
          </div>
          
          {loading ? (
            <div className="text-center my-5">
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
            </div>
          ) : products.length === 0 ? (
            <div className="alert alert-info">No products found matching your criteria.</div>
          ) : (
            <>
              <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 row-cols-xl-4 g-4">
                {products.map(product => (
                  <div className="col" key={product.id}>
                    <ProductCard product={product} />
                  </div>
                ))}
              </div>
              
              {/* Pagination */}
              {pagination.totalPages > 1 && (
                <nav className="mt-4" aria-label="Product pagination">
                  <ul className="pagination justify-content-center">
                    <li className={`page-item ${pagination.currentPage === 0 ? 'disabled' : ''}`}>
                      <button
                        className="page-link"
                        onClick={() => handlePageChange(pagination.currentPage - 1)}
                        disabled={pagination.currentPage === 0}
                      >
                        Previous
                      </button>
                    </li>
                    
                    {[...Array(pagination.totalPages).keys()].map(page => (
                      <li
                        key={page}
                        className={`page-item ${pagination.currentPage === page ? 'active' : ''}`}
                      >
                        <button
                          className="page-link"
                          onClick={() => handlePageChange(page)}
                        >
                          {page + 1}
                        </button>
                      </li>
                    ))}
                    
                    <li className={`page-item ${pagination.currentPage === pagination.totalPages - 1 ? 'disabled' : ''}`}>
                      <button
                        className="page-link"
                        onClick={() => handlePageChange(pagination.currentPage + 1)}
                        disabled={pagination.currentPage === pagination.totalPages - 1}
                      >
                        Next
                      </button>
                    </li>
                  </ul>
                </nav>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

Home.propTypes = {
  getProducts: PropTypes.func.isRequired,
  product: PropTypes.object.isRequired
};

const mapStateToProps = state => ({
  product: state.product
});

export default connect(mapStateToProps, { getProducts })(Home);