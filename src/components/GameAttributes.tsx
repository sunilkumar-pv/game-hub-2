import { ListItem, SimpleGrid, UnorderedList } from "@chakra-ui/react";
import { Game } from "../entities/Game";
import CriticScore from "./CriticScore";
import DefinationItem from "./DefinitionItem";

interface Props {
  game: Game;
}

const GameAttributes = ({ game }: Props) => {
  return (
    <SimpleGrid columns={2} spacingX={6} as="dl">
      <DefinationItem term="Platforms">
        <UnorderedList>
          {game.parent_platforms?.map(({ platform }) => (
            <ListItem key={platform.id}>{platform.name}</ListItem>
          ))}
        </UnorderedList>
      </DefinationItem>

      <DefinationItem term="Metascore">
        <CriticScore score={game.metacritic} />
      </DefinationItem>

      <DefinationItem term="Genres">
        <UnorderedList>
          {game.genres.map((genre) => (
            <ListItem key={genre.id}>{genre.name}</ListItem>
          ))}
        </UnorderedList>
      </DefinationItem>

      <DefinationItem term="Publishers">
        <UnorderedList>
          {game.publishers?.map((publisher) => (
            <ListItem key={publisher.id}>{publisher.name}</ListItem>
          ))}
        </UnorderedList>
      </DefinationItem>
    </SimpleGrid>
  );
};

export default GameAttributes;
