import { Box, Flex, Grid, Heading, Link, Text } from '@chakra-ui/react'
import { useLang } from '../i18n'
import { Frame, Label } from './Frame'
import { Stamp } from './Stamp'

const serviceLink = {
  display: 'inline',
  fontStyle: 'italic',
  color: 'slate',
  textDecoration: 'underline',
  textDecorationThickness: '0.06em',
  textUnderlineOffset: '0.14em',
  textDecorationColor: 'sage',
  transition: 'text-decoration-color 0.2s',
  _hover: { textDecorationColor: 'slate' },
} as const

export function Hero() {
  const { t } = useLang()
  const h = t.hero

  return (
    <Box id="top" as="section" position="relative" overflow="hidden" borderBottom="1px solid" borderColor="ink">
      <Frame>
        <Grid templateColumns={{ base: '1fr', lg: 'repeat(12, 1fr)' }} columnGap="8">
          {/* Words */}
          <Box gridColumn={{ lg: '1 / span 8' }} pt={{ base: '10', md: '16' }} pb={{ base: '12', lg: '20' }}>
            <Flex align="center" gap="3" mb={{ base: '7', md: '10' }}>
              <Box w="10" h="2px" bg="sage" />
              <Label color="slate">{h.kicker}</Label>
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
              <Link href="#service-01" {...serviceLink}>
                {h.websites}
              </Link>
              {h.sep1}
              <Link href="#service-02" {...serviceLink}>
                {h.eshops}
              </Link>
              {h.sep2}
              <Link href="#service-03" {...serviceLink}>
                {h.apps}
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
                    bg="slate"
                    color="bone"
                    fontWeight="600"
                    textDecoration="none"
                    transition="background 0.2s"
                    _hover={{ bg: 'ink', textDecoration: 'none' }}
                  >
                    {h.cta}
                    <Box as="span" aria-hidden="true" fontFamily="mono">
                      →
                    </Box>
                  </Link>
                  <Link
                    href="#services"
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

          {/* Slate panel with a blank job ticket, bleeding off the right edge */}
          <Box
            gridColumn={{ lg: '9 / span 4' }}
            position="relative"
            bg="slate"
            mx={{ base: '-5', md: '-10', lg: '0' }}
            mr={{ lg: '-10', xl: '-16' }}
            borderLeft={{ lg: '1px solid' }}
            borderColor="ink"
            display="flex"
            alignItems="center"
            justifyContent="center"
            px={{ base: '5', md: '10', lg: '8' }}
            py={{ base: '14', lg: '16' }}
          >
            <Ticket />
          </Box>
        </Grid>
      </Frame>
    </Box>
  )
}

function Ticket() {
  const { t } = useLang()
  const k = t.hero.ticket

  return (
    <Box
      position="relative"
      w="100%"
      maxW="380px"
      bg="bone"
      color="ink"
      border="1px solid"
      borderColor="ink"
      transform={{ lg: 'rotate(-1.5deg)' }}
    >
      <Flex justify="space-between" align="baseline" px="5" py="3" borderBottom="2px solid" borderColor="ink">
        <Box fontFamily="heading" fontSize="1.5rem" lineHeight="1.1" css={{ fontStretch: '87.5%' }}>
          {k.title}
        </Box>
        <Label color="slate">No. ____</Label>
      </Flex>
      <Box as="dl" m="0">
        {k.rows.map((row) => (
          <Grid key={row.label} templateColumns="6.5rem 1fr" columnGap="3" px="5" py="2.5" borderBottom="1px solid" borderColor="rule">
            <Label as="dt">{row.label}</Label>
            <Box as="dd" m="0" fontSize="0.9375rem" fontWeight="500">
              {row.value}
            </Box>
          </Grid>
        ))}
      </Box>
      <Box px="5" py="4" pr="28" fontFamily="heading" fontStyle="italic" fontSize="1.125rem" color="slate">
        {k.note}
      </Box>
      <Stamp position="absolute" w="96px" h="96px" right="10px" bottom="8px" />
    </Box>
  )
}
