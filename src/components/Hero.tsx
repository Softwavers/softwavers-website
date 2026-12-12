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
        >
          {/* Words */}
          <Box
            gridColumn={{ lg: "1 / span 8" }}
            pt={{ base: "10", md: "16" }}
            pb={{ base: "12", lg: "20" }}
          >
            <Flex align="center" gap="3" mb={{ base: "7", md: "10" }}>
              <Label color="slate">{h.kicker}</Label>
            </Flex>

            <Heading
              as="h1"
              fontFamily="heading"
              fontWeight="400"
              fontSize="clamp(2.5rem, 3.2vw, 6.25rem)"
              lineHeight="1.2"
              letterSpacing="-0.025em"
              css={{ fontStretch: "87.5%", textWrap: "balance" }}
            >
              {h.before}
              <Link href="#service-01" {...serviceLink}>
                {h.websites}
              </Link>
            </Heading>

            <Grid
              templateColumns={{ base: "1fr", md: "repeat(8, 1fr)" }}
              columnGap="8"
              mt={{ base: "10", md: "14" }}
            >
              <Box gridColumn={{ md: "1 / span 6" }}>
                <Flex gap={{ base: "3", sm: "6" }} wrap="wrap">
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
                    _hover={{ bg: "ink", textDecoration: "none" }}
                  >
                    {h.cta}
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
                    _hover={{ textDecorationColor: "ink" }}
                  >
                    {h.secondary}
                  </Link>
                </Flex>
              </Box>
            </Grid>
          </Box>

          {/* Slate panel with a blank job ticket, bleeding off the right edge */}
          <Box
            gridColumn={{ lg: "9 / span 4" }}
            position="relative"
            mx={{ base: "-5", md: "-10", lg: "0" }}
            mr={{ lg: "-10", xl: "-16" }}
            borderColor="ink"
            display="flex"
            alignItems="center"
            justifyContent="center"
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
