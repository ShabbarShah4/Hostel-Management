export default function StudentTable({
  students,
}) {
  return (
    <div className="overflow-x-auto bg-slate-900/70 rounded-2xl">
      <table className="w-full text-white">
        <thead>
          <tr className="border-b border-slate-700">
            <th className="p-4">ID</th>
            <th>Name</th>
            <th>Room</th>
            <th>Contact</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {students.map((student) => (
            <tr
              key={student.id}
              className="text-center border-b border-slate-800"
            >
              <td className="p-4">{student.id}</td>
              <td>{student.name}</td>
              <td>{student.room}</td>
              <td>{student.contact}</td>
              <td>{student.feeStatus}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}