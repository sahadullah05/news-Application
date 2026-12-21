import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { FilterView } from '../types/editorial';

const SAVED_KEY = 'the_daily_saved_ids';
const CURRICULUM_KEY = 'the_daily_curriculum_done';

function loadStringArray(key: string): string[] {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

interface UiState {
  activeView: FilterView;
  savedIds: string[];
  completedSnippetIds: string[];
}

const initialState: UiState = {
  activeView: 'For You',
  savedIds: loadStringArray(SAVED_KEY),
  completedSnippetIds: loadStringArray(CURRICULUM_KEY)
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setActiveView(state, action: PayloadAction<FilterView>) {
      state.activeView = action.payload;
    },
    toggleSavedArticle(state, action: PayloadAction<string>) {
      const id = action.payload;
      if (state.savedIds.includes(id)) {
        state.savedIds = state.savedIds.filter((item) => item !== id);
      } else {
        state.savedIds.push(id);
      }
      try {
        window.localStorage.setItem(SAVED_KEY, JSON.stringify(state.savedIds));
      } catch {
        // Ignore storage errors
      }
    },
    toggleCompletedSnippet(state, action: PayloadAction<string>) {
      const id = action.payload;
      if (state.completedSnippetIds.includes(id)) {
        state.completedSnippetIds = state.completedSnippetIds.filter((item) => item !== id);
      } else {
        state.completedSnippetIds.push(id);
      }
      try {
        window.localStorage.setItem(
          CURRICULUM_KEY,
          JSON.stringify(state.completedSnippetIds)
        );
      } catch {
        // Ignore storage errors
      }
    }
  }
});

export const { setActiveView, toggleSavedArticle, toggleCompletedSnippet } =
  uiSlice.actions;

export default uiSlice.reducer;
