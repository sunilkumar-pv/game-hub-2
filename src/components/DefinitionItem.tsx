import { Box, Divider, Heading } from "@chakra-ui/react";
import { ReactNode } from "react";


interface Props {
    term: string;
    children: ReactNode | ReactNode[];
}

const DefinationItem = ({term, children}: Props) => {
    return (
        <Box marginY={5}>
            <Heading as='dt' fontSize='md' color='gray.600'>
                {term}
            </Heading>
            <dd>
                <Divider marginTop={1} marginBottom={3} />
                {children}
            </dd>
        </Box>
    )
}

export default DefinationItem