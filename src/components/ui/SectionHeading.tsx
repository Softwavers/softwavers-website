import { Box, Heading, Text } from '@chakra-ui/react'
import type { ReactNode } from 'react'

type SectionHeadingProps = {
  eyebrow?: string
  title: ReactNode
  description?: ReactNode
  centered?: boolean
}

export function SectionHeading({ eyebrow, title, description, centered = false }: SectionHeadingProps) {
  return (
    <Box textAlign={centered ? 'center' : 'left'} maxW={centered ? '3xl' : '2xl'} mx={centered ? 'auto' : undefined}>
      {eyebrow && <Text textStyle="eyebrow" color="accent" mb="4">{eyebrow}</Text>}
      <Heading textStyle="sectionTitle">{title}</Heading>
      {description && <Text color="textMuted" mt="4" fontSize={{ base: 'md', md: 'lg' }}>{description}</Text>}
    </Box>
  )
}
