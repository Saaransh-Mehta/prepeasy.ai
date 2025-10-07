import { Input } from '@/components/ui/input'
import React,{forwardRef} from 'react'

const CustomInput = forwardRef<HTMLInputElement, React.ComponentProps<typeof Input>>((props, ref) => {
  return (
    <Input ref={ref} {...props}/>
  )
})

export default CustomInput
