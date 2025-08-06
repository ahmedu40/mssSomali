import { configureStore } from "@reduxjs/toolkit";
import modelReducer from "./Components/modal/features/modelslice"
import Comppetitor from "./Components/Competitor/Comppetitor";
import competitoReducers from "./Components/modal/features/competitors/competitorsSlice";

export const store = configureStore({

    reducer:{

      modal: modelReducer,
      competitor: competitoReducers,
    }
})