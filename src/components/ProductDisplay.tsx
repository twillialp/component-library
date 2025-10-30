import React from 'react';
import type { ProductDisplayProps } from '../types';

function formatPrice(value: number, locale = 'en-US', currency = 'USD') {
  try {
    return new Intl.NumberFormat(locale, { style: 'currency', currency }).format(value);
  } catch {
    return `$${value.toFixed(2)}`;
  }
}

export const ProductDisplay: React.FC<ProductDisplayProps> = ({
  product,
  showDescription = false,
  showStockStatus = true,
  onAddToCart,
  children,
}) => {
  const { id, name, price, description, imageUrl, inStock } = product;

  return (
    <div className="group relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:shadow-md">
      <div className="mb-4 aspect-[4/3] w-full overflow-hidden rounded-xl bg-gray-100">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={name}
            className="h-full w-full object-cover transition group-hover:scale-[1.01]"
            loading="lazy"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-gray-500">
            <svg viewBox="0 0 24 24" aria-hidden="true" className="h-10 w-10">
              <path
                fill="currentColor"
                d="M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2ZM5 5h14v8.59l-3.3-3.3a1 1 0 0 0-1.4 0L11 13.59l-1.3-1.3a1 1 0 0 0-1.4 0L5 14.59V5Z"
              />
            </svg>
          </div>
        )}
      </div>

      <div className="flex items-start justify-between gap-3">
        <h3 className="line-clamp-2 text-base font-semibold text-gray-900">{name}</h3>
        <div className="shrink-0 text-right">
          <div className="text-lg font-bold text-gray-900">
            {formatPrice(price)}
          </div>
          {showStockStatus && (
            <div
              className={`mt-1 inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${
                inStock
                  ? 'bg-green-100 text-green-700'
                  : 'bg-red-100 text-red-700'
              }`}
            >
              {inStock ? 'In Stock' : 'Out of Stock'}
            </div>
          )}
        </div>
      </div>

      {showDescription && description && (
        <p className="mt-2 line-clamp-3 text-sm text-gray-600">{description}</p>
      )}

      {children && (
        <div className="mt-3 rounded-lg border border-gray-100 bg-gray-50 p-3 text-sm text-gray-600">
          {children}
        </div>
      )}

      <div className="mt-4">
        <button
          type="button"
          aria-label={inStock ? `Add ${name} to cart` : `${name} is out of stock`}
          disabled={!inStock || !onAddToCart}
          onClick={() => onAddToCart?.(id)}
          className={`inline-flex w-full items-center justify-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition
            ${inStock && onAddToCart
              ? 'border border-blue-600 text-blue-600 hover:bg-blue-50 active:bg-blue-100'
              : 'cursor-not-allowed border border-gray-300 text-gray-400 bg-gray-50'
            }`}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4">
            <path
              fill="currentColor"
              d="M7 18a2 2 0 1 0 .001 4.001A2 2 0 0 0 7 18Zm10 0a2 2 0 1 0 .001 4.001A2 2 0 0 0 17 18ZM6.2 6l.4 2h11.3a1 1 0 0 1 .98 1.2l-1.2 6A2 2 0 0 1 15.72 16H8.28a2 2 0 0 1-1.96-1.6L5 7H3a1 1 0 1 1 0-2h2.2ZM9 14h6.72l.8-4H6.9l.6 3a1 1 0 0 0 1 .8H9Z"
            />
          </svg>
          {inStock && onAddToCart ? 'Add to Cart' : 'Unavailable'}
        </button>
      </div>

      <div className="pointer-events-none absolute inset-x-0 -bottom-16 h-24 bg-gradient-to-t from-blue-50 opacity-0 transition group-hover:opacity-100" />
    </div>
  );
};
