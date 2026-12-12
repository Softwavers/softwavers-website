import { Box, Grid, Heading, Text } from '@chakra-ui/react'
import { useLang } from '../i18n'
import { Frame } from './Frame'

export function Method() {
  const { t } = useLang()

  return (
    <Box id="method" as="section" bg="paper" borderTop="1px solid" borderBottom="1px solid" borderColor="ink">
      <Frame>
        <Grid templateColumns={{ base: '1fr', lg: 'repeat(12, 1fr)' }} columnGap="8">
          <Box gridColumn={{ lg: '1 / span 4' }} py={{ base: '14', md: '20' }} pr={{ lg: '6' }}>
            <Heading
              as="h2"
              position={{ lg: 'sticky' }}
              top="104px"
              fontFamily="heading"
              fontWeight="400"
              fontSize="clamp(2.25rem, 3.8vw, 3.75rem)"
              lineHeight="1.02"
              letterSpacing="-0.02em"
              css={{ fontStretch: '87.5%', textWrap: 'balance' }}
            >
              {t.method.title}
            </Heading>
          </Box>

          <Grid
            as="ol"
            gridColumn={{ lg: '5 / span 8' }}
            templateColumns={{ base: '1fr', md: '1fr 1fr' }}
            listStyleType="none"
            m="0"
            p="0"
            borderLeft={{ lg: '1px solid' }}
            borderColor="ink"
          >
            {t.method.steps.map((step, i) => (
              <Box
                as="li"
                key={step.title}
                px={{ base: '0', md: '8', lg: '10' }}
                py={{ base: '8', md: '12' }}
                borderTop={{ base: '1px solid', md: i < 2 ? 'none' : '1px solid' }}
                borderLeft={{ md: i % 2 === 1 ? '1px solid' : 'none' }}
                borderColor="ink"
              >
                <Box
                  aria-hidden="true"
                  fontFamily="heading"
                  fontStyle="italic"
                  fontSize="clamp(3.5rem, 6vw, 5.5rem)"
                  lineHeight="0.9"
                  color="terracotta"
                  mb="5"
                >
                  {i + 1}
                </Box>
                <Heading as="h3" fontFamily="body" fontWeight="650" fontSize="1.375rem" lineHeight="1.25" mb="3">
                  {step.title}
                </Heading>
                <Text color="muted" maxW="30em">
                  {step.body}
                </Text>
              </Box>
            ))}
          </Grid>
        </Grid>
      </Frame>
    </Box>
  )
}
