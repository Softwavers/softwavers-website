import { Box, Button, Heading, Text } from "@chakra-ui/react";
import { Container } from "../components/ui/Container";
import { useLanguage } from "../providers/LanguageProvider";

export function NotFoundPage() {
  const { t } = useLanguage();

  return (
    <Box minH="100vh" display="flex" flexDirection="column" bg="page" color="text">
      <Container>
        <Box
          minH="100vh"
          display="flex"
          flexDirection="column"
          justifyContent="center"
          alignItems="flex-start"
          py={{ base: "16", md: "24" }}
        >
          <Text textStyle="eyebrow" color="accent" mb="5">
            {t.notFound.code}
          </Text>
          <Heading textStyle="display" maxW="12ch" textWrap="balance">
            {t.notFound.title}
          </Heading>
          <Text mt="6" color="textMuted" fontSize={{ base: "lg", md: "xl" }} maxW="36em">
            {t.notFound.body}
          </Text>
          <Button asChild mt="9" size="lg" colorPalette="brand">
            <a href="/">{t.notFound.home}</a>
          </Button>
        </Box>
      </Container>
    </Box>
  );
}
