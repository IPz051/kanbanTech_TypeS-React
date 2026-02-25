import { PlusIcon } from "@radix-ui/react-icons"
import { Badge, Box, Button, Dialog, Flex, RadioGroup, Text, TextArea, TextField } from "@radix-ui/themes"
import { useState, type FormEventHandler } from "react"
import { z } from "zod"
import { useTasks } from "../contexts/TasksContext"

const createTaskSchema = z.object({
    title: z.string().min(1, "O título é obrigatório"),
    description: z.string().min(1, "A descrição é obrigatória"),
    status: z.enum(["todo", "in-progress", "done"]),
    priority: z.enum(["low", "medium", "high"]),
})

export const CreateTaskForm: React.FC = () => {
    const { createTask } = useTasks()
    const [open, setOpen] = useState(false)

    const handleSubmit: FormEventHandler<HTMLFormElement> = async (ev) => {
        ev.preventDefault()

        const formData = new FormData(ev.currentTarget)
        
        const taskData = {
            title: formData.get("title"),
            description: formData.get("description"),
            status: formData.get("status"),
            priority: formData.get("priority"),
        }

        const result = createTaskSchema.safeParse(taskData)

        if (!result.success) {
            alert(result.error.issues[0].message)
            return
        }

        await createTask(result.data)
        setOpen(false)
        ev.currentTarget.reset()
    }

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger>
          <Button size="3" variant="surface" color="indigo" style={{ cursor: "pointer" }}> 
            <PlusIcon /> Nova Tarefa
          </Button>
        </Dialog.Trigger>
        <Dialog.Content maxWidth="32rem" style={{ backgroundColor: "var(--gray-2)", border: "1px solid var(--gray-4)" }}>
            <Dialog.Title size="5" weight="bold" mb="2">Criar Tarefa</Dialog.Title>
            <Dialog.Description size="2" mb="5" color="gray">
                Preencha os dados para adicionar ao quadro.
            </Dialog.Description>

            <form onSubmit={handleSubmit}>
                <Flex direction="column" gap="4">
                    <Box>
                        <Text as="label" htmlFor="title" size="2" weight="bold" mb="1">Título</Text>
                        <TextField.Root placeholder="Ex: Estudar React" name="title" id="title" autoFocus required />
                    </Box>

                    <Box>
                        <Text as="label" htmlFor="description" size="2" weight="bold" mb="1">Descrição</Text>
                        <TextArea placeholder="Detalhes da tarefa..." name="description" id="description" required /> 
                    </Box>

                    <Flex gap="6">
                        <Box>
                            <Text as="div" size="2" weight="bold" mb="2">Status</Text>
                            <RadioGroup.Root name="status" defaultValue="todo">
                                <RadioGroup.Item value="todo">
                                    <Badge color="gray">Para Fazer</Badge>
                                </RadioGroup.Item>
                                <RadioGroup.Item value="in-progress">
                                    <Badge color="yellow">Em Progresso</Badge>
                                </RadioGroup.Item>
                                <RadioGroup.Item value="done">
                                    <Badge color="green">Concluída</Badge>
                                </RadioGroup.Item>
                            </RadioGroup.Root>
                        </Box>

                        <Box>
                            <Text as="div" size="2" weight="bold" mb="2">Prioridade</Text>
                            <RadioGroup.Root name="priority" defaultValue="low">
                                <RadioGroup.Item value="low">
                                    <Badge color="sky">Baixa</Badge>
                                </RadioGroup.Item>
                                <RadioGroup.Item value="medium">
                                    <Badge color="amber">Média</Badge>
                                </RadioGroup.Item>
                                <RadioGroup.Item value="high">
                                    <Badge color="tomato">Alta</Badge>
                                </RadioGroup.Item>
                            </RadioGroup.Root>
                        </Box>
                    </Flex>

                    <Flex gap="3" mt="4" justify="end">
                        <Dialog.Close>
                            <Button variant="soft" color="gray" style={{ cursor: "pointer" }}>Cancelar</Button>
                        </Dialog.Close>
                        <Button type="submit" variant="solid" color="indigo" style={{ cursor: "pointer" }}>Criar Tarefa</Button>
                    </Flex>
                </Flex>
            </form>
        </Dialog.Content>
    </Dialog.Root>
  )
}
