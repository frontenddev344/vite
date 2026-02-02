// Loader Component
import './Loader.css';

interface LoaderProps {
  size?: 'small' | 'medium' | 'large';
  fullScreen?: boolean;
}

export const Loader = ({ size = 'medium', fullScreen = false }: LoaderProps) => {
  const loader = (
    <div className={`loader loader-${size}`}>
      <div className="loader-spinner"></div>
    </div>
  );

  if (fullScreen) {
    return (
      <div className="loader-fullscreen">
        {loader}
      </div>
    );
  }

  return loader;
};

