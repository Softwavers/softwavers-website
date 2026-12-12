import { Box, type BoxProps } from '@chakra-ui/react'

/** A rubber-stamp mark. It turns slowly as the page scrolls (where supported). */
export function Stamp(props: BoxProps) {
  const ring = 'SOFTWAVERS · ΚΥΠΡΟΣ · CYPRUS · ΒΙΒΛΙΟ ΕΡΓΑΣΙΩΝ · '
  return (
    <Box aria-hidden="true" color="terracotta" className="stamp" fontSize={{ base: '14px', md: '18px' }} {...props}>
      <svg viewBox="0 0 200 200" width="100%" height="100%">
        <defs>
          <path id="stamp-ring" d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0" />
        </defs>
        <circle cx="100" cy="100" r="96" fill="none" stroke="currentColor" strokeWidth="3" />
        <circle cx="100" cy="100" r="58" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <text
          fill="currentColor"
          fontFamily="'JetBrains Mono Variable', monospace"
          fontSize="13.4"
          fontWeight="600"
          letterSpacing="1.2"
        >
          <textPath href="#stamp-ring">{ring}</textPath>
        </text>
      </svg>
      <Box
        position="absolute"
        inset="0"
        display="flex"
        alignItems="center"
        justifyContent="center"
        fontFamily="heading"
        fontStyle="italic"
        fontSize="2.75em"
        lineHeight="1"
        pb="0.08em"
      >
        S
      </Box>
    </Box>
  )
}
