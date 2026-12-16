import { Box, Grid, Heading, Text } from "@chakra-ui/react";

import { useLanguage } from "../providers/LanguageProvider";
import { Container } from "../components/ui/Container";
import { SectionHeading } from "../components/ui/SectionHeading";

export function ExtrasSection() {
  const { t } = useLanguage();
  return (
    <Box as="section" py={{ base: "16", md: "24" }}>
      <Container>
        <Grid
          templateColumns={{ base: "1fr", lg: "0.8fr 1.2fr" }}
          gap={{ base: "10", lg: "16" }}
        >
          <SectionHeading
            eyebrow="03 / Support"
            title={t.extras.title}
            description={t.extras.intro}
          />
          <Grid templateColumns={{ base: "1fr", md: "repeat(2, 1fr)" }} gap="6">
            {t.extras.items.map((item) => (
              <Box
                key={item.name}
                p={{ base: "6", md: "8" }}
                bg="surfaceSubtle"
                borderRadius="l3"
              >
                <Heading as="h3" textStyle="cardTitle">
                  {item.name}
                </Heading>
                <Text color="textMuted" mt="3">
                  {item.body}
                </Text>
                <Box as="ul" listStyleType="none" m="0" p="0" mt="6">
                  {item.points.map((point) => (
                    <Text
                      as="li"
                      key={point}
                      py="3"
                      borderTopWidth="1px"
                      borderColor="borderStrong"
                    >
                      {point}
                    </Text>
                  ))}
                </Box>
              </Box>
            ))}
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
