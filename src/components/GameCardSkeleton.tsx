import { Card, CardBody, HStack, Skeleton } from "@chakra-ui/react";

const GameCardSkeleton = () => {
  return (
    <Card borderRadius="md" overflow="hidden">
      <Skeleton height="200px" />
      <CardBody>
        <Skeleton height="20px" width="70%" marginBottom={2} />
        <HStack marginTop={2} justifyContent="space-between">
          <Skeleton height="20px" width="30%" />
          <Skeleton height="20px" width="10%" />
        </HStack>
      </CardBody>
    </Card>
  );
};

export default GameCardSkeleton;
