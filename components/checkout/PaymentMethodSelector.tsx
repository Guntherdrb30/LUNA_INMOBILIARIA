
export function PaymentMethodSelector() {
  return (
    <div className="rounded-3xl border border-silver bg-white p-4">
      <label className="text-sm font-medium">Método de pago</label>
      <div className="mt-3 space-y-3">
        <button className="w-full rounded-3xl border border-silver px-4 py-3 text-left">Tarjeta de crédito</button>
        <button className="w-full rounded-3xl border border-silver px-4 py-3 text-left">Transferencia</button>
      </div>
    </div>
  )
}
