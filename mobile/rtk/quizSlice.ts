import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface Country {
  name: string;
  code: string;
  emoji: string;
}

export interface QuizState {
  countries: Country[];
  current: Country | null;
}

const initialState: QuizState = {
  countries: [],
  current: null,
};

const quizSlice = createSlice({
  name: 'quiz',
  initialState,
  reducers: {
    setCountries: (state, action: PayloadAction<Country[]>) => {
      state.countries = action.payload;
    },
    setCurrent: (state, action: PayloadAction<Country>) => {
      state.current = action.payload;
    },
  },
});


export const { setCountries, setCurrent } = quizSlice.actions;
export default quizSlice.reducer;