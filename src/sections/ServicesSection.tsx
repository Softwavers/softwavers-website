import { useEffect, useState } from "react";
import { Box, Button, Flex, Grid, Heading, Text } from "@chakra-ui/react";
import { useLanguage } from "../providers/LanguageProvider";
import { Container } from "../components/ui/Container";
import { SectionHeading } from "../components/ui/SectionHeading";
import type { Service } from "../content/types";

function serviceFromHash() {
  return window.location.hash.match(/^#service-(\d{2})$/)?.[1] ?? null;
}

export function ServicesSection() {
  const { t } = useLanguage();
  const [open, setOpen] = useState<string | null>(
    () => serviceFromHash() ?? "01",
  );

  useEffect(() => {
    const onHashChange = () => {
      const service = serviceFromHash();
      if (service) setOpen(service);
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  return (
    <Box as="section" id="services" py={{ base: "16", md: "24" }}>
      <Container>
        <Grid
          templateColumns={{ base: "1fr", lg: "0.85fr 1.15fr" }}
          alignItems="end"
          gap="8"
          mb={{ base: "10", md: "14" }}
        >
          <SectionHeading eyebrow="01 / Services" title={t.services.title} />
          <Text
            color="textMuted"
            fontSize={{ base: "md", md: "lg" }}
            maxW="34em"
          >
            {t.services.intro}
          </Text>
        </Grid>
        <Grid
          templateColumns={{
            base: "2.5rem 1fr 3rem",
            md: "4rem minmax(0, 1.3fr) minmax(0, 1fr) 3rem",
          }}
          gap={{ base: "3", md: "6" }}
          py="3"
          borderTopWidth="2px"
          borderBottomWidth="1px"
          borderColor="borderStrong"
          textStyle="eyebrow"
          color="textMuted"
          aria-hidden="true"
        >
          <Box>{t.services.cols.no}</Box>
          <Box>{t.services.cols.service}</Box>
          <Box display={{ base: "none", md: "block" }}>
            {t.services.cols.forWhom}
          </Box>
          <Box />
        </Grid>
        {t.services.items.map((service) => (
          <ServiceRow
            key={service.no}
            service={service}
            open={open === service.no}
            onToggle={() =>
              setOpen((current) => (current === service.no ? null : service.no))
            }
          />
        ))}
      </Container>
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
  const { t } = useLanguage();
  const panelId = `service-${service.no}-panel`;
  return (
    <Box
      id={`service-${service.no}`}
      borderBottomWidth="1px"
      borderColor="borderStrong"
      scrollMarginTop="24"
    >
      <Heading as="h3" m="0" fontSize="inherit" fontWeight="normal">
        <Button
          type="button"
          variant="ghost"
          colorPalette="brand"
          onClick={onToggle}
          aria-expanded={open}
          aria-controls={panelId}
          w="100%"
          h="auto"
          minH="24"
          px="0"
          py="5"
          display="grid"
          gridTemplateColumns={{
            base: "2.5rem 1fr 3rem",
            md: "4rem minmax(0, 1.3fr) minmax(0, 1fr) 3rem",
          }}
          gap={{ base: "3", md: "6" }}
          alignItems="center"
          textAlign="left"
          whiteSpace="normal"
          color="text"
          bg={open ? "rowActive" : "transparent"}
          _hover={{ bg: "rowActive" }}
        >
          <Text fontFamily="mono" color="accent" fontWeight="bold">
            {service.no}
          </Text>
          <Box>
            <Text
              fontFamily="heading"
              fontSize={{ base: "2xl", md: "4xl" }}
              lineHeight="1.1"
            >
              {service.name}
            </Text>
            <Text textStyle="eyebrow" color="textMuted" mt="2">
              {service.aka}
            </Text>
            <Text
              display={{ base: "block", md: "none" }}
              color="textMuted"
              fontSize="sm"
              mt="2"
            >
              {service.forWhom}
            </Text>
          </Box>
          <Text display={{ base: "none", md: "block" }} color="textMuted">
            {service.forWhom}
          </Text>
          <Flex
            w="11"
            h="11"
            borderWidth="1px"
            borderColor="borderStrong"
            bg={open ? "rowActive" : "transparent"}
            align="center"
            justify="center"
            fontFamily="mono"
            fontSize="xl"
            color="accent"
          >
            {open ? "−" : "+"}
            <Box as="span" srOnly>
              {open ? t.services.close : t.services.open}
            </Box>
          </Flex>
        </Button>
      </Heading>
      <Box
        id={panelId}
        role="region"
        aria-label={service.name}
        hidden={!open}
        pb={{ base: "8", md: "12" }}
        pl={{ base: "10", md: "20" }}
      >
        <Text textStyle="eyebrow" color="accent" mb="2">
          {t.services.included}
        </Text>
        <Box as="ul" m="0" p="0" listStyleType="none" maxW="4xl">
          {service.included.map((item, index) => (
            <Flex
              as="li"
              key={item}
              gap="4"
              py="3"
              borderBottomWidth="1px"
              borderColor="borderStrong"
            >
              <Text as="span" fontFamily="mono" color="accent">
                {String.fromCharCode(97 + index)}.
              </Text>
              <Text>{item}</Text>
            </Flex>
          ))}
        </Box>
      </Box>
    </Box>
  );
}
