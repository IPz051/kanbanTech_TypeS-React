import { Badge, Card, Flex, Heading, IconButton, Text, Tooltip } from "@radix-ui/themes"
import type { Task, TaskPriority, TaskStatus } from "../Entities/Task"
import { useTasks } from "../contexts/TasksContext"
import { TrashIcon, ArrowRightIcon, CheckIcon, ArchiveIcon } from "@radix-ui/react-icons"

interface TaskCardProps {
  task: Task
}

export const TaskCard: React.FC<TaskCardProps> = ({ task }) => {
  const { deleteTask, updateTask } = useTasks()

  const getPriorityColor = (priority: TaskPriority) => {
    const priorityColors: { [key: string]: "sky" | "amber" | "tomato" } = {
      "low": "sky",
      "medium": "amber",
      "high": "tomato"
    }
    return priorityColors[priority]
  }

  const getActionIcon = (status: TaskStatus) => {
      if (status === 'todo') return <ArrowRightIcon />
      if (status === 'in-progress') return <CheckIcon />
      return <ArchiveIcon />
  }

  const getActionTooltip = (status: TaskStatus) => {
      if (status === 'todo') return "Mover para Em Progresso"
      if (status === 'in-progress') return "Concluir Tarefa"
      return "Arquivar"
  }

  const handleUpdate = () => {
    if (task.status === "todo") {
      updateTask(task.id, { status: "in-progress" })
    } else if (task.status === "in-progress") {
      updateTask(task.id, { status: "done" })
    }
  }

  const handleDelete = () => {
    if (confirm("Tem certeza que deseja excluir esta tarefa?")) {
        deleteTask(task.id)
    }
  }

  return (
    <Card style={{ 
        position: "relative",
        overflow: "visible",
        transition: "transform 0.2s ease, box-shadow 0.2s ease"
    }}
    onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-2px)"
        e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.4)"
    }}
    onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)"
        e.currentTarget.style.boxShadow = "none"
    }}
    >
      <Flex direction="column" gap="2">
        <Flex justify="between" align="start">
            <Heading as="h3" size="3" weight="bold" style={{ color: "var(--gray-12)" }}>
                {task.title}
            </Heading>
            <Badge color={getPriorityColor(task.priority)} variant="surface">
                {task.priority}
            </Badge>
        </Flex>
        
        <Text as="p" size="2" color="gray" style={{ minHeight: "2.5rem" }}>
            {task.description}
        </Text>

        <Flex justify="end" gap="2" mt="2">
            {task.status !== "done" && (
                <Tooltip content={getActionTooltip(task.status)}>
                    <IconButton 
                        size="2" 
                        variant="soft" 
                        color={task.status === 'todo' ? 'indigo' : 'green'} 
                        onClick={handleUpdate}
                        style={{ cursor: "pointer" }}
                    >
                        {getActionIcon(task.status)}
                    </IconButton>
                </Tooltip>
            )}
            
            <Tooltip content="Excluir Tarefa">
                <IconButton 
                    size="2" 
                    variant="ghost" 
                    color="red" 
                    onClick={handleDelete}
                    style={{ cursor: "pointer" }}
                >
                    <TrashIcon />
                </IconButton>
            </Tooltip>
        </Flex>
      </Flex>
    </Card>
  )
}
