import { Box, Flex, Text } from "@chakra-ui/react";
import { site } from "../../config/site";
import { useLanguage } from "../../providers/LanguageProvider";
import { Container } from "../ui/Container";

export function SiteFooter() {
  const { t } = useLanguage();
  return (
    <Box as="footer" borderTopWidth="1px" borderColor="borderStrong" py="6">
      <Container>
        <Flex justify="space-between" gap="3" wrap="wrap">
          <Text fontSize="sm" color="footerText">
            {site.name} · {t.footer.place} · {new Date().getFullYear()}
          </Text>
          <Text fontSize="sm" color="footerText">
            {t.footer.rights}
          </Text>
        </Flex>
      </Container>
    </Box>
  );
}
