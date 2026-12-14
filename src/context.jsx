import { createContext, useContext } from 'react';

// ready  -> true once the intro preloader has finished (animations wait for it)
// lenis  -> smooth scroll instance (can be null)
export const AppContext = createContext({ ready: true, lenis: null });
export const useApp = () => useContext(AppContext);
