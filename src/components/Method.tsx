import { Box, Grid, Heading, Text } from "@chakra-ui/react";
import { useLang } from "../i18n";
import { Frame } from "./Frame";

export function Method() {
  const { t } = useLang();

  return (
    <Box
      id="method"
      as="section"
      bg="paper"
      borderTop="1px solid"
      borderBottom="1px solid"
      borderColor="ink"
    >
      <Frame>
        <Box pt={{ base: "14", md: "20" }} pb={{ base: "8", md: "12" }}>
          <Heading
            as="h2"
            fontFamily="heading"
            fontWeight="400"
            fontSize="clamp(2.25rem, 4vw, 3.75rem)"
            lineHeight="1.02"
            letterSpacing="-0.02em"
            css={{ fontStretch: "87.5%", textWrap: "balance" }}
          >
            {t.method.title}
          </Heading>
        </Box>

        <Grid
          as="ol"
          templateColumns={{ base: "1fr", md: "1fr 1fr" }}
          listStyleType="none"
          m="0"
          p="0"
          borderTop="1px solid"
          borderColor="ink"
        >
          {t.method.steps.map((step, i) => (
            <Box
              as="li"
              key={step.title}
              px={{ base: "0", md: i % 2 === 0 ? "0" : "10" }}
              pr={{ md: i % 2 === 0 ? "10" : "0" }}
              py="8"
              borderTop={{
                base: i === 0 ? "none" : "1px solid",
                md: i < 2 ? "none" : "1px solid",
              }}
              borderLeft={{ md: i % 2 === 1 ? "1px solid" : "none" }}
              borderColor="ink"
            >
              <Box
                aria-hidden="true"
                fontFamily="heading"
                fontStyle="italic"
                fontSize="clamp(3.5rem, 6vw, 5.5rem)"
                lineHeight="0.9"
                color="sage"
              >
                {i + 1}
              </Box>
              <Heading
                as="h3"
                fontFamily="body"
                fontWeight="650"
                fontSize="1.375rem"
                lineHeight="1.25"
                mb="3"
              >
                {step.title}
              </Heading>
              <Text color="muted" maxW="50em">
                {step.body}
              </Text>
            </Box>
          ))}
        </Grid>
      </Frame>
    </Box>
  );
}
