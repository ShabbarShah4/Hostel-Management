export default function FeeTable({ fees }) {
  return (
    <div className="overflow-x-auto bg-slate-900/70 rounded-2xl">
      <table className="w-full text-white">
        <thead>
          <tr className="border-b border-slate-700">
            <th className="p-4">Student</th>
            <th>Amount</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {fees.map((fee) => (
            <tr
              key={fee.id}
              className="text-center border-b border-slate-800"
            >
              <td className="p-4">
                {fee.student}
              </td>
              <td>Rs. {fee.amount}</td>
              <td>{fee.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}