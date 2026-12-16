import { Box, Button, Flex, Grid, Heading, Link, Text } from "@chakra-ui/react";
import { site } from "../config/site";
import { useLanguage } from "../providers/LanguageProvider";
import { Container } from "../components/ui/Container";
import { Stamp } from "../components/ui/Stamp";

export function HeroSection() {
  const { t } = useLanguage();
  return (
    <Box
      as="section"
      id="top"
      position="relative"
      overflow="hidden"
      borderBottomWidth="1px"
      borderColor="borderStrong"
    >
      <Container>
        <Grid
          templateColumns={{ base: "1fr", lg: "1.2fr 0.8fr" }}
          gap={{ base: "12", lg: "16" }}
          alignItems="center"
          minH={{ lg: "calc(100svh - 72px)" }}
          py={{ base: "16", md: "24" }}
        >
          <Box>
            <Text
              textStyle="eyebrow"
              color="accent"
              mb={{ base: "6", md: "8" }}
            >
              {t.hero.kicker}
            </Text>
            <Heading as="h1" textStyle="display" maxW="15ch" textWrap="balance">
              {t.hero.before}
              <Link
                href="#service-01"
                color="accent"
                textDecoration="underline"
                textDecorationColor="brand.400"
                textUnderlineOffset="0.12em"
              >
                {t.hero.websites}
              </Link>
            </Heading>
            <Text
              mt="6"
              color="textMuted"
              fontSize={{ base: "lg", md: "2xl" }}
              maxW="28ch"
            >
              {t.hero.tail}
            </Text>
            <Flex gap="4" wrap="wrap" mt={{ base: "8", md: "10" }}>
              <Button asChild size="lg" colorPalette="brand">
                <a href={site.navigation.contact}>{t.hero.cta}</a>
              </Button>
              <Button
                asChild
                size="lg"
                colorPalette="secondary"
                variant="outline"
              >
                <a href={site.navigation.work}>{t.hero.secondary}</a>
              </Button>
            </Flex>
            <Text mt="12" textStyle="eyebrow" color="textMuted">
              {t.hero.scroll}
            </Text>
          </Box>
          <Flex
            minH={{ base: "72", md: "96" }}
            align="center"
            justify="center"
            bg="transparent"
            borderRadius="l3"
          >
            <Stamp />
          </Flex>
        </Grid>
      </Container>
    </Box>
  );
}
