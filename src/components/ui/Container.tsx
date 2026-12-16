import { Container as ChakraContainer, type ContainerProps } from '@chakra-ui/react'
import type { ReactNode } from 'react'

export function Container({ children, ...props }: ContainerProps & { children: ReactNode }) {
  return <ChakraContainer maxW="7xl" px={{ base: '5', md: '8', lg: '10' }} {...props}>{children}</ChakraContainer>
}
