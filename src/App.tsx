import { Box, Flex, Heading, Text } from "@radix-ui/themes"
import { CreateTaskForm } from "./Components/CreateTaskForm"
import { TaskBoard } from "./Components/TaskBoard"
import { TasksContextProvider } from "./contexts/TasksContext"
import { RocketIcon } from "@radix-ui/react-icons"

function App() {
  return (
    <TasksContextProvider>
      <Box maxWidth="80rem" mx="auto" p="4">
        <Box height={"4rem"} mb="6">
          <Flex align="center" justify="between" height="100%">
            <Flex align="center" gap="3">
              <RocketIcon width="32" height="32" color="var(--indigo-9)" />
              <Box>
                <Heading as="h1" size="6" weight="bold" color="indigo">Kanban Tech</Heading>
                <Text size="2" color="gray">Gerencie projetos com eficiência</Text>
              </Box>
            </Flex>
            <CreateTaskForm />
          </Flex>
        </Box>
        <Box>
          <TaskBoard />
        </Box>
      </Box>
    </TasksContextProvider>
  )
}

export default App
