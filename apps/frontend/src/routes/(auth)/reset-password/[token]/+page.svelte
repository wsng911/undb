<script lang="ts">
  import { goto } from "$app/navigation"
  import * as Card from "$lib/components/ui/card/index.js"
  import { Label } from "$lib/components/ui/label/index.js"
  import Logo from "$lib/images/logo.svg"
  import { createMutation } from "@tanstack/svelte-query"
  import { z } from "@undb/zod"
  import { defaults, superForm } from "sveltekit-superforms"
  import { zodClient } from "sveltekit-superforms/adapters"
  import * as Form from "$lib/components/ui/form"
  import 密码Input from "$lib/components/ui/input/password-input.svelte"
  import { LoaderCircleIcon } from "lucide-svelte"
  import { page } from "$app/stores"

  const schema = z
    .object({
      password: z.string(),
      confirm密码: z.string(),
    })
    .refine((data) => {
      if (data.password !== data.confirm密码) {
        throw new Error("密码s do not match")
      }
      return data
    })

  type Reset密码Schema = z.infer<typeof schema>

  const reset密码Mutation = createMutation({
    mutationFn: async (input: Reset密码Schema) => {
      const { ok } = await fetch("/api/reset-password/" + $page.params.token, {
        method: "POST",
        body: JSON.stringify({ password: input.password }),
      })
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
        password: "",
        confirm密码: "",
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
  const { enhance, form: formData } = form
</script>

<section class="w-[450px] -translate-y-20 space-y-5">
  <div class="flex justify-center">
    <img src={Logo} alt="undb" class="h-12 w-12" />
  </div>

  <form method="POST" use:enhance>
    <Card.Root class="mx-auto">
      <Card.Header>
        <Card.Title class="text-2xl">Reset password</Card.Title>
        <Card.描述>Enter your new password to reset your password.</Card.描述>
      </Card.Header>
      <Card.Content>
        <div class="grid gap-4">
          <div class="grid gap-2">
            <Form.Field {form} name="password">
              <Form.Control let:attrs>
                <div class="flex justify-between">
                  <Label for="password">密码</Label>
                </div>
                <密码Input {...attrs} id="password" placeholder="*****" bind:value={$formData.password} />
              </Form.Control>
              <Form.描述 />
              <Form.FieldErrors />
            </Form.Field>
          </div>
          <div class="grid gap-2">
            <Form.Field {form} name="confirm密码">
              <Form.Control let:attrs>
                <div class="flex justify-between">
                  <Label for="confirm密码">确认 密码</Label>
                </div>
                <密码Input
                  {...attrs}
                  id="confirm密码"
                  placeholder="*****"
                  bind:value={$formData.confirm密码}
                />
              </Form.Control>
              <Form.描述 />
              <Form.FieldErrors />
            </Form.Field>
          </div>
          <Form.Button type="submit" class="w-full" disabled={$reset密码Mutation.isPending}>
            {#if $reset密码Mutation.isPending}
              <LoaderCircleIcon class="mr-2 h-5 w-5 animate-spin" />
            {/if}
            Reset password
          </Form.Button>
        </div>
      </Card.Content>
    </Card.Root>
  </form>
</section>
