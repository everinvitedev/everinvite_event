import { MyFavouriteCardStyled } from '@/styles/StyledComponents/MyFavouriteCardStyled'
import { Skeleton } from '@mui/material'
import React from 'react'

const FavouriteCardSkeleton = () => {
  return (
    <MyFavouriteCardStyled>
        <Skeleton variant='rounded'/>
        <Skeleton variant='text'/>
        <Skeleton variant='text'/>
    </MyFavouriteCardStyled>
  )
}

export default FavouriteCardSkeleton
