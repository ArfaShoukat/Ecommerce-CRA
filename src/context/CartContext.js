import React, { createContext, useContext, useReducer, useEffect } from "react";

const CartStateContext = createContext();
const CartDispatchContext = createContext();

const initialState = JSON.parse(localStorage.getItem("cart")) || [];

function cartReducer(state, action) {
    switch (action.type) {
        case "ADD_ITEM": {
            const existing = state.find(item => item.id === action.payload.id);
            if (existing) {
                return state.map(item =>
                    item.id === action.payload.id
                        ? { ...item, qty: item.qty + 1 }
                        : item
                );
            }
            return [...state, { ...action.payload, qty: 1 }];
        }

        case "REMOVE_ITEM":
            return state.filter(item => item.id !== action.payload);

        case "SET_QTY":
            return state.map(item =>
                item.id === action.payload.id
                    ? { ...item, qty: Math.max(1, action.payload.qty) }
                    : item
            );

        case "CLEAR_CART":
            return [];

        default:
            return state;
    }
}

export function CartProvider({ children }) {
    const [state, dispatch] = useReducer(cartReducer, initialState);

    // Save cart to localStorage whenever it changes
    useEffect(() => {
        localStorage.setItem("cart", JSON.stringify(state));
    }, [state]);

    return (
        <CartDispatchContext.Provider value={dispatch}>
            <CartStateContext.Provider value={state}>
                {children}
            </CartStateContext.Provider>
        </CartDispatchContext.Provider>
    );
}

export function useCart() {
    return useContext(CartStateContext);
}

export function useDispatchCart() {
    return useContext(CartDispatchContext);
}
