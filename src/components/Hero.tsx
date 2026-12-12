import { Box, Flex, Grid, Heading, Image, Link, Text } from '@chakra-ui/react'
import { useLang } from '../i18n'
import { Frame, Label } from './Frame'
import { Stamp } from './Stamp'

const clientLink = {
  display: 'inline',
  fontStyle: 'italic',
  color: 'terracotta',
  textDecoration: 'underline',
  textDecorationThickness: '0.045em',
  textUnderlineOffset: '0.14em',
  textDecorationColor: 'color-mix(in srgb, currentColor 40%, transparent)',
  transition: 'text-decoration-color 0.2s',
  _hover: { textDecorationColor: 'currentColor' },
} as const

export function Hero() {
  const { t } = useLang()
  const h = t.hero

  return (
    <Box id="top" as="section" position="relative" overflow="hidden" borderBottom="1px solid" borderColor="ink">
      <Frame>
        <Grid templateColumns={{ base: '1fr', lg: 'repeat(12, 1fr)' }} columnGap="8">
          {/* Words */}
          <Box gridColumn={{ lg: '1 / span 8' }} pt={{ base: '10', md: '16' }} pb={{ base: '20', lg: '20' }}>
            <Flex align="center" gap="3" mb={{ base: '7', md: '10' }}>
              <Box w="10" h="1px" bg="terracotta" />
              <Label color="terracotta">{h.kicker}</Label>
            </Flex>

            <Heading
              as="h1"
              fontFamily="heading"
              fontWeight="400"
              fontSize="clamp(2.5rem, 5.6vw, 6.25rem)"
              lineHeight="1.02"
              letterSpacing="-0.025em"
              css={{ fontStretch: '87.5%', textWrap: 'balance' }}
            >
              {h.before}
              <Link href="#job-002" {...clientLink}>
                {h.parish}
              </Link>
              {h.sep1}
              <Link href="#job-003" {...clientLink}>
                {h.candles}
              </Link>
              {h.sep2}
              <Link href="#job-001" {...clientLink}>
                {h.couple}
              </Link>
              {h.after}
            </Heading>

            <Text
              mt={{ base: '5', md: '6' }}
              fontFamily="heading"
              fontSize="clamp(1.375rem, 2.2vw, 2rem)"
              lineHeight="1.2"
              color="muted"
              css={{ fontStretch: '87.5%' }}
            >
              {h.tail}
            </Text>

            <Grid templateColumns={{ base: '1fr', md: 'repeat(8, 1fr)' }} columnGap="8" mt={{ base: '10', md: '14' }}>
              <Box gridColumn={{ md: '2 / span 6' }}>
                <Text fontSize={{ base: '1.0625rem', md: '1.1875rem' }} lineHeight="1.6" maxW="38em">
                  {h.lede}
                </Text>
                <Flex mt="8" gap={{ base: '3', sm: '6' }} wrap="wrap" align="center">
                  <Link
                    href="#contact"
                    display="inline-flex"
                    alignItems="center"
                    gap="3"
                    minH="52px"
                    px="6"
                    bg="ink"
                    color="bone"
                    fontWeight="600"
                    textDecoration="none"
                    transition="background 0.2s"
                    _hover={{ bg: 'terracotta', textDecoration: 'none' }}
                  >
                    {h.cta}
                    <Box as="span" aria-hidden="true" fontFamily="mono">
                      →
                    </Box>
                  </Link>
                  <Link
                    href="#work"
                    display="inline-flex"
                    alignItems="center"
                    minH="52px"
                    fontWeight="500"
                    color="ink"
                    textDecoration="underline"
                    textUnderlineOffset="0.3em"
                    textDecorationColor="rule"
                    _hover={{ textDecorationColor: 'ink' }}
                  >
                    {h.secondary}
                  </Link>
                </Flex>
              </Box>
            </Grid>
          </Box>

          {/* Photograph, bleeding off the right edge */}
          <Box
            gridColumn={{ lg: '9 / span 4' }}
            position="relative"
            mx={{ base: '-5', md: '-10', lg: '0' }}
            mr={{ lg: '-10', xl: '-16' }}
            borderLeft={{ lg: '1px solid' }}
            borderColor="ink"
          >
            <Box as="figure" position={{ lg: 'absolute' }} inset="0" display="flex" flexDirection="column" m="0">
              <Image
                src="/work/sotira-old-church.jpg"
                alt={h.photoAlt}
                flex={{ lg: '1' }}
                w="100%"
                aspectRatio={{ base: '4 / 3', md: '16 / 9', lg: 'auto' }}
                minH="0"
                objectFit="cover"
                objectPosition="70% 50%"
                css={{ filter: 'saturate(0.85) contrast(1.02)' }}
              />
              <Box as="figcaption" px={{ base: '5', md: '10', lg: '5' }} py="4" borderTop="1px solid" borderColor="ink" bg="paper">
                <Label color="ink" fontSize="0.75rem" lineHeight="1.5">
                  {h.caption}
                </Label>
              </Box>
            </Box>
            <Stamp
              position="absolute"
              w={{ base: '112px', md: '148px' }}
              h={{ base: '112px', md: '148px' }}
              top={{ base: '-56px', lg: '12%' }}
              right={{ base: '5', lg: 'auto' }}
              left={{ lg: '-74px' }}
              bg="bone"
              borderRadius="full"
              css={{ mixBlendMode: 'multiply' }}
            />
          </Box>
        </Grid>
      </Frame>
    </Box>
  )
}
