// Image Upload Component
import { useRef, useState, useEffect } from 'react';
import { Button } from './Button';
import './ImageUpload.css';

interface ImageUploadProps {
  label?: string;
  value?: string; // Can be URL or base64
  onChange: (value: string) => void;
  error?: string;
  required?: boolean;
}

export const ImageUpload = ({
  label,
  value,
  onChange,
  error,
  required = false,
}: ImageUploadProps) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(value || null);
  const [uploadMethod, setUploadMethod] = useState<'url' | 'file'>('url');
  const [urlValue, setUrlValue] = useState(value || '');

  // Update preview when value changes (from parent)
  useEffect(() => {
    if (value) {
      setImagePreview(value);
      // Determine if it's a URL or base64
      if (value.startsWith('data:')) {
        setUploadMethod('file');
      } else {
        setUploadMethod('url');
        setUrlValue(value);
      }
    } else {
      setImagePreview(null);
      setUrlValue('');
    }
  }, [value]);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      alert('Please select an image file');
      return;
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      alert('Image size must be less than 5MB');
      return;
    }

    // Convert to base64
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;
      setImagePreview(base64String);
      onChange(base64String);
    };
    reader.onerror = () => {
      alert('Error reading file');
    };
    reader.readAsDataURL(file);
  };

  const handleUrlChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const url = e.target.value;
    setUrlValue(url);
    
    if (url && isValidUrl(url)) {
      setImagePreview(url);
      onChange(url);
    } else if (!url) {
      setImagePreview(null);
      onChange('');
    }
  };

  const isValidUrl = (urlString: string): boolean => {
    try {
      new URL(urlString);
      return true;
    } catch {
      return false;
    }
  };

  const handleRemoveImage = () => {
    setImagePreview(null);
    setUrlValue('');
    onChange('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="image-upload-group">
      {label && (
        <label className="image-upload-label">
          {label}
          {required && <span className="required">*</span>}
        </label>
      )}

      {/* Upload Method Toggle */}
      <div className="image-upload-methods">
        <button
          type="button"
          className={`upload-method-btn ${uploadMethod === 'url' ? 'active' : ''}`}
          onClick={() => setUploadMethod('url')}
        >
          URL
        </button>
        <button
          type="button"
          className={`upload-method-btn ${uploadMethod === 'file' ? 'active' : ''}`}
          onClick={() => setUploadMethod('file')}
        >
          Upload File
        </button>
      </div>

      {/* URL Input */}
      {uploadMethod === 'url' && (
        <div className="image-upload-url">
          <input
            type="url"
            value={urlValue}
            onChange={handleUrlChange}
            placeholder="https://example.com/image.jpg"
            className={`image-url-input ${error ? 'input-error' : ''}`}
          />
        </div>
      )}

      {/* File Upload */}
      {uploadMethod === 'file' && (
        <div className="image-upload-file">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileSelect}
            className="image-file-input"
          />
          <Button
            type="button"
            variant="outline"
            onClick={handleUploadClick}
          >
            Choose Image
          </Button>
          <span className="image-upload-hint">Max 5MB, JPG/PNG/GIF</span>
        </div>
      )}

      {/* Image Preview */}
      {imagePreview && (
        <div className="image-preview-container">
          <div className="image-preview-wrapper">
            <img src={imagePreview} alt="Preview" className="image-preview" />
            <button
              type="button"
              className="image-remove-btn"
              onClick={handleRemoveImage}
              aria-label="Remove image"
            >
              ×
            </button>
          </div>
        </div>
      )}

      {error && <span className="image-upload-error">{error}</span>}
    </div>
  );
};

