import { Menu, MenuButton, MenuList, MenuItem, Button } from "@chakra-ui/react";
import { BsChevronBarDown } from "react-icons/bs"; 
import usePlatforms from "../hooks/usePlatforms";
import usePlatform from "../hooks/usePlatform";
import useGameQueryStore from "../store"; 
 
const PlatformSelector = ( ) => {
  const { data: platforms, error } = usePlatforms();
  
  const selectedPlatformId = useGameQueryStore(s => s.gameQuery.platformId);
  const setSelectedPlatformId = useGameQueryStore(s => s.setPlatformId);

  const selectedPlatform = usePlatform(selectedPlatformId)

  if (error) return <p>Error loading platforms</p>;

  return (
    <Menu>
      <MenuButton
        as={Button}
        rightIcon={<BsChevronBarDown />}
        colorScheme="blue"
        size="md"
      >
        {selectedPlatform ? selectedPlatform.name : "Platforms"}
      </MenuButton>
      <MenuList>
        {platforms?.results.map((platform) => (
          <MenuItem
            onClick={() => setSelectedPlatformId(platform.id)}
            key={platform.id}
          >
            {platform.name}
          </MenuItem>
        ))}
      </MenuList>
    </Menu>
  );
};

export default PlatformSelector;
