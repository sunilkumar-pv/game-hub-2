import { Menu, MenuButton, MenuList, MenuItem, Button } from "@chakra-ui/react";
import { BsChevronBarDown } from "react-icons/bs";
import { Platform } from "../hooks/useGames";
import useData from "../hooks/useData";

interface Props {
  onSelectPlatform: (platform: Platform) => void;
  selectedPlatform: Platform | null;
}

const PlatformSelector = ({ onSelectPlatform, selectedPlatform }: Props) => {
  const {
    data: platforms,
    isLoading,
    error,
  } = useData<Platform>("/platforms/lists/parents");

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
        {platforms?.map((platform) => (
          <MenuItem  onClick={() => onSelectPlatform(platform)} key={platform.id}>
            {platform.name}
          </MenuItem>
        ))}
      </MenuList>
    </Menu>
  );
};

export default PlatformSelector;
