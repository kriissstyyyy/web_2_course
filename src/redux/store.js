import { createStore } from 'redux';
import cartReducer from './reducers/cartReducer';

const STORAGE_KEY = 'skyfleet_cart';

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return undefined;
    const parsed = JSON.parse(raw);
    if (parsed && Array.isArray(parsed.items)) {
      return parsed;
    }
    return undefined;
  } catch (e) {
    return undefined;
  }
}

function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {}
}

const persisted = loadState();

const store = createStore(cartReducer, persisted);

store.subscribe(() => {
  saveState(store.getState());
});

export default store;
