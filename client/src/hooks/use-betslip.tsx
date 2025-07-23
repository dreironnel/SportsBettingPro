import { create } from 'zustand';
import { BetslipState, BetslipSelection } from '@/lib/types';

interface BetslipStore extends BetslipState {
  addSelection: (selection: BetslipSelection) => void;
  removeSelection: (id: number) => void;
  clearSelections: () => void;
  setStake: (stake: number) => void;
  setIsOpen: (isOpen: boolean) => void;
  calculateTotals: () => void;
}

export const useBetslip = create<BetslipStore>((set, get) => ({
  selections: [],
  stake: 0,
  totalOdds: 0,
  potentialWin: 0,
  isOpen: false,

  addSelection: (selection: BetslipSelection) => {
    const state = get();
    const existingIndex = state.selections.findIndex(s => s.matchId === selection.matchId);
    
    let newSelections;
    if (existingIndex >= 0) {
      // Replace existing selection for same match
      newSelections = [...state.selections];
      newSelections[existingIndex] = selection;
    } else {
      // Add new selection
      newSelections = [...state.selections, selection];
    }
    
    set({ selections: newSelections });
    get().calculateTotals();
    get().setIsOpen(true);
  },

  removeSelection: (id: number) => {
    const state = get();
    const newSelections = state.selections.filter(s => s.id !== id);
    set({ selections: newSelections });
    get().calculateTotals();
  },

  clearSelections: () => {
    set({ selections: [], stake: 0, totalOdds: 0, potentialWin: 0 });
  },

  setStake: (stake: number) => {
    set({ stake });
    get().calculateTotals();
  },

  setIsOpen: (isOpen: boolean) => {
    set({ isOpen });
  },

  calculateTotals: () => {
    const state = get();
    if (state.selections.length === 0) {
      set({ totalOdds: 0, potentialWin: 0 });
      return;
    }

    const totalOdds = state.selections.reduce((total, selection) => total * selection.odds, 1);
    const potentialWin = totalOdds * state.stake;
    
    set({ totalOdds: parseFloat(totalOdds.toFixed(2)), potentialWin: parseFloat(potentialWin.toFixed(2)) });
  },
}));
