import { Box, Flex, Grid, Heading, Link } from "@chakra-ui/react";
import { useLang } from "../i18n";
import { Frame, Label } from "./Frame";
import { Stamp } from "./Stamp";

const serviceLink = {
  display: "inline",
  fontStyle: "italic",
  color: "slate",
  textDecoration: "underline",
  textDecorationThickness: "0.06em",
  textUnderlineOffset: "0.14em",
  textDecorationColor: "sage",
  transition: "text-decoration-color 0.2s",
  _hover: { textDecorationColor: "slate" },
} as const;

export function Hero() {
  const { t } = useLang();
  const h = t.hero;

  return (
    <Box
      id="top"
      as="section"
      position="relative"
      overflow="hidden"
      borderBottom="1px solid"
      borderColor="ink"
    >
      <Frame>
        <Grid
          templateColumns={{ base: "1fr", lg: "repeat(12, 1fr)" }}
          columnGap="8"
          alignItems="stretch"
          minH={{ lg: "calc(100svh - 104px)" }}
        >
          {/* Words */}
          <Box
            gridColumn={{ lg: "1 / span 8" }}
            display="flex"
            flexDirection="column"
            justifyContent="center"
            pt={{ base: "12", md: "20" }}
            pb={{ base: "14", lg: "20" }}
          >
            <Flex align="center" gap="3" mb={{ base: "7", md: "10" }}>
              <Label color="slate">{h.kicker}</Label>
            </Flex>

            <Heading
              as="h1"
              fontFamily="heading"
              fontWeight="400"
              fontSize="clamp(2.5rem, 6vw, 6.25rem)"
              lineHeight="1.02"
              letterSpacing="-0.025em"
              maxW="18ch"
              css={{ fontStretch: "87.5%", textWrap: "balance" }}
            >
              {h.before}
              <Link href="#service-01" {...serviceLink}>
                {h.websites}
              </Link>
            </Heading>

            <Flex
              gap={{ base: "4", sm: "6" }}
              wrap="wrap"
              align="center"
              mt={{ base: "10", md: "14" }}
            >
              <Link
                href="#contact"
                display="inline-flex"
                alignItems="center"
                justifyContent="center"
                minH="52px"
                px="6"
                bg="slate"
                color="bone"
                fontWeight="600"
                textDecoration="none"
                transition="background 0.2s"
                _hover={{ bg: "ink", textDecoration: "none" }}
              >
                {h.cta}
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
                _hover={{ textDecorationColor: "ink" }}
              >
                {h.secondary}
              </Link>
            </Flex>
          </Box>

          {/* Slate panel with a blank job ticket, bleeding off the right edge */}
          <Box
            gridColumn={{ lg: "9 / span 4" }}
            position="relative"
            alignSelf="stretch"
            display="flex"
            alignItems="center"
            justifyContent="center"
            minH={{ base: "320px", lg: "auto" }}
            mx={{ base: "-5", md: "-10", lg: "0" }}
            mr={{ lg: "-10", xl: "-16" }}
            borderColor="ink"
            px={{ base: "5", md: "10", lg: "8" }}
            py={{ base: "14", lg: "16" }}
          >
            <Stamp />
          </Box>
        </Grid>
      </Frame>
    </Box>
  );
}
