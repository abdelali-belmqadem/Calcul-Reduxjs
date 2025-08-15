import { createSlice } from "@reduxjs/toolkit";



export const calculeSlice = createSlice({

    name : 'calculer' ,

   initialState : { Resulti : 0},

    reducers: {
        sum : (curont , action)=>{ 
            const {N1 ,N2} = action.payload;
            const res = Number(N1) + Number(N2);
            curont.Resulti=res;
        },
        sub : (curont , action)=>{ 
            const {N1 ,N2} = action.payload;
            const res = Number(N1) - Number(N2);
            curont.Resulti=res;
        },

         div : (curont , action)=>{ 
            const {N1 ,N2} = action.payload;
            const res = Number(N1) / Number(N2);
            curont.Resulti=res;
        },

         mul : (curont , action)=>{ 
            const {N1 ,N2} = action.payload;
            const res = Number(N1) * Number(N2);
            curont.Resulti=res;
        }

   

    }



})

export const {sum , sub , mul , div} = calculeSlice.actions

export default calculeSlice.reducer