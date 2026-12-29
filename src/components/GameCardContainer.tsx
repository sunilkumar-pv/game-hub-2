import { Box } from "@chakra-ui/react";
import { ReactNode } from "react";

interface Props {
  children: ReactNode;
}

const GameCardContainer = ({ children }: Props) => {
  return (
    <Box
      _hover={{
        transform: "scale(1.03)",
        transition: 'transform .15s ease-in'
      }}
      borderRadius="md"
      overflow="hidden"
      boxShadow="md"
    >
      {children}
    </Box>
  );
};

export default GameCardContainer;
