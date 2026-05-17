
export function PaymentCurrencySelector() {
  return (
    <div className="rounded-3xl border border-silver bg-white p-4">
      <label className="text-sm font-medium">Moneda</label>
      <select className="mt-2 w-full rounded-3xl border border-silver bg-surface px-4 py-3">
        <option>USD</option>
        <option>Bs</option>
      </select>
    </div>
  )
}
