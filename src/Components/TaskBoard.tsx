import { Badge, Box, Flex, Grid, Heading, ScrollArea } from "@radix-ui/themes"
import { TaskCard } from "./TaskCard"
import { useTasks } from "../contexts/TasksContext"
import { ReloadIcon, CheckCircledIcon, SewingPinFilledIcon } from "@radix-ui/react-icons"

export const TaskBoard: React.FC = () => {
  const { tasks } = useTasks()

  const tasksTodo = tasks.filter((task) => task.status === "todo")
  const tasksInProgress = tasks.filter((task) => task.status === "in-progress")
  const tasksDone = tasks.filter((task) => task.status === "done") 

  return (
    <ScrollArea scrollbars="horizontal">
      <Grid columns="3" gap="6" minWidth="64rem" pb="4">
        
        {/* Coluna Para Fazer */}
        <Box 
            style={{ 
                backgroundColor: "var(--gray-2)", 
                borderRadius: "var(--radius-4)",
                border: "1px solid var(--gray-4)",
                padding: "16px"
            }}
        >
            <Flex align="center" gap="2" mb="4">
                <Badge color="gray" variant="solid" radius="full">
                    <SewingPinFilledIcon />
                </Badge>
                <Heading size="3" weight="bold" color="gray">Para Fazer</Heading>
                <Badge color="gray" variant="soft" radius="full" ml="auto">
                    {tasksTodo.length}
                </Badge>
            </Flex>
            
            <Flex direction="column" gap="3">
                {tasksTodo.map((task) => <TaskCard key={task.id} task={task} />)}
            </Flex>
        </Box>

        {/* Coluna Em Progresso */}
        <Box 
             style={{ 
                backgroundColor: "var(--gray-2)", 
                borderRadius: "var(--radius-4)",
                border: "1px solid var(--gray-4)",
                padding: "16px"
            }}
        >
            <Flex align="center" gap="2" mb="4">
                <Badge color="amber" variant="solid" radius="full">
                    <ReloadIcon />
                </Badge>
                <Heading size="3" weight="bold" color="amber">Em Progresso</Heading>
                <Badge color="amber" variant="soft" radius="full" ml="auto">
                    {tasksInProgress.length}
                </Badge>
            </Flex>

            <Flex direction="column" gap="3">
                {tasksInProgress.map((task) => <TaskCard key={task.id} task={task} /> )}
            </Flex>
        </Box>

        {/* Coluna Concluídas */}
        <Box 
             style={{ 
                backgroundColor: "var(--gray-2)", 
                borderRadius: "var(--radius-4)",
                border: "1px solid var(--gray-4)",
                padding: "16px"
            }}
        >
             <Flex align="center" gap="2" mb="4">
                <Badge color="green" variant="solid" radius="full">
                    <CheckCircledIcon />
                </Badge>
                <Heading size="3" weight="bold" color="green">Concluídas</Heading>
                <Badge color="green" variant="soft" radius="full" ml="auto">
                    {tasksDone.length}
                </Badge>
            </Flex>

            <Flex direction="column" gap="3">
                {tasksDone.map((task) => <TaskCard key={task.id} task={task} /> )}
            </Flex>
        </Box>

      </Grid>
    </ScrollArea>
  )
}
