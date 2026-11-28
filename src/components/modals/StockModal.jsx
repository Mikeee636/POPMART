import React, { useState, useEffect } from 'react';
import { X, PackagePlus } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

/**
 * Custom modal for adding or updating product stock without native browser prompt().
 */
export const StockModal = ({ isOpen, onClose, product, mode = 'add' }) => {
  const { updateStock, showToast } = useStore();
  const [amount, setAmount] = useState('20');

  useEffect(() => {
    if (isOpen && product) {
      setAmount(mode === 'add' ? '20' : String(product.stock ?? 0));
    }
  }, [isOpen, product, mode]);

  if (!isOpen || !product) return null;

  const parsed = parseInt(amount, 10);
  const isValid = !Number.isNaN(parsed) && (mode === 'add' ? parsed > 0 : parsed >= 0);
  const currentStock = Number(product.stock) || 0;
  const nextStock = mode === 'add' ? currentStock + (Number.isNaN(parsed) ? 0 : parsed) : (Number.isNaN(parsed) ? currentStock : parsed);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isValid) {
      showToast(mode === 'add' ? 'Jumlah tambahan stok minimal 1 unit!' : 'Jumlah stok harus berupa angka 0 atau lebih!', 'error');
      return;
    }
    updateStock(product.id, nextStock);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-white dark:bg-zinc-950 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-2xl overflow-hidden modal-animate"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-zinc-100 dark:border-zinc-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 flex items-center justify-center">
              <PackagePlus className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-zinc-950 dark:text-white">
                {mode === 'add' ? 'Tambah Stok Produk' : 'Ubah Persediaan Stok'}
              </h3>
              <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                Stok saat ini: <span className="font-bold text-zinc-800 dark:text-zinc-200">{currentStock} unit</span>
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-900 transition cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="flex items-center gap-3 p-3 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
            {product.image ? (
              <img
                src={product.image}
                alt={product.name}
                className="w-11 h-11 rounded-lg object-cover border border-zinc-200 dark:border-zinc-700 flex-shrink-0"
              />
            ) : (
              <div className="w-11 h-11 rounded-lg bg-zinc-900 text-white dark:bg-white dark:text-zinc-900 flex items-center justify-center font-black text-sm flex-shrink-0 uppercase">
                {product.name?.trim().charAt(0) || 'P'}
              </div>
            )}
            <div className="min-w-0 flex-1">
              <div className="text-xs font-bold text-zinc-900 dark:text-white truncate">
                {product.name}
              </div>
              <div className="text-[11px] text-zinc-500 dark:text-zinc-400">
                SKU: {product.sku || product.id}
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5">
              {mode === 'add' ? 'Jumlah Stok yang Ditambahkan' : 'Jumlah Stok Baru'}
            </label>
            <input
              type="number"
              min={mode === 'add' ? 1 : 0}
              autoFocus
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="Masukkan jumlah unit..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-sm font-bold text-zinc-900 dark:text-white outline-none focus:border-zinc-900 dark:focus:border-white transition"
            />
          </div>

          {mode === 'add' && (
            <div className="flex items-center gap-2">
              {[10, 20, 50, 100].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setAmount(String(preset))}
                  className={`flex-1 py-1.5 rounded-lg text-xs font-bold border transition cursor-pointer ${
                    String(preset) === amount
                      ? 'bg-zinc-900 text-white border-zinc-900 dark:bg-white dark:text-zinc-900 dark:border-white'
                      : 'bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-zinc-700 hover:bg-zinc-50 dark:hover:bg-zinc-800'
                  }`}
                >
                  +{preset}
                </button>
              ))}
            </div>
          )}

          <div className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-900 text-xs">
            <span className="text-zinc-500 dark:text-zinc-400">Total stok setelah disimpan</span>
            <span className="font-extrabold text-zinc-900 dark:text-white">
              {isValid ? `${nextStock} unit` : '-'}
            </span>
          </div>

          <div className="flex items-center gap-2.5 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-700 text-xs font-bold text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-900 transition cursor-pointer"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={!isValid}
              className="flex-1 py-2.5 rounded-xl bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 text-xs font-bold hover:bg-black dark:hover:bg-zinc-200 transition disabled:opacity-40 cursor-pointer shadow-sm"
            >
              Simpan Stok
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
