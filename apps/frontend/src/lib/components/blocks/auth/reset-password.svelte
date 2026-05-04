<script lang="ts">
  import { goto } from "$app/navigation"
  import * as Card from "$lib/components/ui/card/index.js"
  import { Input } from "$lib/components/ui/input/index.js"
  import { createMutation } from "@tanstack/svelte-query"
  import { z } from "@undb/zod"
  import { defaults, superForm } from "sveltekit-superforms"
  import { zodClient } from "sveltekit-superforms/adapters"
  import * as Form from "$lib/components/ui/form"
  import { LoaderCircleIcon } from "lucide-svelte"
  import * as Alert from "$lib/components/ui/alert"
  import { LL } from "@undb/i18n/client"

  const schema = z.object({
    email: z.string().email(),
  })

  type Rest密码Schema = z.infer<typeof schema>

  const reset密码Mutation = createMutation({
    mutationFn: async (input: Rest密码Schema) => {
      const { ok } = await fetch("/api/reset-password", { method: "POST", body: JSON.stringify(input) })
      if (!ok) {
        throw new Error("Failed to reset password")
      }
      return
    },
    async onSuccess(data, variables, context) {
      await goto("/")
    },
  })

  const form = superForm(
    defaults(
      {
        email: "",
      },
      zodClient(schema),
    ),
    {
      SPA: true,
      dataType: "json",
      validators: zodClient(schema),
      resetForm: false,
      invalidateAll: false,
      async onUpdate(event) {
        if (!event.form.valid) {
          console.log(event.form.errors)
          return
        }

        await $reset密码Mutation.mutateAsync(event.form.data)
      },
    },
  )
  const { enhance, form: formData, tainted } = form
</script>

{#if $reset密码Mutation.isSuccess}
  <Alert.Root>
    <Alert.Title>{$LL.auth.emailSent()}</Alert.Title>
    <Alert.描述>{$LL.auth.youCanCheckYour邮箱添加ressAndFollowTheStepsToResetYour密码()}</Alert.描述>
  </Alert.Root>
{:else}
  <form method="POST" use:enhance>
    <Card.Root class="mx-auto">
      <Card.Header>
        <Card.Title class="text-2xl">{$LL.auth.reset密码()}</Card.Title>
        <Card.描述>{$LL.auth.enterYour邮箱BelowToResetYour密码()}</Card.描述>
      </Card.Header>
      <Card.Content>
        <div class="grid gap-4">
          <div class="grid gap-2">
            <Form.Field {form} name="email">
              <Form.Control let:attrs>
                <Form.Label for="email">{$LL.common.email()}</Form.Label>
                <Input
                  {...attrs}
                  id="email"
                  type="email"
                  placeholder={$LL.auth.enterYour邮箱BelowToResetYour密码()}
                  bind:value={$formData.email}
                />
              </Form.Control>
              <Form.描述 />
              <Form.FieldErrors />
            </Form.Field>
          </div>
          <Form.Button type="submit" class="w-full" disabled={$reset密码Mutation.isPending || !$tainted}>
            {#if $reset密码Mutation.isPending}
              <LoaderCircleIcon class="mr-2 h-5 w-5 animate-spin" />
            {/if}
            {$LL.auth.reset密码()}
          </Form.Button>
        </div>
      </Card.Content>
    </Card.Root>
  </form>
{/if}
