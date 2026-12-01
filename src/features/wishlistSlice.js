import { createSlice } from "@reduxjs/toolkit";

const wishlistSlice=createSlice({
    name:'wishlist',
    initialState:JSON.parse(
        localStorage.getItem(
            "wishlist"
        )
    ) || [],
    reducers:{
        addwishlist:(state,action)=>{
            state.push(action.payload);
            alert('add to wishlist');
            localStorage.setItem(
                "wishlist",
                JSON.stringify(state)
            );

        },
        removeWishlist:(state,action)=>{
            const updated =
                state.filter(
                product =>
                product.id !==
                action.payload
                );

                localStorage.setItem(
                "wishlist",
                JSON.stringify(updated)
                );

 return updated;

        }
    }

})

export const{addwishlist,removeWishlist}=wishlistSlice.actions
export default wishlistSlice.reducer