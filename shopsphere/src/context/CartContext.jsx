import { createContext,useContext,useEffect,useReducer } from "react";

const CartContext=createContext();

const intialState=JSON.parse(localStorage.getItem("cart")||"[]");

function cartReducer(state,action)
{
    switch (action.type){

        case "ADD_TO_CART":{
            const existingItem=state.find(
                (i)=>i.id===action.payload.id
            );
            if(existingItem){
                return state.map((i)=>
                    i.id===action.payload.id?{
                        ...i,
                        quantity:Math.min(i.quantity+action.payload.quantity,i.stock)
                    }:i
                )
            }
            return [...state,{
                ...action.payload,
                quantity:Math.min(action.payload.quantity,action.payload.stock)
            }]
        }
        case "INCREASE_QUANTITY":{
            return state.map((i)=>
                i.id===action.payload?{
                    ...i,
                    quantity:Math.min(i.quantity+1,i.stock)
                }:i
            )
        }
        case "DECREASE_QUANTITY":{
            return state.map((i)=>
                i.id===action.payload?{
                    ...i,
                    quantity:Math.max(1,i.quantity-1)
                }:i
            )
        }
        case "REMOVE_FROM_CART":{
            return state.filter((i)=>i.id!==action.payload)
        }

        case "CLEAR_CART":{
            return [];
        }

        default:
            return state;
    }
}
export function CartProvider({children})
{
    const [cart,dispatch]=useReducer(cartReducer,intialState);
    
    useEffect(()=>{
        localStorage.setItem("cart",JSON.stringify(cart));

    },[cart])
    const addToCart=(product,quantity=1)=>{
        dispatch({
            type:"ADD_TO_CART",
            payload:{
                ...product,
                quantity
            }
        })
    }
    const increaseQuantity=(id)=>{
        dispatch({
            type:"INCREASE_QUANTITY",
            payload:id
        });
    }
        const decreaseQuantity = (id) => {

        dispatch({
            type: "DECREASE_QUANTITY",
            payload: id
        });

    };

    const removeFromCart = (id) => {

        dispatch({
            type: "REMOVE_FROM_CART",
            payload: id
        });

    };
    const clearCart=()=>{
        dispatch({
            type:"CLEAR_CART"
        })
    }
    const cartCount=cart.reduce((sum,i)=>sum+i.quantity,0);
    const cartTotal = cart.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    return (
        <CartContext.Provider
            value={{
                cart,
                cartCount,
                cartTotal,
                addToCart,
                increaseQuantity,
                decreaseQuantity,
                removeFromCart,
                clearCart
            }}>
                {children}
            </CartContext.Provider>
    );
}

export function useCart()
{
    const context=useContext(CartContext);
    if(!context)
    {
        throw new Error(
            "useCart must be use inside CartProvider"
        );
    }
    return context;
}