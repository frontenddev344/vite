// Product Form Component for Add/Edit
import { useState, useEffect } from 'react';
import { Button } from '../common/Button';
import { Input } from '../common/Input';
import { Textarea } from '../common/Textarea';
import { Select } from '../common/Select';
import { ImageUpload } from '../common/ImageUpload';
import type { Product } from '../../types';
import './ProductForm.css';

interface ProductFormProps {
  product?: Product | null;
  onSubmit: (data: Omit<Product, 'id'>) => Promise<void>;
  onCancel: () => void;
  isLoading?: boolean;
}

interface ProductFormData {
  name: string;
  price: string;
  category: string;
  stock: string;
  description: string;
  image: string;
  status: 'active' | 'inactive';
}

export const ProductForm = ({ product, onSubmit, onCancel, isLoading = false }: ProductFormProps) => {
  const [formData, setFormData] = useState<ProductFormData>({
    name: '',
    price: '',
    category: '',
    stock: '',
    description: '',
    image: '',
    status: 'active',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  // Pre-fill form when editing
  useEffect(() => {
    if (product) {
      setFormData({
        name: product.name,
        price: String(product.price),
        category: product.category,
        stock: String(product.stock),
        description: product.description || '',
        image: product.image || '',
        status: product.status,
      });
    }
  }, [product]);

  const categoryOptions = [
    { value: 'Electronics', label: 'Electronics' },
    { value: 'Audio', label: 'Audio' },
    { value: 'Computers', label: 'Computers' },
    { value: 'Mobile', label: 'Mobile' },
    { value: 'Accessories', label: 'Accessories' },
    { value: 'Other', label: 'Other' },
  ];

  const statusOptions = [
    { value: 'active', label: 'Active' },
    { value: 'inactive', label: 'Inactive' },
  ];

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Product name is required';
    }

    if (!formData.price) {
      newErrors.price = 'Price is required';
    } else if (isNaN(Number(formData.price)) || Number(formData.price) <= 0) {
      newErrors.price = 'Price must be a positive number';
    }

    if (!formData.category) {
      newErrors.category = 'Category is required';
    }

    if (!formData.stock) {
      newErrors.stock = 'Stock is required';
    } else if (isNaN(Number(formData.stock)) || Number(formData.stock) < 0) {
      newErrors.stock = 'Stock must be a non-negative number';
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    }

    // Image validation - either URL or base64 is acceptable
    if (formData.image) {
      const isUrl = formData.image.startsWith('http://') || formData.image.startsWith('https://');
      const isBase64 = formData.image.startsWith('data:image/');
      
      if (!isUrl && !isBase64) {
        newErrors.image = 'Please enter a valid image URL or upload an image file';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    const productData: Omit<Product, 'id'> = {
      name: formData.name.trim(),
      price: Number(formData.price),
      category: formData.category,
      stock: Number(formData.stock),
      description: formData.description.trim(),
      image: formData.image.trim() || undefined,
      status: formData.status,
    };

    await onSubmit(productData);
  };

  return (
    <form onSubmit={handleSubmit} className="product-form">
      <div className="product-form-header">
        <h2>{product ? 'Edit Product' : 'Add New Product'}</h2>
      </div>

      <div className="product-form-body">
        <div className="product-form-row">
          <Input
            label="Product Name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter product name"
            error={errors.name}
            required
          />
        </div>

        <div className="product-form-row product-form-row-2">
          <Input
            label="Price"
            type="number"
            name="price"
            value={formData.price}
            onChange={handleChange}
            placeholder="0.00"
            error={errors.price}
            required
          />
          <Input
            label="Stock"
            type="number"
            name="stock"
            value={formData.stock}
            onChange={handleChange}
            placeholder="0"
            error={errors.stock}
            required
          />
        </div>

        <div className="product-form-row">
          <Select
            label="Category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            options={categoryOptions}
            error={errors.category}
            required
            placeholder="Select category"
          />
        </div>

        <div className="product-form-row">
          <Textarea
            label="Description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Enter product description"
            error={errors.description}
            required
            rows={4}
          />
        </div>

        <div className="product-form-row">
          <ImageUpload
            label="Product Image"
            value={formData.image}
            onChange={(value) => {
              setFormData((prev) => ({ ...prev, image: value }));
              if (errors.image) {
                setErrors((prev) => ({ ...prev, image: '' }));
              }
            }}
            error={errors.image}
          />
        </div>

        <div className="product-form-row">
          <Select
            label="Status"
            name="status"
            value={formData.status}
            onChange={handleChange}
            options={statusOptions}
            required
          />
        </div>
      </div>

      <div className="product-form-footer">
        <Button type="button" variant="outline" onClick={onCancel} disabled={isLoading}>
          Cancel
        </Button>
        <Button type="submit" isLoading={isLoading}>
          {product ? 'Update Product' : 'Create Product'}
        </Button>
      </div>
    </form>
  );
};

