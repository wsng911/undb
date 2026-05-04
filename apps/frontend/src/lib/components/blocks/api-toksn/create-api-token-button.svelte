<script lang="ts">
  import { Button } from "$lib/components/ui/button/index.js"
  import { Input } from "$lib/components/ui/input/index.js"
  import { trpc } from "$lib/trpc/client"
  import { createMutation, QueryObserver, useQueryClient } from "@tanstack/svelte-query"
  import { createApiTokenCommand } from "@undb/commands"
  import { defaults, superForm } from "sveltekit-superforms"
  import { zodClient } from "sveltekit-superforms/adapters"
  import * as Form from "$lib/components/ui/form/index.js"
  import { PlusIcon } from "lucide-svelte"
  import * as Dialog from "$lib/components/ui/dialog"
  import { toast } from "svelte-sonner"

  export let userId: string
  const form = superForm(
    defaults(
      {
        userId,
        name: "",
      },
      zodClient(createApiTokenCommand),
    ),
    {
      SPA: true,
      dataType: "json",
      validators: zodClient(createApiTokenCommand),
      resetForm: false,
      invalidateAll: false,
      onUpdate(event) {
        if (!event.form.valid) return

        $createApiTokenMutation.mutate(event.form.data)
      },
    },
  )
  const { enhance, form: formData } = form

  const client = useQueryClient()
  const observer = new QueryObserver(client, {
    queryKey: ["apiTokens"],
  })

  const createApiTokenMutation = createMutation({
    mutationFn: trpc.apiToken.create.mutate,
    mutationKey: ["createApiToken"],
    onError(error, variables, context) {
      toast.error(error.message)
    },
    async onSuccess(data, variables, context) {
      open = false
      $observer.refetch()
    },
  })

  let open = false
</script>

<Dialog.Root bind:open>
  <Dialog.Trigger asChild let:builder>
    <Button builders={[builder]} {...$$restProps}>
      <PlusIcon class="mr-2 h-4 w-4" />
      创建 Api Token
    </Button>
  </Dialog.Trigger>
  <Dialog.Content>
    <Dialog.Header>
      <Dialog.Title>创建 Api Token</Dialog.Title>
      <Dialog.描述>创建 api token to access the API.</Dialog.描述>
    </Dialog.Header>

    <form method="POST" use:enhance class="space-y-2">
      <Form.Field {form} name="name">
        <Form.Control let:attrs>
          <Form.Label>名称</Form.Label>
          <Input {...attrs} bind:value={$formData.name} placeholder="Set api token display name..." />
        </Form.Control>
        <Form.描述>Public token diplay name.</Form.描述>
        <Form.FieldErrors />
      </Form.Field>

      <Form.Button>创建</Form.Button>
    </form>
  </Dialog.Content>
</Dialog.Root>
