import { Platform } from "../entities/Platform";
import { Text, Icon, HStack } from "@chakra-ui/react";
import {
  FaWindows,
  FaApple,
  FaLinux,
  FaXbox,
  FaPlaystation,
  FaAndroid,
} from "react-icons/fa";
import { MdPhoneIphone } from "react-icons/md";
import { SiNintendo } from "react-icons/si";
import { BsGlobe } from "react-icons/bs";
import { IconType } from "react-icons";

interface Props {
  platforms: Platform[];
}

const PlatformIconList = ({ platforms }: Props) => {
  const iconMap: { [key: string]: IconType } = {
    pc: FaWindows,
    mac: FaApple,
    linux: FaLinux,
    xbox: FaXbox,
    playstation: FaPlaystation,
    nintendo: SiNintendo,
    ios: MdPhoneIphone,
    android: FaAndroid,
    web: BsGlobe,
  };

  return (
    <HStack spacing={2} mt={2}>
      {platforms.map((platform) => (
        <Icon
          as={iconMap[platform.slug]}
          key={platform.id}
          boxSize={6}
          mr={2}
          color="gray.500"
        />
      ))}
    </HStack>
  );
};

export default PlatformIconList;
