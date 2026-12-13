import { Box, Grid, Heading, Text } from "@chakra-ui/react";
import { useLang } from "../i18n";
import { Frame } from "./Frame";

const line = "rgba(191,214,204,0.45)";

/** UI/UX design and hosting & maintenance, on the slate band. */
export function Extras() {
  const { t } = useLang();

  return (
    <Box as="section" bg="slate" color="bone" py={{ base: "16", md: "24" }}>
      <Frame>
        <Grid
          templateColumns={{ base: "1fr", lg: "repeat(12, 1fr)" }}
          columnGap="8"
          rowGap="10"
        >
          <Box gridColumn={{ lg: "1 / span 4" }}>
            <Heading
              as="h2"
              fontFamily="heading"
              fontWeight="400"
              fontSize="clamp(2rem, 3.2vw, 3rem)"
              lineHeight="1.05"
              letterSpacing="-0.015em"
              css={{ fontStretch: "87.5%", textWrap: "balance" }}
            >
              {t.extras.title}
            </Heading>
            <Text mt="4" color="foam" maxW="22em">
              {t.extras.intro}
            </Text>
          </Box>

          <Grid
            gridColumn={{ lg: "5 / span 15" }}
            templateColumns={{ base: "1fr", md: "1fr 1fr" }}
            templateRows={{ md: "auto auto 1fr" }}
            borderTop="1px solid"
            borderColor={line}
          >
            {t.extras.items.map((item, i) => (
              <Box
                key={item.name}
                display={{ base: "block", md: "grid" }}
                gridRow={{ md: "span 3" }}
                css={{
                  "@media (min-width: 48em)": { gridTemplateRows: "subgrid" },
                }}
                pt={{ base: "6", md: "8" }}
                pl={{ md: i === 1 ? "10" : "0" }}
                pr={{ md: i === 0 ? "10" : "0" }}
                borderLeft={{ md: i === 1 ? `1px solid ${line}` : "none" }}
                borderTop={{
                  base: i === 1 ? `1px solid ${line}` : "none",
                  md: "none",
                }}
              >
                <Heading
                  as="h3"
                  fontFamily="heading"
                  fontWeight="400"
                  fontSize="clamp(1.625rem, 2.4vw, 2.25rem)"
                  lineHeight="1.1"
                  css={{ fontStretch: "87.5%" }}
                >
                  {item.name}
                </Heading>
                <Text mt="3" mb="5">
                  {item.body}
                </Text>
                <Box
                  as="ul"
                  listStyleType="none"
                  m="0"
                  p="0"
                  borderBottom={`1px solid ${line}`}
                >
                  {item.points.map((point) => (
                    <Box
                      as="li"
                      key={point}
                      py="3"
                      borderTop={`1px solid ${line}`}
                      color="foam"
                      fontSize="0.9375rem"
                    >
                      {point}
                    </Box>
                  ))}
                </Box>
              </Box>
            ))}
          </Grid>
        </Grid>
      </Frame>
    </Box>
  );
}
