import React, { useContext } from 'react'
import './Placeorder.css'
import { StoreContext } from '../../context/storecontext'
const Placeorder = () => {
    const {carttotal,token}=useContext(StoreContext)
  return (
      <form action="" className='placeorder'>
        <div className="placeorderleft">
            <p className='title'>Delivery Info</p>
            <div className="multifields">
                <input type="text" placeholder='First Name'/>
                <input type="text" placeholder='Last name'/>
            </div>
            <input type="text" placeholder='Email address' />
            <input type="text" placeholder='Street' />
            <div className="multifields">
                <input type="text" placeholder='City' />
                <input type="text" placeholder='State' />
            </div>
            <div className="multifields">
                <input type="text" placeholder='Zip Code' />
                <input type="text" placeholder='Country' />
            </div>
            <input type="text" placeholder='Phone' />
        </div>
        <div className="placeorderright">
            <div className="carttotal">
                <h2>Cart Totals</h2>
                <div>
                        <div className="carttotaldetails">
                        <p>Subtotal</p>
                        <p>₹{carttotal}</p>
                    </div>
                    <hr />
                    <div className="carttotaldetails">
                        <p>Delivery Fee</p>
                        <p>₹{carttotal===0?0:5}</p>
                    </div>
                    <hr />
                    <div className="carttotaldetails">
                        <b>Subtotal</b>
                        <b>₹{carttotal===0?0:5+carttotal}</b>
                    </div>
                </div>
                <button >PROCEED TO PAYMENT</button>
            </div>
        </div>
      </form>
  )
}

export default Placeorder
