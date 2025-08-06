import { createSlice } from "@reduxjs/toolkit";
import { info } from "sass";

const initialState = {
    isOpen: false,
  
};

const modelslice = createSlice({

    name:"modal",
    initialState,

    reducers: {
        handleModal: (state) => {
            state.isOpen = !state.isOpen;
        }
    }

})

export default modelslice.reducer;

export const {handleModal} = modelslice.actions;