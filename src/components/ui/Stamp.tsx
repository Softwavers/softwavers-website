import { Image } from "@chakra-ui/react";
import { site } from "../../config/site";

export function Stamp() {
  return (
    <Image
      src={site.brand.cycleLogo}
      alt="Softwavers"
      w={{ base: "72", md: "96" }}
      maxW="100%"
      aspectRatio="1"
      objectFit="contain"
      _dark={{ filter: "brightness(1.7)" }}
    />
  );
}
