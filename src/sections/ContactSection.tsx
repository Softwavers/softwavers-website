import {
  Box,
  Button,
  Flex,
  Grid,
  Heading,
  Image,
  Link,
  Text,
} from "@chakra-ui/react";
import { LuMail } from "react-icons/lu";
import { site } from "../config/site";
import { useLanguage } from "../providers/LanguageProvider";
import { Container } from "../components/ui/Container";

export function ContactSection() {
  const { t } = useLanguage();
  return (
    <Box as="section" id="contact" py={{ base: "16", md: "24" }}>
      <Container>
        <Grid
          templateColumns={{ base: "1fr", lg: "1fr auto" }}
          gap={{ base: "8", lg: "12" }}
          alignItems="start"
        >
          <Box>
            <Text textStyle="eyebrow" color="accent" mb="4">
              05 / Contact
            </Text>
            <Heading as="h2" textStyle="display" maxW="17ch">
              {t.contact.title}
            </Heading>
            <Text
              mt="5"
              color="textMuted"
              fontSize={{ base: "lg", md: "xl" }}
              maxW="36em"
            >
              {t.contact.body}
            </Text>
          </Box>
          <Image
            src={site.brand.mark}
            alt=""
            display={{ base: "none", lg: "block" }}
            maxH="32"
            w="auto"
            opacity="0.9"
          />
        </Grid>
        <Flex
          mt={{ base: "10", md: "14" }}
          p={{ base: "6", md: "10" }}
          bg="surfaceSubtle"
          borderRadius="l3"
          align={{ base: "stretch", md: "center" }}
          justify="space-between"
          direction={{ base: "column", md: "row" }}
          gap="6"
        >
          <Box>
            <Text textStyle="eyebrow" color="textMuted" mb="2">
              {t.contact.emailLabel}
            </Text>
            <Link
              href={`mailto:${site.email}`}
              fontFamily="heading"
              fontSize={{ base: "2xl", md: "4xl" }}
              color="accent"
              overflowWrap="anywhere"
            >
              {site.email}
            </Link>
          </Box>
          <Button asChild size="lg" colorPalette="brand">
            <a href={`mailto:${site.email}`}>
              {t.hero.cta} <LuMail aria-hidden="true" />
            </a>
          </Button>
        </Flex>
      </Container>
    </Box>
  );
}
