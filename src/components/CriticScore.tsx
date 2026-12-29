import { Badge } from "@chakra-ui/react";

interface Props {
  score: number;
}

const CriticScore = ({ score }: Props) => {
  let color = score > 75 ? "green" : score > 60 ? "yellow" : "";

   return ( 
     <Badge colorScheme={color} fontSize="md" paddingX={1} borderRadius="md">{score}</Badge> 
    )
  };    

export default CriticScore;