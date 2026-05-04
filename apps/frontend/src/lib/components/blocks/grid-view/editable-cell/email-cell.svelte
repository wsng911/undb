<script lang="ts">
  import { trpc } from "$lib/trpc/client"
  import { cn } from "$lib/utils"
  import { createMutation } from "@tanstack/svelte-query"
  import type { 邮箱Field } from "@undb/table"
  import { toast } from "svelte-sonner"
  import { gridViewStore } from "../grid-view.store"
  import { getDataService } from "$lib/store/data-service.store"

  export let tableId: string
  export let field: 邮箱Field
  export let value: string
  export let recordId: string
  export let is编辑ing: boolean
  export let onValueChange: (value: string) => void

  const dataService = getDataService()

  const updateCell = createMutation({
    mutationKey: ["record", tableId, field.id.value, recordId],
    mutationFn: dataService.records.updateRecord,
    onSuccess(data, variables, context) {
      el?.blur()
      gridViewStore.exit编辑ing()
    },
    onError(error: Error) {
      toast.error(error.message)
    },
  })

  let el: HTMLInputElement
  $: if (is编辑ing) {
    if (el) {
      el.focus()
    }
  }
</script>

{#if is编辑ing}
  <input
    bind:this={el}
    bind:value
    type="email"
    class={cn(
      $$restProps.class,
      "focus-visible:ring-ring w-full rounded-none border-none px-2  text-xs outline-none focus:bg-white",
    )}
    on:change={() => {
      onValueChange(value)
      $updateCell.mutate({
        tableId,
        id: recordId,
        values: { [field.id.value]: value },
      })
    }}
  />
{:else}
  <div class={cn("truncate", $$restProps.class)}>
    {#if value}
      <a href={`mailto:${value}`} class="text-primary underline"> {value} </a>
    {/if}
  </div>
{/if}
