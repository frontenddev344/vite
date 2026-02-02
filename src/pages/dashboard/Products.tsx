// Products Page with Full CRUD Functionality
import { useEffect, useState } from 'react';
import { Table } from '../../components/dashboard/Table';
import { Loader } from '../../components/common/Loader';
import { Button } from '../../components/common/Button';
import { ProductModal } from '../../components/products/ProductModal';
import { ConfirmDeleteModal } from '../../components/products/ConfirmDeleteModal';
import * as productService from '../../services/product.service';
import type { Product } from '../../types';
import './Products.css';

export const Products = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [productToDelete, setProductToDelete] = useState<Product | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  // Fetch products on component mount
  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setIsLoading(true);
      const data = await productService.getAllProducts();
      setProducts(data);
    } catch (error) {
      console.error('Failed to fetch products:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Handle Add Product
  const handleAddProduct = () => {
    setSelectedProduct(null);
    setIsModalOpen(true);
  };

  // Handle Edit Product
  const handleEditProduct = (product: Product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  // Handle Delete Product
  const handleDeleteClick = (product: Product) => {
    setProductToDelete(product);
    setIsDeleteModalOpen(true);
  };

  // Handle Form Submit (Create/Update)
  const handleSubmit = async (productData: Omit<Product, 'id'>) => {
    try {
      setIsSubmitting(true);
      
      if (selectedProduct) {
        // Update existing product
        await productService.updateProduct(selectedProduct.id, productData);
      } else {
        // Create new product
        await productService.createProduct(productData);
      }
      
      // Refresh products list
      await fetchProducts();
    } catch (error) {
      console.error('Failed to save product:', error);
      alert('Failed to save product. Please try again.');
      throw error; // Re-throw to prevent modal from closing
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handle Delete Confirmation
  const handleDeleteConfirm = async () => {
    if (!productToDelete) return;

    try {
      setIsDeleting(true);
      await productService.deleteProduct(productToDelete.id);
      
      // Refresh products list
      await fetchProducts();
      
      // Close modal
      setIsDeleteModalOpen(false);
      setProductToDelete(null);
    } catch (error) {
      console.error('Failed to delete product:', error);
      alert('Failed to delete product. Please try again.');
    } finally {
      setIsDeleting(false);
    }
  };

  // Format currency
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  // Table columns with Actions
  const columns = [
    {
      key: 'image',
      label: 'Image',
      render: (value: string, row: Product) => (
        <div className="product-image-cell">
          {value ? (
            <img src={value} alt={row.name} className="product-image" />
          ) : (
            <div className="product-image-placeholder">No Image</div>
          )}
        </div>
      ),
    },
    { key: 'name', label: 'Name' },
    {
      key: 'price',
      label: 'Price',
      render: (value: number) => formatCurrency(value),
    },
    { key: 'category', label: 'Category' },
    {
      key: 'status',
      label: 'Status',
      render: (value: string) => (
        <span className={`status-badge status-${value}`}>{value}</span>
      ),
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (_: any, row: Product) => (
        <div className="product-actions">
          <Button
            size="small"
            variant="outline"
            onClick={() => handleEditProduct(row)}
          >
            Edit
          </Button>
          <Button
            size="small"
            variant="danger"
            onClick={() => handleDeleteClick(row)}
          >
            Delete
          </Button>
        </div>
      ),
    },
  ];

  if (isLoading) {
    return (
      <div className="page-loading">
        <Loader size="large" />
      </div>
    );
  }

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1>Products</h1>
          <p>Manage all products in your inventory</p>
        </div>
        <Button onClick={handleAddProduct}>+ Add Product</Button>
      </div>

      <div className="page-content">
        <Table columns={columns} data={products} emptyMessage="No products found" />
      </div>

      {/* Add/Edit Product Modal */}
      <ProductModal
        isOpen={isModalOpen}
        product={selectedProduct}
        onSubmit={handleSubmit}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedProduct(null);
        }}
        isLoading={isSubmitting}
      />

      {/* Delete Confirmation Modal */}
      <ConfirmDeleteModal
        isOpen={isDeleteModalOpen}
        productName={productToDelete?.name || ''}
        onConfirm={handleDeleteConfirm}
        onCancel={() => {
          setIsDeleteModalOpen(false);
          setProductToDelete(null);
        }}
        isLoading={isDeleting}
      />
    </div>
  );
};
