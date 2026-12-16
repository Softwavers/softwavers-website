import { Box, Flex, HStack, Image, Link } from "@chakra-ui/react";
import { site } from "../../config/site";
import { useLanguage } from "../../providers/LanguageProvider";
import { Container } from "../ui/Container";
import { LanguageToggle } from "../ui/LanguageToggle";
import { ThemeToggle } from "../ui/ThemeToggle";

export function SiteHeader() {
  const { t } = useLanguage();

  return (
    <Box
      as="header"
      position="sticky"
      top="0"
      zIndex="sticky"
      bg="page"
      borderBottomWidth="1px"
      borderColor="borderStrong"
    >
      <Container>
        <Flex minH="20" align="center" justify="space-between" gap="4">
          <Link
            href={site.navigation.top}
            display="inline-flex"
            alignItems="center"
            gap="3"
            aria-label={site.name}
          >
            <Image src={site.brand.mark} alt="" h="10" w="auto" />
            <Image
              src={site.brand.wordmark}
              alt=""
              h={{ base: "3.5", sm: "4" }}
              w="auto"
            />
          </Link>
          <HStack as="nav" aria-label="Main" gap={{ base: "1", md: "5" }}>
            <Link
              href={site.navigation.services}
              display={{ base: "none", md: "inline-flex" }}
              minH="11"
              alignItems="center"
              fontWeight="medium"
            >
              {t.nav.services}
            </Link>
            <Link
              href={site.navigation.method}
              display={{ base: "none", md: "inline-flex" }}
              minH="11"
              alignItems="center"
              fontWeight="medium"
            >
              {t.nav.method}
            </Link>
            <Link
              href={site.navigation.contact}
              display={{ base: "none", sm: "inline-flex" }}
              minH="11"
              alignItems="center"
              fontWeight="medium"
            >
              {t.nav.contact}
            </Link>
            <LanguageToggle />
            <ThemeToggle label={t.nav.themeLabel} />
          </HStack>
        </Flex>
      </Container>
    </Box>
  );
}
