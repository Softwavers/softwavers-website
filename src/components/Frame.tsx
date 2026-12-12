import { Box, type BoxProps } from "@chakra-ui/react";

/** Page gutter shared by every section: 12-column grid, wide margins on desktop. */
export function Frame(props: BoxProps) {
  return (
    <Box
      mx="auto"
      maxW="1440px"
      px={{ base: "5", md: "10", xl: "16" }}
      {...props}
    />
  );
}

/** Small mono label in the style of a ledger column heading. */
export function Label(props: BoxProps) {
  return (
    <Box
      fontFamily="mono"
      fontSize="0.8125rem"
      letterSpacing="0.02em"
      fontWeight="500"
      color="muted"
      {...props}
    />
  );
}
