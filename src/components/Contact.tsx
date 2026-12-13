import { Box, Flex, Grid, Heading, Image, Link, Text } from "@chakra-ui/react";
import { useLang } from "../i18n";
import { site } from "../content";
import { Frame, Label } from "./Frame";

export function Contact() {
  const { t } = useLang();
  const year = new Date().getFullYear();

  return (
    <Box id="contact" as="section">
      <Frame>
        <Grid
          templateColumns={{ base: "1fr", lg: "repeat(12, 1fr)" }}
          columnGap="8"
          alignItems="start"
          pt={{ base: "16", md: "28" }}
          pb={{ base: "14", md: "20" }}
        >
          <Box gridColumn={{ lg: "1 / span 9" }}>
            <Heading
              as="h2"
              fontFamily="heading"
              fontWeight="400"
              fontSize="clamp(2rem, 4vw, 4.5rem)"
              lineHeight="1"
              letterSpacing="-0.025em"
              whiteSpace={{ base: "normal", lg: "nowrap" }}
              css={{ fontStretch: "87.5%" }}
            >
              {t.contact.title}
            </Heading>
          </Box>

          <Box
            gridColumn={{ lg: "10 / span 3" }}
            gridRow={{ lg: "1 / span 2" }}
            display={{ base: "none", lg: "flex" }}
            justifyContent="flex-end"
            alignItems="flex-start"
          >
            <Image
              src="/brand/mark.png"
              alt=""
              h="auto"
              maxH="180px"
              w="auto"
              maxW="100%"
              objectFit="contain"
            />
          </Box>

          <Box gridColumn={{ lg: "1 / span 6" }} mt={{ base: "6", md: "10" }}>
            <Text fontSize={{ base: "1.0625rem", md: "1.1875rem" }} maxW="36em">
              {t.contact.body}
            </Text>
          </Box>

          <Box
            gridColumn={{ lg: "1 / span 12" }}
            mt={{ base: "12", md: "16" }}
            borderTop="2px solid"
            borderColor="ink"
            pt="4"
          >
            <Label mb="2">{t.contact.emailLabel}</Label>
            <Link
              href={`mailto:${site.email}`}
              display="inline-block"
              fontFamily="heading"
              fontStyle="italic"
              fontSize="clamp(1.5rem, 3.6vw, 3.25rem)"
              lineHeight="1.15"
              color="slate"
              overflowWrap="break-word"
              textDecoration="underline"
              textDecorationThickness="0.04em"
              textUnderlineOffset="0.16em"
              textDecorationColor="sage"
              _hover={{ textDecorationColor: "slate" }}
            >
              {site.email}
            </Link>
          </Box>
        </Grid>
      </Frame>

      <Box as="footer" borderTop="1px solid" borderColor="ink">
        <Frame>
          <Flex minH="64px" py="3" align="center" wrap="wrap" gap="4">
            <Label color="ink">
              Softwavers · {t.footer.place} · {year}
            </Label>
          </Flex>
        </Frame>
      </Box>
    </Box>
  );
}
