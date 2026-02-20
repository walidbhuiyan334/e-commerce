import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    products: [], // পরে এখানে ব্যাকএন্ড থেকে ডাটা আসবে
    searchTerm: '',
    filteredData: []
}

const productSlice = createSlice({
    name: 'product',
    initialState,
    reducers: {
        // প্রোডাক্ট সেট করার জন্য (প্রাথমিক অবস্থায় ডামি ডাটা লোড করতে)
        setProducts(state, action) {
            state.products = action.payload;
            state.filteredData = action.payload; // শুরুতে ফিল্টারড ডাটাও সেইম থাকবে
        },
        // সার্চ করার লজিক
        setSearchTerm(state, action) {
            state.searchTerm = action.payload;
            state.filteredData = state.products.filter(product => 
                product.name.toLowerCase().includes(state.searchTerm.toLowerCase())
            );
        }
    },
});

export const { setProducts, setSearchTerm } = productSlice.actions;
export default productSlice.reducer;