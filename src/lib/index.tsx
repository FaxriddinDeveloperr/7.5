import { configureStore } from "@reduxjs/toolkit";
import teacher from "./features/teacherControl";

const store = configureStore({
    reducer: {
        teacher
    },
});

export default store;

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export type AppStore = typeof store;