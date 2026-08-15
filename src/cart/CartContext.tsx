import {
  createContext,
  useContext,
  useMemo,
  useReducer,
  type ReactNode,
} from "react";
import type { CartLine, Product } from "../types";
import { effectivePrice } from "../utils/price";

interface CartState {
  lines: CartLine[];
}

type CartAction =
  | { type: "add"; product: Product }
  | { type: "remove"; productId: string }
  | { type: "setQuantity"; productId: string; quantity: number }
  | { type: "clear" };

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "add": {
      const existing = state.lines.find(
        (line) => line.product.id === action.product.id,
      );
      if (existing) {
        return {
          lines: state.lines.map((line) =>
            line.product.id === action.product.id
              ? { ...line, quantity: line.quantity + 1 }
              : line,
          ),
        };
      }
      return {
        lines: [...state.lines, { product: action.product, quantity: 1 }],
      };
    }
    case "remove":
      return {
        lines: state.lines.filter(
          (line) => line.product.id !== action.productId,
        ),
      };
    case "setQuantity": {
      if (action.quantity <= 0) {
        return {
          lines: state.lines.filter(
            (line) => line.product.id !== action.productId,
          ),
        };
      }
      return {
        lines: state.lines.map((line) =>
          line.product.id === action.productId
            ? { ...line, quantity: action.quantity }
            : line,
        ),
      };
    }
    case "clear":
      return { lines: [] };
    default:
      return state;
  }
}

interface CartContextValue {
  lines: CartLine[];
  itemCount: number;
  subtotal: number;
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  setQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, { lines: [] });

  const value = useMemo<CartContextValue>(() => {
    const itemCount = state.lines.reduce((sum, line) => sum + line.quantity, 0);
    const subtotal = state.lines.reduce(
      (sum, line) => sum + line.quantity * effectivePrice(line.product),
      0,
    );
    return {
      lines: state.lines,
      itemCount,
      subtotal,
      addToCart: (product) => dispatch({ type: "add", product }),
      removeFromCart: (productId) => dispatch({ type: "remove", productId }),
      setQuantity: (productId, quantity) =>
        dispatch({ type: "setQuantity", productId, quantity }),
      clearCart: () => dispatch({ type: "clear" }),
    };
  }, [state]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return ctx;
}
