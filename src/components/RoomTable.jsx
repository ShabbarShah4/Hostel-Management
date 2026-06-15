export default function RoomTable({ rooms }) {
  return (
    <div className="overflow-x-auto bg-slate-900/70 rounded-2xl">
      <table className="w-full text-white">
        <thead>
          <tr className="border-b border-slate-700">
            <th className="p-4">Room</th>
            <th>Capacity</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {rooms.map((room) => (
            <tr
              key={room.id}
              className="text-center border-b border-slate-800"
            >
              <td className="p-4">
                {room.number}
              </td>
              <td>{room.capacity}</td>
              <td>{room.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}