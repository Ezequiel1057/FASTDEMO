import React, { createContext, useState } from 'react';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  // Adiciona um item ao carrinho
  const addToCart = (produto) => {
    setCart((prevCart) => {
      // Se o produto já estiver no carrinho só apenas ignora
      const itemExistente = prevCart.find((item) => item.id === produto.id);
      if (itemExistente) return prevCart;

      return [...prevCart, produto];
    });
  };

  // Remove um item do carrinho
  const removeFromCart = (id) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  // Limpa o carrinho completamente
  const clearCart = () => {
    setCart([]);
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, clearCart }}>
      {children}
    </CartContext.Provider>
  );
};
