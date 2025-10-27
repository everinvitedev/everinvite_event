import { primaryColors } from '@/themes/_muiPalette'
import CopyIcon2 from '@/ui/Icons/CopyIcon2'
import styled from '@emotion/styled'
import { Button } from '@mui/material'
import { Box } from '@mui/system'
import React from 'react'

export const CopyBtn2Wrapper = styled(Box)`
button{
    width: 48px;
    height: 47px;
    min-width: 0;   
    background-color: ${primaryColors.primary2};
    border-radius: 8px;
}
`

const CopyBtn2 = () => {
  return (
    <CopyBtn2Wrapper>
        <Button>
            <CopyIcon2/>
        </Button>
    </CopyBtn2Wrapper>
  )
}

export default CopyBtn2
