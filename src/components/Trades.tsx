import { Box, Grid, Heading, Text } from '@chakra-ui/react'
import { useLang } from '../i18n'
import { Frame } from './Frame'

export function Trades() {
  const { t } = useLang()

  return (
    <Box as="section" bg="ink" color="bone" py={{ base: '16', md: '28' }}>
      <Frame>
        <Grid templateColumns={{ base: '1fr', lg: 'repeat(12, 1fr)' }} columnGap="8" rowGap="10">
          <Box gridColumn={{ lg: '1 / span 4' }}>
            <Heading
              as="h2"
              fontFamily="heading"
              fontWeight="400"
              fontSize="clamp(2rem, 3.2vw, 3rem)"
              lineHeight="1.05"
              letterSpacing="-0.015em"
              css={{ fontStretch: '87.5%', textWrap: 'balance' }}
            >
              {t.trades.title}
            </Heading>
            <Text mt="4" color="rgba(242,236,225,0.72)" maxW="22em">
              {t.trades.intro}
            </Text>
          </Box>

          <Box as="ul" gridColumn={{ lg: '6 / span 7' }} listStyleType="none" m="0" p="0" borderTop="1px solid" borderColor="rgba(242,236,225,0.35)">
            {t.trades.items.map((item) => (
              <Box as="li" key={item.name} py={{ base: '5', md: '7' }} borderBottom="1px solid" borderColor="rgba(242,236,225,0.35)">
                <Box
                  fontFamily="heading"
                  fontSize="clamp(1.5rem, 2.6vw, 2.375rem)"
                  lineHeight="1.12"
                  letterSpacing="-0.01em"
                  css={{ fontStretch: '87.5%' }}
                >
                  {item.name}
                </Box>
                <Text mt="2" color="clay" fontSize="1rem">
                  {item.detail}
                </Text>
              </Box>
            ))}
          </Box>
        </Grid>
      </Frame>
    </Box>
  )
}
