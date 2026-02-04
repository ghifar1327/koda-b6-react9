import { combineReducers } from "@reduxjs/toolkit";
import formSurvey from "./formSurvey";

const reducer = combineReducers({
    survey : formSurvey
}) 

export default reducer