import { createSlice } from "@reduxjs/toolkit";
import competitors from "../..//../../assets/competitors.json"
import js from "@eslint/js";
const initialState = {

    competitors: JSON.parse(localStorage.getItem('competitors'))||competitors,
    currentCompetitor: null,
    voteCount: 0
}

const competitosSlice = createSlice({

    name:'competitor',
    initialState,
    reducers : {

        setCurrentCompetitor : (state, action) => {

            state.currentCompetitor =  action.payload;

        },

        increaseVote: (state) => {
            state.voteCount = state.voteCount + 1;
        },

          decreaseVote: (state) => {
            state.voteCount = state.voteCount - 1;
        },

      addVoteToCompetitor: (state, action) => {
  const compIndex = state.competitors.findIndex(
    comp => comp.Id === action.payload
  );

  if (compIndex !== -1) {
    const existing = Number(state.competitors[compIndex].NumberofVotes) || 0;
    const increment = Number(state.voteCount) || 0;
    state.competitors[compIndex].NumberofVotes = (existing + increment).toString();
    window.localStorage.setItem('competitors' , JSON.stringify(state.competitors))
  } else {
    console.warn(`Tartame leh Id ${action.payload} lagama helin state-ka`);
  }
},


        resetState: (state) => {
            state.currentCompetitor = null;
            state.voteCount = 0;
        }
    }
})

export default competitosSlice.reducer;
export const {setCurrentCompetitor,decreaseVote,increaseVote,addVoteToCompetitor,resetState} = competitosSlice.actions;