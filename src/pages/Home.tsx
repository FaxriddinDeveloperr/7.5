import React, { memo, useState } from "react";
import type { ITeacherType } from "../types";
import {teacherCreate} from "../lib/features/teacherControl";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../lib";
import { useNavigate } from "react-router-dom";

const initialState: ITeacherType = {
  id: "",
  name: "",
  age: "",
  address: "",
  salary: "",
  phone: "",
}

const Home = () => {
  const data = useSelector((state: RootState) => state.teacher.value);
  const [formData, setFormData] = useState<ITeacherType>(initialState);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const {name, value} = e.target;
    setFormData((prev: ITeacherType) => ({
      ...prev,
      [name]: value,
    }));
  };

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

  const lastId = data.length > 0 ? data[data.length - 1]?.id ?? 0 : 0;
  const newTeacher = {
    ...formData,
    id: Number(lastId) + 1,
  };
  dispatch(teacherCreate(newTeacher));
  setFormData(initialState);
  navigate("/about")

  }
  return (
    <form onSubmit={handleSubmit} className="bg-white shadow-2xl rounded-xl px-8 py-10 w-full max-w-xl mx-auto space-y-6 mt-12">
      <h2 className="text-3xl font-bold text-center text-indigo-600">
        O'qituvchi qo'shish
      </h2>

      <div className="space-y-4">
        <input value={formData.name} onChange={handleChange}
          name="name"
          type="text"
          placeholder="Ism"
          required
          className="w-full border-b-2 border-gray-300 focus:border-indigo-500 outline-none py-2 text-gray-800 placeholder:text-gray-400"
        />
        <input value={formData.age} onChange={handleChange}
          name="age"
          type="number"
          placeholder="Yosh"
          required
          className="w-full border-b-2 border-gray-300 focus:border-indigo-500 outline-none py-2 text-gray-800 placeholder:text-gray-400"
        />
        <input value={formData.address} onChange={handleChange}
          name="address"
          type="text"
          placeholder="Manzil"
          required
          className="w-full border-b-2 border-gray-300 focus:border-indigo-500 outline-none py-2 text-gray-800 placeholder:text-gray-400"
        />
        <input value={formData.salary} onChange={handleChange}
          name="salary"
          type="number"
          placeholder="Maosh"
          required
          className="w-full border-b-2 border-gray-300 focus:border-indigo-500 outline-none py-2 text-gray-800 placeholder:text-gray-400"
        />
        <input value={formData.phone} onChange={handleChange}
          name="phone"
          type="text"
          placeholder="Telefon"
          required
          className="w-full border-b-2 border-gray-300 focus:border-indigo-500 outline-none py-2 text-gray-800 placeholder:text-gray-400"
        />
      </div>

      <button
        type="submit"
        className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-full font-semibold transition duration-300"
      >
        Saqlash
      </button>
    </form>
  );
};

export default memo(Home);
