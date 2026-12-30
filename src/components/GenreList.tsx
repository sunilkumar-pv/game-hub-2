import useGenres from "../hooks/useGenres";
import { Genre } from "../entities/Genre";
import {
  Button,
  Divider,
  HStack,
  Image,
  List,
  Heading,
  ListItem,
  Spinner,
  Text,
} from "@chakra-ui/react";
import getCroppedImageUrl from "../services/image-url";
import useGameQueryStore from "../store";

const GenreList = () => {
  const { data: genres, isLoading, error } = useGenres();
  const selectedGenreId = useGameQueryStore((s) => s.gameQuery.genreId);
  const setSelectedGenreId = useGameQueryStore((s) => s.setGenreId);

  if (isLoading) return <Spinner />;

  if (error) return <Text>Error loading genres</Text>;

  return (
    <>
      <Heading fontSize="2xl"   marginBottom={1} marginTop={3}>
        Genres
      </Heading>
      <Divider marginBottom={3} />
      <List>
        {genres?.results.map((genre) => (
          <ListItem key={genre.id} paddingY={2}>
            <HStack paddingY={1}>
              <Image
                boxSize="32px"
                borderRadius={8}
                src={getCroppedImageUrl(genre.image_background)}
                objectFit="cover"
              />
              <Button
                whiteSpace="normal"
                textAlign="left"
                variant="link"
                fontSize="lg"
                onClick={() => setSelectedGenreId(genre.id)}
                fontWeight={selectedGenreId === genre.id ? "bold" : "normal"}
              >
                {genre.name}
              </Button>
            </HStack>
          </ListItem>
        ))}
      </List>
    </>
  );
};

export default GenreList;
