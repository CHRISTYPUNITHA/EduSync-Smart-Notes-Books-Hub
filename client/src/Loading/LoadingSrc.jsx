import React from 'react'
import CircularProgress from "@mui/material/CircularProgress";
const LoadingSrc = () => {
  return (
    <div className='flex justify-center items-center mt-[150px] space-x-3'><CircularProgress size={25}/><span className='text-lg font-medium'>waiting for data...</span></div>
  )
}

export default LoadingSrc