import { Heading } from "@chakra-ui/react";
import useGenres from "../hooks/useGenres";
import usePlatform from "../hooks/usePlatform";
import useGenre from "../hooks/useGenre";
import useGameQueryStore from "../store";

const GameHeading = () => {
  const { data: genres } = useGenres();

  const genreId = useGameQueryStore((s) => s.gameQuery.genreId);
  const genre = useGenre(genreId);

  const platformId = useGameQueryStore((s) => s.gameQuery.platformId);
  const platform = usePlatform(platformId);

  const searchText = useGameQueryStore((s) => s.gameQuery.searchText)?.trim();

  // old line:
  //  const heading = `${ platform?.name || ""} ${genre?.name || ""} Games`;
  const title = [platform?.name, genre?.name, "Games"]
    .filter(Boolean)
    .join(" ");
  const heading = searchText ? `${title} for "${searchText}"` : title;

  return (
    <Heading as="h1" marginY={5} fontSize="5xl">
      {heading}
    </Heading>
  );
};

export default GameHeading;
