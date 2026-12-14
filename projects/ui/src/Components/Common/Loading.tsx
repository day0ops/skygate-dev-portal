import { Box, Flex, Loader, Text } from "@mantine/core";

export function Loading({
  message,
  small,
}: {
  message?: string;
  small?: boolean;
}) {
  return (
    <Box p={small ? "5px" : "10px"}>
      <Flex align="center" justify="center" direction="column" gap="20px">
        <Loader size={small ? "20px" : "50px"} />
        {!!message && <Text c="dimmed">{message}</Text>}
      </Flex>
    </Box>
  );
}
