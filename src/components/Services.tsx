import { useEffect, useState } from "react";
import { Box, Flex, Grid, Heading, Text, chakra } from "@chakra-ui/react";
import { useLang } from "../i18n";
import type { Service } from "../content";
import { Frame, Label } from "./Frame";

const rowColumns = {
  base: "2.5rem 1fr 2.75rem",
  md: "4.5rem minmax(0, 1.3fr) minmax(0, 1fr) 3rem",
};

function serviceFromHash(): string | null {
  const m = window.location.hash.match(/^#service-(\d{2})$/);
  return m ? m[1] : null;
}

/** The services as a ruled ledger: one row per service, each opens to show what it includes. */
export function Services() {
  const { t } = useLang();
  const [open, setOpen] = useState<string | null>(
    () => serviceFromHash() ?? "01",
  );

  // Headline links (#service-01 …) open the matching row.
  useEffect(() => {
    const onHash = () => {
      const no = serviceFromHash();
      if (no) setOpen(no);
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  return (
    <Box id="services" as="section" py={{ base: "16", md: "24" }}>
      <Frame>
        <Grid
          templateColumns={{ base: "1fr", lg: "repeat(12, 1fr)" }}
          columnGap="8"
          mb={{ base: "10", md: "14" }}
          alignItems="end"
        >
          <Heading
            as="h2"
            gridColumn={{ lg: "1 / span 6" }}
            fontFamily="heading"
            fontWeight="400"
            fontSize="clamp(2.5rem, 4vw, 4.5rem)"
            lineHeight="1"
            letterSpacing="-0.02em"
            css={{ fontStretch: "87.5%" }}
          >
            {t.services.title}
          </Heading>
          <Text
            gridColumn={{ lg: "8 / span 5" }}
            mt={{ base: "4", lg: "0" }}
            color="muted"
            maxW="34em"
            fontSize={20}
          >
            {t.services.intro}
          </Text>
        </Grid>

        {/* Column heads */}
        <Grid
          templateColumns={rowColumns}
          columnGap={{ base: "3", md: "6" }}
          borderTop="2px solid"
          borderBottom="1px solid"
          borderColor="ink"
          py="2"
          aria-hidden="true"
        >
          <Label>{t.services.cols.no}</Label>
          <Label>{t.services.cols.service}</Label>
          <Label display={{ base: "none", md: "block" }}>
            {t.services.cols.forWhom}
          </Label>
          <span />
        </Grid>

        {t.services.items.map((service) => (
          <ServiceRow
            key={service.no}
            service={service}
            open={open === service.no}
            onToggle={() =>
              setOpen((cur) => (cur === service.no ? null : service.no))
            }
          />
        ))}
      </Frame>
    </Box>
  );
}

function ServiceRow({
  service,
  open,
  onToggle,
}: {
  service: Service;
  open: boolean;
  onToggle: () => void;
}) {
  const { t } = useLang();
  const panelId = `service-${service.no}-panel`;

  return (
    <Box
      id={`service-${service.no}`}
      borderBottom="1px solid"
      borderColor="ink"
      css={{ scrollMarginTop: "80px" }}
    >
      <h3 style={{ margin: 0 }}>
        <chakra.button
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          aria-controls={panelId}
          w="100%"
          display="grid"
          gridTemplateColumns={rowColumns}
          columnGap={{ base: "3", md: "6" }}
          alignItems="baseline"
          textAlign="left"
          py={{ base: "5", md: "7" }}
          cursor="pointer"
          color="ink"
          _hover={{
            "& .name": { color: "slate" },
            "& .mark": { bg: "slate", borderColor: "slate", color: "bone" },
          }}
        >
          <Box
            fontFamily="mono"
            fontSize={{ base: "0.875rem", md: "1rem" }}
            color="slate"
            fontWeight="600"
          >
            {service.no}
          </Box>
          <Box>
            <Box
              className="name"
              fontFamily="heading"
              fontSize="clamp(1.75rem, 2.5vw, 3.25rem)"
              lineHeight="1.05"
              letterSpacing="-0.015em"
              transition="color 0.2s"
              css={{ fontStretch: "87.5%" }}
            >
              {service.name}
            </Box>
            <Label mt="2">{service.aka}</Label>
            <Box
              display={{ base: "block", md: "none" }}
              mt="1"
              fontSize="0.9375rem"
              color="muted"
            >
              {service.forWhom}
            </Box>
          </Box>
          <Box
            display={{ base: "none", md: "block" }}
            fontSize="1.0625rem"
            color="muted"
          >
            {service.forWhom}
          </Box>
          <Flex
            className="mark"
            alignSelf="center"
            justifySelf="end"
            align="center"
            justify="center"
            w="44px"
            h="44px"
            border="1px solid"
            borderColor={open ? "slate" : "ink"}
            fontFamily="mono"
            fontSize="1.25rem"
            transition="background 0.2s, color 0.2s"
            bg={open ? "slate" : "transparent"}
            color={open ? "bone" : "ink"}
          >
            <span aria-hidden="true">{open ? "−" : "+"}</span>
            <chakra.span srOnly>
              {open ? t.services.close : t.services.open}{" "}
            </chakra.span>
          </Flex>
        </chakra.button>
      </h3>

      <div
        className="ledger-body"
        data-open={open}
        id={panelId}
        role="region"
        aria-label={service.name}
      >
        <div>
          <Grid
            templateColumns={{ base: "1fr", lg: "repeat(12, 1fr)" }}
            columnGap="8"
            rowGap="8"
            pb={{ base: "10", md: "14" }}
            pt="1"
            inert={!open}
          >
            <Box gridColumn={{ lg: "2 / span 10" }}>
              <Label mb="2">{t.services.included}</Label>
              {service.included.map((item, i) => (
                <Flex
                  as="li"
                  key={item}
                  gap="4"
                  py="2.5"
                  borderBottom="1px solid"
                  borderColor="rule"
                >
                  <Box
                    as="span"
                    fontFamily="mono"
                    fontSize="1rem"
                    color="slate"
                    pt="0.2em"
                    minW="1.5em"
                  >
                    {String.fromCharCode(97 + i)}.
                  </Box>
                  <span>{item}</span>
                </Flex>
              ))}
            </Box>
          </Grid>
        </div>
      </div>
    </Box>
  );
}
