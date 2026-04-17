import { combineReducers, configureStore } from '@reduxjs/toolkit';
import { authReducer } from './authReducer';
import { gadgetReducer } from './gadgetReducer';

const reducer = combineReducers({
    auth: authReducer,
    gadgets: gadgetReducer
});

export const store = configureStore({reducer: reducer});

export type AppState = ReturnType<typeof store.getState>; //read from the store
export type AppDispatch = typeof store.dispatch; //dispatch an action to the store