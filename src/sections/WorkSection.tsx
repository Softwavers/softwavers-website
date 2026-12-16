import { Box, Grid, Heading, Link, Text } from "@chakra-ui/react";
import { LuExternalLink } from "react-icons/lu";
import { useLanguage } from "../providers/LanguageProvider";
import { Container } from "../components/ui/Container";
import { SectionHeading } from "../components/ui/SectionHeading";

export function WorkSection() {
  const { t } = useLanguage();
  return (
    <Box
      as="section"
      id="work"
      bg="surfaceSubtle"
      py={{ base: "16", md: "24" }}
    >
      <Container>
        <Grid
          templateColumns={{ base: "1fr", lg: "0.8fr 1.2fr" }}
          gap={{ base: "10", lg: "16" }}
        >
          <SectionHeading
            eyebrow="04 / Selected work"
            title={t.work.title}
            description={t.work.intro}
          />
          <Box
            as="ul"
            listStyleType="none"
            m="0"
            p="0"
            borderTopWidth="1px"
            borderColor="borderStrong"
          >
            {t.work.items.map((item) => (
              <Grid
                as="li"
                key={item.client}
                templateColumns={{
                  base: "1fr auto",
                  md: "minmax(0, 1fr) auto",
                }}
                gap="2"
                py="5"
                borderBottomWidth="1px"
                borderColor="borderStrong"
                alignItems="baseline"
              >
                <Heading as="h3" fontSize="lg" fontWeight="semibold">
                  {item.client}
                </Heading>
                <Text
                  gridColumn={{ base: "1 / -1", md: "1" }}
                  color="textMuted"
                  fontSize="sm"
                >
                  {item.what}
                </Text>
                <Link
                  href={`https://${item.link}`}
                  target="_blank"
                  rel="noreferrer"
                  gridColumn={{ base: "2", md: "2" }}
                  gridRow={{ base: "1 / span 2", md: "1 / span 2" }}
                  color="accent"
                  fontFamily="mono"
                  fontSize="xs"
                >
                  {item.link}{" "}
                  <LuExternalLink
                    aria-hidden="true"
                    style={{ display: "inline", verticalAlign: "middle" }}
                  />
                </Link>
              </Grid>
            ))}
          </Box>
        </Grid>
      </Container>
    </Box>
  );
}
