import { combineReducers } from '@reduxjs/toolkit';
import { baseApi } from '../api/baseApi.js';
import authSlice from './slices/authSlice.js';
import toastSlice from './slices/toastSlice.js';
import uiSlice from './slices/uiSlice.js';

const rootReducer = combineReducers({
    // API slice
    [baseApi.reducerPath]: baseApi.reducer,

    // Feature slices
    auth: authSlice,
    ui: uiSlice,
    toast: toastSlice,
});

export default rootReducer;
