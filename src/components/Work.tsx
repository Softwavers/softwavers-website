import { Box, Grid, Heading, Text } from "@chakra-ui/react";
import { useLang } from "../i18n";
import { Frame, Label } from "./Frame";

/** A short, plain list of past work. Kept small on purpose: the site leads with services. */
export function Work() {
  const { t } = useLang();

  return (
    <Box
      id="work"
      as="section"
      py={{ base: "14", md: "20" }}
      borderBottom="1px solid"
      borderColor="ink"
    >
      <Frame>
        <Grid
          templateColumns={{ base: "1fr", lg: "repeat(12, 1fr)" }}
          columnGap="8"
          rowGap="6"
        >
          <Box gridColumn={{ lg: "1 / span 4" }}>
            <Heading
              as="h2"
              fontFamily="heading"
              fontWeight="400"
              fontSize="clamp(1.75rem, 2.6vw, 2.5rem)"
              lineHeight="1.05"
              css={{ fontStretch: "87.5%" }}
            >
              {t.work.title}
            </Heading>
            <Text mt="2" color="muted">
              {t.work.intro}
            </Text>
          </Box>

          <Box
            as="ul"
            gridColumn={{ lg: "6 / span 7" }}
            listStyleType="none"
            m="0"
            p="0"
            borderTop="1px solid"
            borderColor="ink"
          >
            {t.work.items.map((item) => (
              <Grid
                as="li"
                key={item.client}
                templateColumns={{
                  base: "1fr auto",
                  md: "minmax(0, 13rem) 1fr auto",
                }}
                columnGap="6"
                rowGap="1"
                py="4"
                borderBottom="1px solid"
                borderColor="rule"
                alignItems="baseline"
              >
                <Box fontWeight="600">{item.client}</Box>
                <Text
                  gridColumn={{ base: "1 / -1", md: "auto" }}
                  gridRow={{ base: "2", md: "auto" }}
                  color="muted"
                  fontSize="0.9375rem"
                >
                  {item.what}
                </Text>
                <Label
                  gridRow={{ base: "1", md: "auto" }}
                  gridColumn={{ base: "2", md: "auto" }}
                >
                  {item.link}
                </Label>
              </Grid>
            ))}
          </Box>
        </Grid>
      </Frame>
    </Box>
  );
}
