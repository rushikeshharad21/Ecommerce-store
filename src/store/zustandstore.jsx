import {create} from "zustand"

const zustandstore=create((set,get)=>{
    return{
        count:0,
        desc:[],
        nk:"",
        increment:()=>{
            set((state)=>{
                return({
                count:state.count+1
                }
                )
            }
                //it merge the current state with the existing state properly//
        )
        },
        givename:()=>{
            const {nk}=get().
            set({
                nk:"rushikesh"
            })
        },
        Info:(data)=>{
            const {desc}=get()
            set({
                desc:data
            })

        }
    }
})
export default zustandstore