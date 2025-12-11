"use client";

import { createContext, useReducer, useContext } from "react";

export type Tx = {
  id: string;
  date: string;
  merchant: string;
  amount: number;
  currency?: string;
  category?: string;
  aiConfidence?: number;
};

type State = {
  transactions: Tx[];
};

type Action =
  | {
      type: "add";
      payload: Tx;
    }
  | {
      type: "addMany";
      payload: Tx[];
    }
  | {
      type: "clear";
    };

const initialState = { transactions: [] };

const reducer = (state: State, action: Action) => {
  switch (action.type) {
    case "add":
      return { transactions: [...state.transactions, action.payload] };
    case "addMany":
      return { transactions: [...state.transactions, ...action.payload] };
    case "clear":
      return { transactions: [] };
    default:
      return state;
  }
};

const TxContext = createContext<any>(null);

export const TransactionsProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <TxContext.Provider value={{ state, dispatch }}>
      {children}
    </TxContext.Provider>
  );
};

export const useTransactions = () => useContext(TxContext);
