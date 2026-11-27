import { combineReducers, configureStore } from '@reduxjs/toolkit';
import { api } from '../service/baseApi';
import { setupListeners } from '@reduxjs/toolkit/query';
import quizReducer from '../quizSlice';


const rootReducer = combineReducers({
    [api.reducerPath] : api.reducer,
    quiz : quizReducer
})

export const store = configureStore({
    reducer : rootReducer,
    middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(api.middleware)
});

setupListeners(store.dispatch)

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
