import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { ITeacherType } from "../../types";

interface teacherControlSlice {
    value: ITeacherType[];
}

const initialState: teacherControlSlice = {
    value: [],
};

export const teacherControlSlice = createSlice({
    name: "teacher",
    initialState,
    reducers: {
        teacherCreate: (state, actions: PayloadAction<ITeacherType>) => {
            state.value.push(actions.payload);
        },
        teacherDelete: (state, actions: PayloadAction<number | string>) => {
            state.value = state.value.filter((teacher) => teacher.id !== actions.payload);
        },
    }
});

export const {teacherCreate, teacherDelete} = teacherControlSlice.actions;
export default teacherControlSlice.reducer;