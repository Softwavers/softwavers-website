import { Box, Grid, Heading, Text } from "@chakra-ui/react";
import { useLanguage } from "../providers/LanguageProvider";
import { Container } from "../components/ui/Container";
import { SectionHeading } from "../components/ui/SectionHeading";

export function MethodSection() {
  const { t } = useLanguage();
  return (
    <Box
      as="section"
      id="method"
      bg="surfaceSubtle"
      borderBlockWidth="1px"
      borderColor="borderStrong"
      py={{ base: "16", md: "24" }}
    >
      <Container>
        <SectionHeading eyebrow="02 / Process" title={t.method.title} />
        <Grid
          as="ol"
          templateColumns={{ base: "1fr", md: "repeat(2, 1fr)" }}
          mt={{ base: "10", md: "14" }}
          borderTopWidth="1px"
          borderColor="borderStrong"
          listStyleType="none"
          m="0"
          p="0"
        >
          {t.method.steps.map((step, index) => (
            <Box
              as="li"
              key={step.title}
              py={{ base: "7", md: "9" }}
              px={{ md: index % 2 ? "8" : "0" }}
              borderBottomWidth="1px"
              borderColor="borderStrong"
              borderLeftWidth={{ md: index % 2 ? "1px" : "0" }}
            >
              <Text
                fontFamily="heading"
                fontStyle="italic"
                fontSize={{ base: "5xl", md: "6xl" }}
                color="accent"
                lineHeight="1"
              >
                0{index + 1}
              </Text>
              <Heading as="h3" fontSize="xl" mt="5" mb="2">
                {step.title}
              </Heading>
              <Text color="textMuted" maxW="xl">
                {step.body}
              </Text>
            </Box>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
