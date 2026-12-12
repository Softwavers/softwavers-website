import { useEffect, useState } from 'react'
import { Box, Flex, Grid, Heading, Image, Text, chakra } from '@chakra-ui/react'
import { useLang } from '../i18n'
import type { Job } from '../content'
import { Frame, Label } from './Frame'

const rowColumns = {
  base: '3.25rem 1fr 2.75rem',
  md: '5rem minmax(0, 1.25fr) minmax(0, 1fr) 6rem 3rem',
}

function jobFromHash(): string | null {
  const m = window.location.hash.match(/^#job-(\d{3})$/)
  return m ? m[1] : null
}

export function Ledger() {
  const { t } = useLang()
  const [open, setOpen] = useState<string | null>(() => jobFromHash() ?? '001')

  // Headline links (#job-001 …) open the matching row.
  useEffect(() => {
    const onHash = () => {
      const no = jobFromHash()
      if (no) setOpen(no)
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  return (
    <Box id="work" as="section" py={{ base: '16', md: '24' }}>
      <Frame>
        <Grid templateColumns={{ base: '1fr', lg: 'repeat(12, 1fr)' }} columnGap="8" mb={{ base: '10', md: '14' }} alignItems="end">
          <Heading
            as="h2"
            gridColumn={{ lg: '1 / span 6' }}
            fontFamily="heading"
            fontWeight="400"
            fontSize="clamp(2.5rem, 5vw, 4.5rem)"
            lineHeight="1"
            letterSpacing="-0.02em"
            css={{ fontStretch: '87.5%' }}
          >
            {t.ledger.title}
          </Heading>
          <Text gridColumn={{ lg: '8 / span 5' }} mt={{ base: '4', lg: '0' }} color="muted" maxW="34em">
            {t.ledger.intro}
          </Text>
        </Grid>

        {/* Column heads */}
        <Grid
          templateColumns={rowColumns}
          columnGap={{ base: '3', md: '6' }}
          borderTop="2px solid"
          borderBottom="1px solid"
          borderColor="ink"
          py="2"
          aria-hidden="true"
        >
          <Label>{t.ledger.cols.no}</Label>
          <Label>{t.ledger.cols.client}</Label>
          <Label display={{ base: 'none', md: 'block' }}>{t.ledger.cols.kind}</Label>
          <Label display={{ base: 'none', md: 'block' }}>{t.ledger.cols.years}</Label>
          <span />
        </Grid>

        {t.jobs.map((job) => (
          <LedgerRow
            key={job.no}
            job={job}
            open={open === job.no}
            onToggle={() => setOpen((cur) => (cur === job.no ? null : job.no))}
          />
        ))}
      </Frame>
    </Box>
  )
}

function LedgerRow({ job, open, onToggle }: { job: Job; open: boolean; onToggle: () => void }) {
  const { t } = useLang()
  const panelId = `job-${job.no}-panel`

  return (
    <Box id={`job-${job.no}`} borderBottom="1px solid" borderColor="ink" css={{ scrollMarginTop: '80px' }}>
      <h3 style={{ margin: 0 }}>
        <chakra.button
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          aria-controls={panelId}
          w="100%"
          display="grid"
          gridTemplateColumns={rowColumns}
          columnGap={{ base: '3', md: '6' }}
          alignItems="baseline"
          textAlign="left"
          py={{ base: '5', md: '7' }}
          cursor="pointer"
          color="ink"
          position="relative"
          _hover={{ '& .client': { color: 'terracotta' }, '& .mark': { bg: 'terracotta', color: 'bone' } }}
        >
          <Box fontFamily="mono" fontSize={{ base: '0.875rem', md: '1rem' }} color="terracotta" fontWeight="600">
            {job.no}
          </Box>
          <Box>
            <Box
              className="client"
              fontFamily="heading"
              fontSize="clamp(1.75rem, 3.6vw, 3.25rem)"
              lineHeight="1.05"
              letterSpacing="-0.015em"
              transition="color 0.2s"
              css={{ fontStretch: '87.5%' }}
            >
              {job.client}
            </Box>
            <Box display={{ base: 'block', md: 'none' }} mt="1" fontSize="0.9375rem" color="muted">
              {job.kind} · {job.years}
            </Box>
          </Box>
          <Box display={{ base: 'none', md: 'block' }} fontSize="1.0625rem">
            {job.kind}
          </Box>
          <Box display={{ base: 'none', md: 'block' }} fontFamily="mono" fontSize="0.9375rem">
            {job.years}
          </Box>
          <Flex
            className="mark"
            alignSelf="center"
            justifySelf="end"
            align="center"
            justify="center"
            w="44px"
            h="44px"
            border="1px solid"
            borderColor="ink"
            fontFamily="mono"
            fontSize="1.25rem"
            transition="background 0.2s, color 0.2s"
            bg={open ? 'ink' : 'transparent'}
            color={open ? 'bone' : 'ink'}
          >
            <span aria-hidden="true">{open ? '−' : '+'}</span>
            <chakra.span srOnly>{open ? t.ledger.close : t.ledger.open}</chakra.span>
          </Flex>
        </chakra.button>
      </h3>

      <div className="ledger-body" data-open={open} id={panelId} role="region" aria-label={job.client}>
        <div>
          <Grid
            templateColumns={{ base: '1fr', lg: 'repeat(12, 1fr)' }}
            columnGap="8"
            rowGap="8"
            pb={{ base: '10', md: '14' }}
            pt="2"
            inert={!open}
          >
            <Box gridColumn={{ lg: '2 / span 5' }} bg={job.image.bg ?? 'paper'} border="1px solid" borderColor="ink" alignSelf="start">
              <Image
                src={job.image.src}
                alt={job.image.alt}
                loading="lazy"
                w="100%"
                aspectRatio="4 / 3"
                objectFit={job.image.fit}
                objectPosition={job.image.position ?? '50% 50%'}
                p={job.image.fit === 'contain' ? '10' : '0'}
              />
            </Box>

            <Box gridColumn={{ lg: '8 / span 5' }}>
              <Label mb="2">{t.ledger.asked}</Label>
              <Text fontSize={{ base: '1.0625rem', md: '1.1875rem' }} lineHeight="1.55">
                {job.asked}
              </Text>

              <Label mt="8" mb="2">
                {t.ledger.built}
              </Label>
              <Box as="ol" listStyleType="none" p="0" m="0" borderTop="1px solid" borderColor="rule">
                {job.built.map((item, i) => (
                  <Flex as="li" key={item} gap="4" py="2.5" borderBottom="1px solid" borderColor="rule">
                    <Box as="span" fontFamily="mono" fontSize="0.8125rem" color="terracotta" pt="0.2em" minW="1.5em">
                      {String.fromCharCode(97 + i)}.
                    </Box>
                    <span>{item}</span>
                  </Flex>
                ))}
              </Box>

              <Flex mt="8" gap="8" wrap="wrap" align="baseline" justify="space-between">
                <Box>
                  <Label mb="1">{t.ledger.stack}</Label>
                  <Box fontFamily="mono" fontSize="0.9375rem">
                    {job.stack}
                  </Box>
                </Box>
                <Text fontFamily="heading" fontStyle="italic" fontSize="1.25rem" color="terracotta" maxW="22em">
                  {job.note}
                </Text>
              </Flex>
            </Box>
          </Grid>
        </div>
      </div>
    </Box>
  )
}
