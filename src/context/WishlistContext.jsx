import React, { createContext, useContext, useReducer } from 'react';

export const WishlistContext = createContext();

const wishlistReducer = (state, action) => {
    let newState;
    switch (action.type) {
        case 'ADD_TO_WISHLIST': {
            const exists = state.items.find(item => item.id === action.payload.id);
            if (exists) return state;
            newState = {
                ...state,
                items: [...state.items, action.payload]
            };
            break;
        }

        case 'REMOVE_FROM_WISHLIST': {
            newState = {
                ...state,
                items: state.items.filter(item => item.id !== action.payload)
            };
            break;
        }

        case 'TOGGLE_WISHLIST': {
            const exists = state.items.find(item => item.id === action.payload.id);
            if (exists) {
                newState = {
                    ...state,
                    items: state.items.filter(item => item.id !== action.payload.id)
                };
            } else {
                newState = {
                    ...state,
                    items: [...state.items, action.payload]
                };
            }
            break;
        }

        case 'CLEAR_WISHLIST':
            newState = { items: [] };
            break;

        default:
            return state;
    }

    // Persist to local storage
    localStorage.setItem('wishlist', JSON.stringify(newState.items));
    return newState;
};

export const WishlistProvider = ({ children }) => {
    // Initialize from local storage
    const initWishlist = () => {
        const saved = localStorage.getItem('wishlist');
        return { items: saved ? JSON.parse(saved) : [] };
    };

    const [state, dispatch] = useReducer(wishlistReducer, { items: [] }, initWishlist);

    const addToWishlist = (product) => {
        dispatch({ type: 'ADD_TO_WISHLIST', payload: product });
    };

    const removeFromWishlist = (productId) => {
        dispatch({ type: 'REMOVE_FROM_WISHLIST', payload: productId });
    };

    const toggleWishlist = (product) => {
        dispatch({ type: 'TOGGLE_WISHLIST', payload: product });
    };

    const isInWishlist = (productId) => {
        return state.items.some(item => item.id === productId);
    };

    const clearWishlist = () => {
        dispatch({ type: 'CLEAR_WISHLIST' });
    };

    return (
        <WishlistContext.Provider
            value={{
                ...state,
                addToWishlist,
                removeFromWishlist,
                toggleWishlist,
                isInWishlist,
                clearWishlist
            }}
        >
            {children}
        </WishlistContext.Provider>
    );
};

export const useWishlist = () => {
    const context = useContext(WishlistContext);
    if (!context) {
        throw new Error('useWishlist must be used within a WishlistProvider');
    }
    return context;
};
