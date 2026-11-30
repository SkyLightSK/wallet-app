export function NoPaymentDue() {
  return (
    <div className="bg-white rounded-xl p-4 shadow-sm h-full relative">
      <div>
        <h2 className="text-[13px] font-medium text-gray-900">No Payment Due</h2>
        <p className="text-[13px] text-gray-400">You've paid your September balance.</p>
      </div>
      <div className="absolute bottom-4 right-4 w-[64px] h-[64px] bg-[#F5F5F5] rounded-full flex items-center justify-center">
        <span className="text-black text-3xl font-bold">✓</span>
      </div>
    </div>
  );
} 