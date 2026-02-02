// Product Modal Component (wrapper for ProductForm)
import { ProductForm } from './ProductForm';
import type { Product } from '../../types';
import './ProductModal.css';

interface ProductModalProps {
  isOpen: boolean;
  product?: Product | null;
  onSubmit: (data: Omit<Product, 'id'>) => Promise<void>;
  onClose: () => void;
  isLoading?: boolean;
}

export const ProductModal = ({
  isOpen,
  product,
  onSubmit,
  onClose,
  isLoading = false,
}: ProductModalProps) => {
  if (!isOpen) return null;

  const handleSubmit = async (data: Omit<Product, 'id'>) => {
    await onSubmit(data);
    onClose();
  };

  return (
    <div className="product-modal-overlay" onClick={onClose}>
      <div className="product-modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="product-modal-close" onClick={onClose} aria-label="Close">
          ×
        </button>
        <ProductForm
          product={product}
          onSubmit={handleSubmit}
          onCancel={onClose}
          isLoading={isLoading}
        />
      </div>
    </div>
  );
};

