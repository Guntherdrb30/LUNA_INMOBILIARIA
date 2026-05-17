
export function ReceiptBreakdown() {
  return (
    <div className="rounded-[28px] border border-silver bg-white p-6 shadow-sm">
      <p className="text-sm text-muted">Desglose de recibo</p>
      <div className="mt-4 grid gap-3">
        <div className="flex justify-between"><span>Subtotal</span><span>$120</span></div>
        <div className="flex justify-between"><span>Comisión</span><span>$18</span></div>
        <div className="flex justify-between font-semibold"><span>Total</span><span>$138</span></div>
      </div>
    </div>
  )
}
