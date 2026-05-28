import React, { useEffect, useState } from 'react'
import axios from 'axios'

function FetchData() {

  const [products, setProducts] = useState([])

  useEffect(() => {

    axios
      .get('https://fakestoreapi.com/products')

      .then((res) => {
        setProducts(res.data)
      })

      .catch((err) => {
        console.log(err)
      })

  }, [])

  return (
    <div className='container mt-5'>

      <div className='row'>

        {
          products.map((item) => (

            <div
              className='col-md-3 mb-4'
              key={item.id}
            >

              <div className='card h-100 p-3 shadow'>

                <img
                  src={item.image}
                  height='200px'
                />

                <h6>{item.title}</h6>

                <h5>₹ {item.price}</h5>

                <p>{item.category}</p>

              </div>

            </div>

          ))
        }

      </div>

    </div>
  )
}

export default FetchData