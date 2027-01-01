import React, { useState } from 'react'
import { useLocation, useParams, useSearchParams } from 'react-router-dom';

const UpdateCartData = () => {

    let { id } = useParams();
    let { state } = useLocation();
    console.log(state); 

  return (

    <div>UpdateCartData</div>
  )
}

export default UpdateCartData;