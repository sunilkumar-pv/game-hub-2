import {
  IconButton,
  Input,
  InputGroup,
  InputLeftElement,
  InputRightElement,
} from "@chakra-ui/react";
import { useRef, useState } from "react";
import { BsSearch, BsX } from "react-icons/bs";
import useGameQueryStore from "../store";
import { useNavigate } from "react-router-dom";

const SearchInput = () => {
  const ref = useRef<HTMLInputElement>(null);
  const searchText = useGameQueryStore((s) => s.gameQuery.searchText);
  const setSearchText = useGameQueryStore((s) => s.setSearchText);
  const [text, setText] = useState(searchText ?? "");

  const navigate = useNavigate();

  const handleClear = () => {
    setText("");
    setSearchText("");
    navigate("/");
    ref.current?.focus();
  };

  return (
    <form
      style={{ width: "100%" }}
      onSubmit={(event) => {
        event.preventDefault();
        setSearchText(text);
        navigate("/");
      }}
    >
      <InputGroup>
        <InputLeftElement children={<BsSearch />} />
        <Input
          ref={ref}
          borderRadius={20}
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder="Search games..."
          variant="filled"
        />
        {text && (
          <InputRightElement>
            <IconButton
              type="button"
              aria-label="Clear search"
              icon={<BsX size={22} />}
              size="sm"
              variant="ghost"
              isRound
              onClick={handleClear}
            />
          </InputRightElement>
        )}
      </InputGroup>
    </form>
  );
};

export default SearchInput;
