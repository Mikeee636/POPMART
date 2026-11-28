import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useShop } from '../context/ShopContext'
import { Screen } from '../components/Layout'
import Icon from '../components/Icon'
import { Button, Thumb, cx } from '../components/ui'
import { rp } from '../utils/format'

function ReceiptBody({
  total,
  subtotal,
  shipFee,
  discountAmount,
  items,
  dateStr,
  timeStr,
  payMethod,
  shipMethod,
  recipient,
  detailsOpen,
  onToggleDetails,
  onCopySn,
  onOrders,
  onHome,
  isMobile,
}) {
  const transaksiSn = 'PM6RF7Q3EAS2N'
  const orderSn = 'PM-ID-240531'
  const totalQty = items.reduce((acc, it) => acc + (it.qty || 1), 0)

  return (
    <div className={cx('flex flex-col w-full', isMobile ? 'flex-1 min-h-0 justify-between px-4 pb-[calc(env(safe-area-inset-bottom,12px)+12px)]' : 'gap-4 py-6 max-w-[520px] mx-auto')}>
      {/* Top summary: Checkmark + Amount + Timestamp */}
      <div className="flex flex-col items-center text-center pt-1 pb-2 shrink-0">
        <motion.div
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 260, damping: 18 }}
          className="w-16 h-16 rounded-full bg-[#34C759] flex items-center justify-center shadow-sm"
        >
          <Icon name="check" size={32} color="#ffffff" sw={3} />
        </motion.div>

        <h2 className="text-[28px] leading-tight font-bold tracking-tight text-ink mt-3">
          {rp(total)}
        </h2>
        <p className="text-xs text-muted mt-1">
          {dateStr}, {timeStr} WIB
        </p>
      </div>

      {/* Cards stack */}
      <div className={cx('flex flex-col gap-3', isMobile && 'min-h-0 flex-1 justify-start')}>
        {/* Total Pembelian */}
        <div className="w-full bg-white rounded-xl border border-line/80 px-4 py-3.5 flex items-center justify-between shrink-0">
          <span className="text-sm text-ink2">Total Pembelian</span>
          <span className="text-sm font-semibold text-ink">{rp(total)}</span>
        </div>

        {/* Rincian Pembelian (Dropdown: Barang yang dipesan & sudah dibayar + info transaksi) */}
        <div className={cx('w-full bg-white rounded-xl border border-line/80 overflow-hidden flex flex-col min-h-0', detailsOpen && isMobile && 'flex-1')}>
          <button
            type="button"
            onClick={onToggleDetails}
            className="w-full px-4 py-3.5 flex items-center justify-between text-left cursor-pointer hover:bg-surface/50 transition-colors shrink-0"
          >
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold text-ink">Rincian Pembelian</span>
              {totalQty > 0 && (
                <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-surface text-ink2">
                  {totalQty} barang
                </span>
              )}
            </div>
            <Icon
              name="chevDown"
              size={18}
              color="#6B6B6B"
              className={cx('transition-transform duration-200', detailsOpen && 'rotate-180')}
            />
          </button>

          <AnimatePresence initial={false}>
            {detailsOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: isMobile ? '100%' : 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className={cx('overflow-hidden border-t border-line/70', isMobile && 'flex-1 min-h-0 flex flex-col')}
              >
                <div className={cx('px-4 py-3 flex flex-col gap-3', isMobile && 'flex-1 min-h-0 overflow-y-auto')}>
                  {/* Daftar Barang yang Dipesan & Dibayar */}
                  {items.length > 0 && (
                    <div className="flex flex-col gap-2.5 pb-3 border-b border-line/60">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-muted uppercase tracking-wider">Barang Dibayar</span>
                        <span className="text-[11px] font-bold text-[#16A34A]">✓ Lunas</span>
                      </div>
                      <div className="flex flex-col gap-2.5 max-h-[200px] overflow-y-auto pr-1">
                        {items.map(({ id, product: p, qty, total: lineTotal }) => (
                          <div key={id} className="flex items-center gap-3">
                            <Thumb product={p} text={false} className="w-11 h-11 rounded-lg shrink-0 border border-line/60" />
                            <div className="flex-1 min-w-0 flex flex-col gap-0.5">
                              <span className="text-xs font-semibold text-ink truncate">{p.name}</span>
                              <span className="text-[11px] text-muted">{qty} × {rp(p.price)}</span>
                            </div>
                            <span className="text-xs font-bold text-ink shrink-0">{rp(lineTotal)}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Ringkasan Biaya */}
                  <div className="flex flex-col gap-1.5 text-xs pb-3 border-b border-line/60">
                    <div className="flex items-center justify-between">
                      <span className="text-muted">Subtotal</span>
                      <span className="text-ink font-medium">{rp(subtotal)}</span>
                    </div>
                    {discountAmount > 0 && (
                      <div className="flex items-center justify-between text-[#16A34A]">
                        <span>Diskon Voucher</span>
                        <span className="font-medium">-{rp(discountAmount)}</span>
                      </div>
                    )}
                    <div className="flex items-center justify-between">
                      <span className="text-muted">Ongkos kirim ({shipMethod})</span>
                      <span className="text-ink font-medium">{rp(shipFee)}</span>
                    </div>
                  </div>

                  {/* Detail Transaksi */}
                  <div className="flex flex-col gap-2.5 text-xs">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex flex-col gap-0.5">
                        <span className="text-muted">Transaksi SN</span>
                        <span className="text-sm font-medium text-ink font-mono">{transaksiSn}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => onCopySn(transaksiSn)}
                        className="px-2.5 py-1 rounded border border-ink/40 text-xs font-semibold text-ink hover:bg-surface cursor-pointer"
                      >
                        Salin
                      </button>
                    </div>

                    <div className="flex items-center justify-between gap-3">
                      <span className="text-muted">Order SN</span>
                      <span className="font-medium text-ink font-mono">{orderSn}</span>
                    </div>

                    <div className="flex items-center justify-between gap-3">
                      <span className="text-muted">Metode Pembayaran</span>
                      <span className="font-medium text-ink text-right">{payMethod}</span>
                    </div>

                    <div className="flex items-center justify-between gap-3">
                      <span className="text-muted">Penerima</span>
                      <span className="font-medium text-ink text-right">{recipient}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Bottom Action Buttons */}
      <div className="w-full flex flex-col gap-2.5 pt-3 shrink-0">
        <Button
          className="w-full bg-black text-white hover:bg-neutral-900 border-none font-bold"
          onClick={onOrders}
        >
          LIHAT PESANAN SAYA
        </Button>
        <Button kind="secondary" className="w-full" onClick={onHome}>
          LANJUT BELANJA
        </Button>
      </div>
    </div>
  )
}

export default function Success({ params }) {
  const { nav, summary, notify } = useShop()
  const [mobileDetailsOpen, setMobileDetailsOpen] = useState(false)
  const [desktopDetailsOpen, setDesktopDetailsOpen] = useState(true)

  const items = params?.items || summary.filled || []
  const subtotal = params?.subtotal ?? summary.subtotal
  const shipFee = params?.shipFee ?? summary.shipping
  const discountAmount = params?.discountAmount ?? 0
  const total = params?.total ?? summary.total
  const payMethod = params?.pay || 'BCA Virtual Account'
  const shipMethod = params?.ship || 'LOCAL EXPRESS'
  const recipient = params?.recipient || 'Customer'

  const now = new Date()
  const dateStr = now.toLocaleDateString('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
  const timeStr = now.toLocaleTimeString('id-ID', {
    hour: '2-digit',
    minute: '2-digit',
  })

  const handleCopySn = (sn) => {
    try {
      navigator.clipboard?.writeText(sn)
    } catch {
      // ignore clipboard errors in restricted contexts
    }
    notify('Transaksi SN berhasil disalin!')
  }

  return (
    <>
      {/* Mobile View: Fullscreen 100dvh without page scroll; only Rincian Pembelian dropdown scrolls */}
      <div className="lg:hidden h-[100dvh] w-full flex flex-col bg-[#F5F5F5] overflow-hidden pt-[env(safe-area-inset-top,0px)]">
        <div className="h-12 px-3 flex items-center justify-end shrink-0">
          <button
            type="button"
            aria-label="Tutup"
            onClick={() => nav.tab('home')}
            className="w-10 h-10 rounded-full flex items-center justify-center text-ink hover:bg-black/5 cursor-pointer"
          >
            <Icon name="close" size={22} color="#111111" />
          </button>
        </div>

        <ReceiptBody
          total={total}
          subtotal={subtotal}
          shipFee={shipFee}
          discountAmount={discountAmount}
          items={items}
          dateStr={dateStr}
          timeStr={timeStr}
          payMethod={payMethod}
          shipMethod={shipMethod}
          recipient={recipient}
          detailsOpen={mobileDetailsOpen}
          onToggleDetails={() => setMobileDetailsOpen((o) => !o)}
          onCopySn={handleCopySn}
          onOrders={() => nav.go('orders', { tab: 'packed' })}
          onHome={() => nav.tab('home')}
          isMobile
        />
      </div>

      {/* Desktop View: Centered clean receipt inside Screen */}
      <div className="hidden lg:block w-full">
        <Screen narrow>
          <div className="bg-[#F8F8F7] rounded-2xl border border-line/70 px-8 py-4 my-4">
            <ReceiptBody
              total={total}
              subtotal={subtotal}
              shipFee={shipFee}
              discountAmount={discountAmount}
              items={items}
              dateStr={dateStr}
              timeStr={timeStr}
              payMethod={payMethod}
              shipMethod={shipMethod}
              recipient={recipient}
              detailsOpen={desktopDetailsOpen}
              onToggleDetails={() => setDesktopDetailsOpen((o) => !o)}
              onCopySn={handleCopySn}
              onOrders={() => nav.go('orders', { tab: 'packed' })}
              onHome={() => nav.tab('home')}
              isMobile={false}
            />
          </div>
        </Screen>
      </div>
    </>
  )
}
