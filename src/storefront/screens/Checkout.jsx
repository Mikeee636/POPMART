import { useState } from 'react'
import { useShop } from '../context/ShopContext'
import { ActionBar, BackHeader, Screen } from '../components/Layout'
import Icon from '../components/Icon'
import { Button, Divider, RadioOption, SummaryRow, Thumb, Field } from '../components/ui'
import { SHIPPING } from '../data/catalog'
import { rp } from '../utils/format'

const SHIP_OPTIONS = [
  ['LOCAL EXPRESS', 'Estimasi 2–4 hari kerja', 150000],
  ['GLOBAL EXPRESS', 'Estimasi 7–14 hari kerja', SHIPPING],
]
const PAY_OPTIONS = [
  ['Kartu Kredit / Debit', 'Visa, Mastercard, Amex, JCB'],
  ['BCA Virtual Account', 'Konfirmasi instan otomatis'],
  ['GoPay / QRIS', 'Scan kode QR instan'],
  ['PayPal', 'Akun internasional'],
  ['Apple Pay', 'Touch ID / Face ID'],
]

// Non-scannable decorative dummy QR code pattern
function DummyQrisGraphic() {
  const cells = [
    [9,1],[11,1],[13,1],[9,3],[10,3],[12,3],[13,3],[10,5],[12,5],[14,5],
    [1,9],[3,9],[5,9],[8,9],[11,9],[14,9],[17,9],[19,9],[2,11],[4,11],
    [7,11],[10,11],[12,11],[15,11],[18,11],[20,11],[1,13],[3,13],[6,13],
    [9,13],[13,13],[16,13],[19,13],[9,15],[11,15],[14,15],[17,15],[20,15],
    [10,17],[12,17],[15,17],[18,17],[9,19],[11,19],[13,19],[16,19],[19,19],
    [10,20],[14,20],[17,20],[20,20],[8,7],[11,7],[13,7],[7,15],[16,9],
  ]
  return (
    <svg viewBox="0 0 22 22" className="w-44 h-44 sm:w-48 sm:h-48 bg-white p-2 rounded-lg border border-neutral-200" aria-label="Dummy QRIS Code">
      {/* Top-Left Finder */}
      <rect x="1" y="1" width="6" height="6" fill="none" stroke="#111" strokeWidth="1" />
      <rect x="2.5" y="2.5" width="3" height="3" fill="#111" />
      {/* Top-Right Finder */}
      <rect x="15" y="1" width="6" height="6" fill="none" stroke="#111" strokeWidth="1" />
      <rect x="16.5" y="2.5" width="3" height="3" fill="#111" />
      {/* Bottom-Left Finder */}
      <rect x="1" y="15" width="6" height="6" fill="none" stroke="#111" strokeWidth="1" />
      <rect x="2.5" y="16.5" width="3" height="3" fill="#111" />
      {/* Dummy non-scannable modules */}
      {cells.map(([x, y], idx) => (
        <rect key={idx} x={x} y={y} width="1.15" height="1.15" fill="#111" />
      ))}
    </svg>
  )
}

