import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    products: [],
    totalQuantity: 0,
    totalPrice: 0
}

const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        addToCart(state, action) {
            const newItem = action.payload;
            const itemIndex = state.products.find((item) => item.id === newItem.id);

            if (itemIndex) {
                // প্রোডাক্ট আগে থাকলে সংখ্যা বাড়াও এবং নতুন দাম যোগ করো
                itemIndex.quantity++;
                itemIndex.totalPrice += parseFloat(newItem.price); 
            } else {
                // নতুন প্রোডাক্ট অ্যাড করার সময় দামটিকে Number এ কনভার্ট করা হচ্ছে
                state.products.push({
                    id: newItem.id,
                    name: newItem.name,
                    price: parseFloat(newItem.price), // <--- এখানে Change করা হয়েছে
                    quantity: 1,
                    totalPrice: parseFloat(newItem.price), // <--- এখানে Change করা হয়েছে
                    image: newItem.image
                });
            }
            // টোটাল প্রাইস আপডেট
            state.totalPrice += parseFloat(newItem.price);
            state.totalQuantity++;
        },
        
        removeFromCart(state, action) {
            const id = action.payload;
            const findItem = state.products.find((item) => item.id === id);
            if (findItem) {
                state.totalPrice -= findItem.totalPrice;
                state.totalQuantity -= findItem.quantity;
                state.products = state.products.filter((item) => item.id !== id);
            }
        },

        increaseQuantity(state, action) {
            const id = action.payload;
            const findItem = state.products.find((item) => item.id === id);
            if (findItem) {
                findItem.quantity++;
                findItem.totalPrice += findItem.price; // এখানে এখন price টি Number, তাই সমস্যা হবে না
                state.totalQuantity++;
                state.totalPrice += findItem.price;
            }
        },

        decreaseQuantity(state, action) {
            const id = action.payload;
            const findItem = state.products.find((item) => item.id === id);
            if (findItem && findItem.quantity > 1) {
                findItem.quantity--;
                findItem.totalPrice -= findItem.price;
                state.totalQuantity--;
                state.totalPrice -= findItem.price;
            }
        }
    },
});

export const { addToCart, removeFromCart, increaseQuantity, decreaseQuantity } = cartSlice.actions;
export default cartSlice.reducer;