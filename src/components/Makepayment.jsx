// import axios from 'axios'
// import React, { useState } from 'react'
// import { useLocation } from 'react-router-dom'

// const Makepayment = () => {
//     // destructure the state product that has been sent/passed to this component
//     const{product}=useLocation().state ||{}
//     const[phone,setPhone]=useState("")
//     const[message,setMessage]=useState("")
//     const[error,setError]=useState("")
//     const img_url="https://maryanne.alwaysdata.net/static/images/"
//     const location=useLocation()
//     const product=location.state?.product
//     const cart=location.state?.cart
//     const total=cart? cart.reduce((sum,item)=>sum+Number(item.product_cost),0):Number(product? product.product_cost||0)

//     const submit=async(e)=>{
//         e.preventDefault()
//         setError("")
//         setMessage("Please wait as we process your payment...")
//         try {
//             const data=new FormData()
//             data.append("phone",phone)
//             data.append("amount",total)

//             const response=await axios.post("https://maryanne.alwaysdata.net/api/mpesa_payment",data)
//             setMessage(response.data.message)
            
//         } catch (error) {
//             setMessage("")
//             setError(error.message)
            
//         }
//     }

//   return (
//     <div className='row justify-content-center mt-5'>
//         <h1 className='text-success text-center'>Lipa na M-pesa</h1>
//         <h5 className='text-success'>{message}</h5>
//         <h5 className='text-danger'>{error}</h5>
//         <div className='col-md-6 text-center'>
//             <div className='card shadow p-3'>
//                 <img src={img_url+product.product_photo} alt="" className='product_img'/>
//                 <div className='card-body'>
//                     <h5 className='text-light'>Product name:{product.product_name}</h5>
//                     <p className='text-light'>Description:{product.product_description}</p>
//                     <p className='text-success'>Cost: {product.product_cost}</p>

//                     <form onSubmit={submit}>
//                         <p>Phone that will make payment</p>
//                         <input type="tel"placeholder='254...' className='form-control' value={phone} required onChange={(e)=>setPhone(e.target.value)} /> <br />

//                         <button type='submit' className='btn btn-success'>Pay Now</button>
//                     </form>

//                 </div>

//             </div>

//         </div>

//     </div>
//   )
// }

// export default Makepayment
import axios from 'axios'
import React, { useState } from 'react'
import { useLocation } from 'react-router-dom'

const Makepayment = () => {
    const location = useLocation()

    // get data once
    const product = location.state?.product
    const cart = location.state?.cart

    const [phone, setPhone] = useState("")
    const [message, setMessage] = useState("")
    const [error, setError] = useState("")

    const img_url = "https://maryanne.alwaysdata.net/static/images/"

    const total = cart
        ? cart.reduce((sum, item) => sum + Number(item.product_cost), 0)
        : Number(product?.product_cost || 0)

    const submit = async (e) => {
        e.preventDefault()
        setError("")
        setMessage("Please wait as we process your payment...")

        try {
            const data = new FormData()
            data.append("phone", phone)
            data.append("amount", total)

            const response = await axios.post(
                "https://maryanne.alwaysdata.net/api/mpesa_payment",
                data
            )

            setMessage(response.data.message)

        } catch (error) {
            setMessage("")
            setError(error.message)
        }
    }

    return (
        <div className='row justify-content-center mt-5'>
            <h1 className='text-success text-center'>Lipa na M-pesa</h1>
            <h5 className='text-success'>{message}</h5>
            <h5 className='text-danger'>{error}</h5>

            <div className='col-md-6 text-center'>
                <div className='card shadow p-3'>
                    <img
                        src={img_url + product?.product_photo}
                        alt=""
                        className='product_img'
                    />

                    <div className='card-body'>
                        <h5 className='text-light'>
                            Product name: {product?.product_name}
                        </h5>

                        <p className='text-light'>
                            Description: {product?.product_description}
                        </p>

                        <p className='text-success'>
                            Cost: {product?.product_cost}
                        </p>

                        <form onSubmit={submit}>
                            <p className='text-light'>Phone that will make payment</p>
                            <input
                                type="tel"
                                placeholder='254...'
                                className='form-control'
                                value={phone}
                                required
                                onChange={(e) => setPhone(e.target.value)}
                            />
                            <br />

                            <button type='submit' className='btn btn-success'>
                                Pay Now
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Makepayment