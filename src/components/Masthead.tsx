import { Box, Flex, Image, Link, chakra } from "@chakra-ui/react";
import { useLang } from "../i18n";
import type { Lang } from "../content";
import { Frame } from "./Frame";

const navLink = {
  display: "inline-flex",
  alignItems: "center",
  minH: "44px",
  px: "1",
  fontSize: "0.9375rem",
  fontWeight: "500",
  color: "ink",
  textDecoration: "none",
  backgroundImage: "linear-gradient(currentColor, currentColor)",
  backgroundRepeat: "no-repeat",
  backgroundPosition: "0 78%",
  backgroundSize: "0% 1px",
  transition: "background-size 0.25s ease",
  _hover: { backgroundSize: "100% 1px", textDecoration: "none" },
} as const;

export function Masthead() {
  const { t, lang, setLang } = useLang();

  return (
    <Box
      as="header"
      position="sticky"
      top="0"
      zIndex="10"
      bg="bone"
      borderBottom="1px solid"
      borderColor="ink"
    >
      <Frame>
        <Flex h="64px" align="center" justify="space-between" gap="6">
          <Link
            href="#top"
            display="inline-flex"
            alignItems="center"
            gap="3"
            minH="44px"
            aria-label="Softwavers"
          >
            <Image src="/brand/mark.png" alt="" h="40px" w="auto" />
            <Image
              src="/brand/wordmark.png"
              alt=""
              h={{ base: "15px", md: "17px" }}
              w="auto"
            />
          </Link>

          <Flex
            as="nav"
            align="center"
            gap={{ base: "3", md: "8" }}
            aria-label="Main"
          >
            <Link
              href="#services"
              {...navLink}
              display={{ base: "none", md: "inline-flex" }}
            >
              {t.nav.services}
            </Link>
            <Link
              href="#method"
              {...navLink}
              display={{ base: "none", md: "inline-flex" }}
            >
              {t.nav.method}
            </Link>
            <Link href="#contact" {...navLink}>
              {t.nav.contact}
            </Link>

            <Flex
              role="group"
              aria-label={t.nav.langLabel}
              borderLeft="1px solid"
              borderColor="rule"
              pl={{ base: "2", md: "6" }}
            >
              {(["el", "en"] as Lang[]).map((l) => (
                <chakra.button
                  key={l}
                  type="button"
                  onClick={() => setLang(l)}
                  aria-pressed={lang === l}
                  lang={l}
                  minW="44px"
                  minH="44px"
                  fontFamily="mono"
                  fontSize="0.8125rem"
                  fontWeight={lang === l ? "700" : "400"}
                  color={lang === l ? "slate" : "muted"}
                  cursor="pointer"
                  _hover={{ color: "ink" }}
                >
                  {l === "el" ? "ΕΛ" : "EN"}
                </chakra.button>
              ))}
            </Flex>
          </Flex>
        </Flex>
      </Frame>
    </Box>
  );
}