export default function Checkout({ params }) {
  const { nav, summary, notify } = useShop()

  // Ambil profil user customer yang sedang login dari localStorage
  const currentUser = (() => {
    try {
      const raw = localStorage.getItem('popmart_react_current_user')
      return raw ? JSON.parse(raw) : null
    } catch {
      return null
    }
  })()

  const [addressData, setAddressData] = useState({
    name: currentUser?.name || 'Customer',
    phone: '+62 812-3456-7890',
    address: 'Jl. Senopati No. 42, RT 02/RW 03, Senayan, Kebayoran Baru, Jakarta Selatan, DKI Jakarta 12190',
  })
  const [showAddressModal, setShowAddressModal] = useState(false)
  const [editForm, setEditForm] = useState(addressData)

  const [ship, setShip] = useState(0)
  const [pay, setPay] = useState(0)
  const [showQrisModal, setShowQrisModal] = useState(false)

  const discountAmount = params?.discountAmount || 0
  const filled = summary.lines.filter((l) => l.qty > 0)
  const shipFee = summary.count ? SHIP_OPTIONS[ship][2] : 0
  const total = Math.max(0, summary.subtotal - discountAmount + shipFee)

  const saveAddress = (e) => {
    e?.preventDefault()
    setAddressData(editForm)
    setShowAddressModal(false)
    notify('Alamat pengiriman diperbarui!')
  }

  const completePayment = () => {
    setShowQrisModal(false)
    notify('Pembayaran berhasil diverifikasi!')
    nav.go('success', {
      total,
      subtotal: summary.subtotal,
      shipFee,
      discountAmount,
      items: filled,
      ship: SHIP_OPTIONS[ship][0],
      pay: PAY_OPTIONS[pay][0],
      recipient: addressData.name,
    })
  }

  const handlePay = () => {
    if (PAY_OPTIONS[pay][0] === 'GoPay / QRIS') {
      setShowQrisModal(true)
      return
    }
    completePayment()
  }

  const bottom = (
    <div className="lg:hidden">
      <ActionBar>
        <Button
          className="flex-1 cursor-pointer bg-black text-white hover:bg-neutral-900 border-none font-bold"
          disabled={!summary.count}
          style={{ opacity: summary.count ? 1 : 0.4 }}
          onClick={handlePay}
        >
          BAYAR {rp(total)}
        </Button>
      </ActionBar>
    </div>
  )

  return (
    <Screen narrow header={<BackHeader title="Checkout" />} bottom={bottom}>
      <div className="flex flex-col gap-7 pt-2 pb-8">
        {/* Alamat Pengiriman */}
        <section className="px-4 flex flex-col gap-3">
          <h2 className="t-heading">Alamat Pengiriman</h2>
          <div className="flex gap-3 p-4 rounded-xl border border-line bg-white shadow-sm">
            <Icon name="pin" size={22} />
            <div className="flex-1 flex flex-col gap-1 min-w-0">
              <span className="t-strong">{addressData.name} · {addressData.phone}</span>
              <span className="t-caption text-ink2 leading-relaxed">{addressData.address}</span>
            </div>
            <button
              type="button"
              onClick={() => {
                setEditForm(addressData)
                setShowAddressModal(true)
              }}
              className="t-caption font-semibold underline self-start text-ink hover:text-pm cursor-pointer"
            >
              Ubah
            </button>
          </div>
        </section>

        {/* Metode Pengiriman */}
        <section className="px-4 flex flex-col gap-3">
          <h2 className="t-heading">Metode Pengiriman</h2>
          {SHIP_OPTIONS.map(([title, sub, fee], i) => (
            <RadioOption
              key={title}
              title={title}
              sub={sub}
              value={rp(fee)}
              on={ship === i}
              onClick={() => setShip(i)}
            />
          ))}
        </section>

        {/* Metode Pembayaran */}
        <section className="px-4 flex flex-col gap-3">
          <h2 className="t-heading">Metode Pembayaran</h2>
          {PAY_OPTIONS.map(([title, sub], i) => (
            <RadioOption
              key={title}
              title={title}
              sub={sub}
              on={pay === i}
              onClick={() => setPay(i)}
            />
          ))}
        </section>

        {/* Ringkasan Pesanan */}
        <section className="px-4 flex flex-col gap-3">
          <h2 className="t-heading">Ringkasan Pesanan</h2>
          <div className="flex flex-col gap-3 p-4 rounded-xl bg-surface">
            <div className="flex flex-col gap-3 max-h-[220px] overflow-y-auto pr-1">
              {filled.map(({ id, product: p, qty, total: lineTotal }) => (
                <div key={id} className="flex items-center gap-3">
                  <Thumb product={p} text={false} className="w-12 h-12 rounded-lg shrink-0" />
                  <div className="flex-1 min-w-0 flex flex-col gap-0.5">
                    <span className="t-caption truncate font-medium">{p.name}</span>
                    <span className="t-caption text-muted">{qty} × {rp(p.price)}</span>
                  </div>
                  <span className="t-strong shrink-0">{rp(lineTotal)}</span>
                </div>
              ))}
            </div>
            <Divider />
            <SummaryRow label="Subtotal" value={rp(summary.subtotal)} />
            {discountAmount > 0 && (
              <div className="flex items-center justify-between gap-3 text-emerald-600">
                <span className="t-body">Diskon Voucher</span>
                <span className="t-strong">-{rp(discountAmount)}</span>
              </div>
            )}
            <SummaryRow label="Ongkos kirim" value={rp(shipFee)} />
            <Divider />
            <SummaryRow strong label="Total" value={rp(total)} />

            <Button
              className="w-full mt-3 hidden lg:flex font-bold justify-center bg-black text-white hover:bg-neutral-900 border-none cursor-pointer"
              disabled={!summary.count}
              style={{ opacity: summary.count ? 1 : 0.4 }}
              onClick={handlePay}
            >
              BAYAR SEKARANG ({rp(total)})
            </Button>
          </div>
        </section>
      </div>

      {/* Edit Address Modal */}
      {showAddressModal && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4 backdrop-blur-sm animate-fadeIn">
          <div className="w-full max-w-md bg-white rounded-2xl p-6 shadow-2xl flex flex-col gap-4">
            <div className="flex items-center justify-between border-b border-line pb-3">
              <h3 className="t-heading">Ubah Alamat Pengiriman</h3>
              <button
                type="button"
                onClick={() => setShowAddressModal(false)}
                className="w-8 h-8 rounded-full bg-surface flex items-center justify-center hover:bg-neutral-200 cursor-pointer"
              >
                <Icon name="close" size={18} />
              </button>
            </div>

            <form onSubmit={saveAddress} className="flex flex-col gap-3.5">
              <div>
                <label className="t-caption text-ink2 block mb-1">Nama Penerima</label>
                <Field
                  value={editForm.name}
                  onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                  placeholder="Nama penerima"
                  required
                />
              </div>

              <div>
                <label className="t-caption text-ink2 block mb-1">Nomor Telepon</label>
                <Field
                  value={editForm.phone}
                  onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })}
                  placeholder="+62 8..."
                  required
                />
              </div>

              <div>
                <label className="t-caption text-ink2 block mb-1">Alamat Lengkap</label>
                <textarea
                  rows={3}
                  value={editForm.address}
                  onChange={(e) => setEditForm({ ...editForm, address: e.target.value })}
                  placeholder="Alamat lengkap tujuan pengiriman"
                  required
                  className="w-full p-3.5 rounded-xl border border-line text-sm outline-none focus:border-ink resize-none"
                />
              </div>

              <div className="flex gap-2.5 pt-2">
                <Button kind="secondary" className="flex-1" onClick={() => setShowAddressModal(false)}>
                  BATAL
                </Button>
                <Button type="submit" className="flex-1">
                  SIMPAN
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Dummy QRIS Payment Modal */}
      {showQrisModal && (
        <div className="fixed inset-0 z-50 bg-black/65 flex items-center justify-center p-4 backdrop-blur-sm animate-fadeIn">
          <div className="relative w-full max-w-sm bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col">
            {/* Red geometric QRIS accent on left */}
            <div
              className="absolute left-0 top-24 w-10 h-32 bg-[#E50012] pointer-events-none"
              style={{ clipPath: 'polygon(0 0, 100% 50%, 0 100%)' }}
            />
            {/* Red geometric QRIS accent bottom-right */}
            <div
              className="absolute right-0 bottom-20 w-24 h-20 bg-[#E50012] pointer-events-none opacity-90"
              style={{ clipPath: 'polygon(100% 0, 100% 100%, 0 100%)' }}
            />

            {/* Header: QRIS & GPN */}
            <div className="relative z-10 px-5 pt-4 pb-2 flex items-center justify-between border-b border-line/60">
              <div className="flex items-center gap-2">
                <span className="font-black text-base tracking-tight text-ink">QRIS</span>
                <span className="text-[9px] leading-tight text-muted font-medium">
                  QR Code Standar<br />Pembayaran Nasional
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded bg-red-50 text-[#E50012] font-extrabold text-[10px] border border-red-200">
                  GPN
                </span>
                <button
                  type="button"
                  aria-label="Tutup"
                  onClick={() => setShowQrisModal(false)}
                  className="w-7 h-7 rounded-full bg-surface flex items-center justify-center hover:bg-neutral-200 cursor-pointer"
                >
                  <Icon name="close" size={14} />
                </button>
              </div>
            </div>

            {/* Merchant & Dummy QR Content */}
            <div className="relative z-10 px-6 pt-4 pb-5 flex flex-col items-center text-center gap-2.5">
              <div>
                <h3 className="text-sm font-extrabold text-ink">POP MART Indonesia</h3>
                <p className="text-[11px] font-mono text-muted">NMID: ID1020304050607</p>
              </div>

              <div className="px-3 py-1 rounded-full bg-surface text-xs font-bold text-ink">
                Total: {rp(total)}
              </div>

              <div className="my-1 shadow-sm rounded-xl bg-white p-1.5 border border-line">
                <DummyQrisGraphic />
              </div>

              <div className="space-y-0.5">
                <p className="text-xs font-bold tracking-wide text-ink">SATU QRIS UNTUK SEMUA</p>
                <p className="text-[10px] text-muted">
                  Kode QR simulasi (dummy) · Tidak dapat dipindai
                </p>
              </div>

              <Button
                className="w-full mt-2 bg-black text-white hover:bg-neutral-900 border-none font-bold cursor-pointer"
                onClick={completePayment}
              >
                PEMBAYARAN SELESAI
              </Button>
            </div>
          </div>
        </div>
      )}
    </Screen>
  )
}
