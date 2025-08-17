import { memo } from 'react';
import {teacherDelete} from "../lib/features/teacherControl";
import { useDispatch, useSelector } from 'react-redux';
import type { RootState } from '../lib';

const About = () => {
  const data = useSelector((state: RootState) => state.teacher.value);
  const dispatch = useDispatch();

  return (
    <div className="overflow-x-auto w-full max-w-6xl mx-auto mt-12">
      <table className="min-w-full shadow-xl rounded-2xl overflow-hidden">
        <thead className="bg-gradient-to-r from-indigo-400 to-purple-500 text-white text-sm uppercase">
          <tr>
            <th className="px-6 py-3 text-left">#</th>
            <th className="px-6 py-3 text-left">Ism</th>
            <th className="px-6 py-3 text-left">Yosh</th>
            <th className="px-6 py-3 text-left">Manzil</th>
            <th className="px-6 py-3 text-left">Maosh</th>
            <th className="px-6 py-3 text-left">Telefon</th>
            <th className="px-6 py-3 text-center">Amallar</th>
          </tr>
        </thead>
        <tbody className="bg-white text-gray-700">
          {data.map((teacher) => (
            <tr key={teacher.id} className="hover:shadow-md transition duration-200 border-b">
              <td className="px-6 py-4">{teacher.id}</td>
              <td className="px-6 py-4">{teacher.name}</td>
              <td className="px-6 py-4">{teacher.age}</td>
              <td className="px-6 py-4">{teacher.address}</td>
              <td className="px-6 py-4">{teacher.salary}</td>
              <td className="px-6 py-4">{teacher.phone}</td>
              <td className="px-6 py-4">
                <div className="flex justify-center gap-2">
                  <button
                    className="px-4 py-1 text-sm bg-yellow-300 hover:bg-yellow-400 text-yellow-900 font-medium rounded-full transition"
                  >
                    ✏️ Tahrirlash
                  </button>
                  <button onClick={() => dispatch(teacherDelete(Number(teacher.id)))}
                    className="px-4 py-1 text-sm bg-red-400 hover:bg-red-500 text-white font-medium rounded-full transition"
                  >
                    🗑 O'chirish
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default memo(About);